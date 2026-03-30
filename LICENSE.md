from kivy.app import App
from kivy.uix.screenmanager import ScreenManager, Screen
from kivy.uix.boxlayout import BoxLayout
from kivy.uix.button import Button
from kivy.uix.label import Label
from kivy.uix.filechooser import FileChooserIconView
import random
import sqlite3
import spacy
import PyPDF2
import docx

nlp = spacy.load("en_core_web_sm")

# -----------------------------
# Database Setup
# -----------------------------
def setup_database():
    conn = sqlite3.connect("quiz_game.db")
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS questions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            subject TEXT,
            question TEXT,
            option1 TEXT,
            option2 TEXT,
            option3 TEXT,
            option4 TEXT,
            answer TEXT,
            reference TEXT
        )
    """)
    conn.commit()
    conn.close()

def save_questions_to_db(questions):
    conn = sqlite3.connect("quiz_game.db")
    cursor = conn.cursor()
    cursor.executemany("""
        INSERT INTO questions (subject, question, option1, option2, option3, option4, answer, reference)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, questions)
    conn.commit()
    conn.close()

def load_questions(subject, limit=20):
    conn = sqlite3.connect("quiz_game.db")
    cursor = conn.cursor()
    cursor.execute("SELECT question, option1, option2, option3, option4, answer FROM questions WHERE subject=? ORDER BY RANDOM() LIMIT ?", (subject, limit))
    rows = cursor.fetchall()
    conn.close()
    return rows

# -----------------------------
# File Extraction
# -----------------------------
def extract_text(file_path):
    if file_path.endswith(".pdf"):
        text = ""
        with open(file_path, "rb") as f:
            reader = PyPDF2.PdfReader(f)
            for page in reader.pages:
                text += page.extract_text()
        return text
    elif file_path.endswith(".docx"):
        doc = docx.Document(file_path)
        return "\n".join([para.text for para in doc.paragraphs])
    elif file_path.endswith(".txt"):
        with open(file_path, "r", encoding="utf-8") as f:
            return f.read()
    return ""

def generate_questions(text, subject, reference_file, limit=100):
    doc = nlp(text)
    questions = []
    for sent in doc.sents:
        if len(questions) >= limit:
            break
        fact = sent.text.strip()
        if len(fact.split()) < 5:
            continue
        q = f"What does this statement mean: '{fact}'?"
        options = ["Correct meaning", "Wrong option A", "Wrong option B", "Wrong option C"]
        answer = options[0]
        random.shuffle(options)
        questions.append((subject, q, options[0], options[1], options[2], options[3], answer, reference_file))
    return questions

# -----------------------------
# Screens
# -----------------------------
class UploadScreen(Screen):
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        layout = BoxLayout(orientation='vertical')
        self.filechooser = FileChooserIconView()
        layout.add_widget(self.filechooser)
        layout.add_widget(Button(text="Generate Quiz", on_press=self.generate_quiz))
        self.add_widget(layout)

    def generate_quiz(self, instance):
        file_path = self.filechooser.selection[0] if self.filechooser.selection else None
        if file_path:
            text = extract_text(file_path)
            questions = generate_questions(text, "Uploaded File", file_path, limit=100)
            save_questions_to_db(questions)
            self.manager.current = "quiz"

class QuizScreen(Screen):
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.layout = BoxLayout(orientation='vertical')
        self.q_label = Label(text="Question will appear here", halign="center")
        self.layout.add_widget(self.q_label)
        self.buttons = []
        for i in range(4):
            btn = Button(text="", on_press=lambda inst, i=i: self.check_answer(i))
            self.layout.add_widget(btn)
            self.buttons.append(btn)
        self.score_label = Label(text="Score: 0")
        self.layout.add_widget(self.score_label)
        self.add_widget(self.layout)
        self.questions = []
        self.index = 0
        self.score = 0

    def on_enter(self):
        self.questions = load_questions("Uploaded File", limit=20)
        self.index = 0
        self.score = 0
        self.show_question()

    def show_question(self):
        if self.index < len(self.questions):
            q, o1, o2, o3, o4, ans = self.questions[self.index]
            self.q_label.text = q
            options = [o1, o2, o3, o4]
            random.shuffle(options)
            for i in range(4):
                self.buttons[i].text = options[i]
            self.correct_answer = ans
        else:
            self.manager.get_screen("summary").final_score = self.score
            self.manager.current = "summary"

    def check_answer(self, idx):
        selected = self.buttons[idx].text
        if selected == self.correct_answer:
            self.score += 1
        self.score_label.text = f"Score: {self.score}"
        self.index += 1
        self.show_question()

class SummaryScreen(Screen):
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.layout = BoxLayout(orientation='vertical')
        self.result_label = Label(text="Final Score")
        self.layout.add_widget(self.result_label)
        self.add_widget(self.layout)
        self.final_score = 0

    def on_enter(self):
        self.result_label.text = f"Quiz Finished! Final Score: {self.final_score}"

# -----------------------------
# App
# -----------------------------
class QuizApp(App):
    def build(self):
        setup_database()
        sm = ScreenManager()
        sm.add_widget(UploadScreen(name="upload"))
        sm.add_widget(QuizScreen(name="quiz"))
        sm.add_widget(SummaryScreen(name="summary"))
        return sm

if __name__ == "__main__":
    QuizApp().run()
