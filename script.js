const questionBank = {

electronics: [
{question:"Unit of resistance?",choices:["Volt","Ampere","Ohm","Watt"],answer:"Ohm"},
{question:"Unit of current?",choices:["Volt","Ampere","Ohm","Watt"],answer:"Ampere"},
{question:"Unit of power?",choices:["Volt","Ampere","Ohm","Watt"],answer:"Watt"},
{question:"Ohm’s Law?",choices:["V=IR","P=VI","I=V/R","R=VI"],answer:"V=IR"},
{question:"Device for rectification?",choices:["Transistor","Diode","Capacitor","Resistor"],answer:"Diode"},
{question:"Stores energy?",choices:["Resistor","Capacitor","Diode","Fuse"],answer:"Capacitor"},
{question:"Limits current?",choices:["Capacitor","Resistor","Inductor","Diode"],answer:"Resistor"},
{question:"AC means?",choices:["Direct","Alternating","Constant","Stored"],answer:"Alternating"},
{question:"DC means?",choices:["Direct Current","Digital Current","Dual Current","Dynamic"],answer:"Direct Current"},
{question:"Symbol Ω means?",choices:["Volt","Amp","Ohm","Watt"],answer:"Ohm"},
{question:"Measures voltage?",choices:["Ammeter","Voltmeter","Ohmmeter","Thermometer"],answer:"Voltmeter"},
{question:"Measures current?",choices:["Voltmeter","Ammeter","Ohmmeter","Barometer"],answer:"Ammeter"},
{question:"Measures resistance?",choices:["Voltmeter","Ammeter","Ohmmeter","Meter"],answer:"Ohmmeter"},
{question:"Semiconductor material?",choices:["Iron","Copper","Silicon","Gold"],answer:"Silicon"},
{question:"LED stands for?",choices:["Light Emitting Diode","Low Energy Device","Light Energy Device","Linear Emitter"],answer:"Light Emitting Diode"},
{question:"Fuse purpose?",choices:["Store","Protect","Amplify","Convert"],answer:"Protect"},
{question:"Battery provides?",choices:["AC","DC","Signal","Noise"],answer:"DC"},
{question:"Transistor used for?",choices:["Store","Amplify","Cool","Light"],answer:"Amplify"},
{question:"Unit of frequency?",choices:["Hz","W","V","A"],answer:"Hz"},
{question:"1kΩ equals?",choices:["100","1000","10000","10"],answer:"1000"}
],

comm: [
{question:"Modulation?",choices:["Mixing","Encoding","Amplifying","Storing"],answer:"Encoding"},
{question:"AM means?",choices:["Amplitude Modulation","Analog Mode","Audio Mode","Amp Mode"],answer:"Amplitude Modulation"},
{question:"FM means?",choices:["Frequency Modulation","Fast Mode","File Mode","Flow Mode"],answer:"Frequency Modulation"},
{question:"Signal type?",choices:["Analog","Digital","Both","None"],answer:"Both"},
{question:"Noise is?",choices:["Signal","Interference","Power","Voltage"],answer:"Interference"},
{question:"Bandwidth?",choices:["Range","Speed","Power","Voltage"],answer:"Range"},
{question:"Carrier signal?",choices:["Main","Base","Transport","Medium"],answer:"Transport"},
{question:"Antenna used for?",choices:["Store","Transmit","Heat","Convert"],answer:"Transmit"},
{question:"dB unit?",choices:["Power","Gain","Voltage","Current"],answer:"Gain"},
{question:"Multiplexing?",choices:["Split","Combine","Store","Amplify"],answer:"Combine"},
{question:"Demodulation?",choices:["Decode","Encode","Mix","Split"],answer:"Decode"},
{question:"WiFi type?",choices:["Wired","Wireless","Optical","Manual"],answer:"Wireless"},
{question:"Bluetooth range?",choices:["Short","Long","Wide","Global"],answer:"Short"},
{question:"LAN means?",choices:["Local Area Network","Large Area","Light Area","Line Area"],answer:"Local Area Network"},
{question:"WAN means?",choices:["Wide Area Network","Web Area","Wireless Area","Work Area"],answer:"Wide Area Network"},
{question:"Protocol?",choices:["Rule","Wire","Signal","Noise"],answer:"Rule"},
{question:"Router?",choices:["Store","Route","Heat","Amplify"],answer:"Route"},
{question:"IP address?",choices:["Name","Number ID","Signal","Voltage"],answer:"Number ID"},
{question:"Modem?",choices:["Modulate/Demodulate","Store","Amplify","Convert"],answer:"Modulate/Demodulate"},
{question:"Fiber uses?",choices:["Electric","Light","Sound","Heat"],answer:"Light"}
],

circuit: [
{question:"Series circuit?",choices:["One path","Multiple","None","Loop"],answer:"One path"},
{question:"Parallel?",choices:["One","Multiple","None","Loop"],answer:"Multiple"},
{question:"Voltage in series?",choices:["Same","Divided","Zero","Random"],answer:"Divided"},
{question:"Current in series?",choices:["Same","Diff","Zero","Random"],answer:"Same"},
{question:"Power formula?",choices:["P=VI","V=IR","I=VR","R=VI"],answer:"P=VI"},
{question:"Open circuit?",choices:["Flow","No flow","High","Low"],answer:"No flow"},
{question:"Short circuit?",choices:["High R","Low R","No R","Open"],answer:"Low R"},
{question:"Unit of capacitance?",choices:["Farad","Henry","Volt","Amp"],answer:"Farad"},
{question:"Inductor unit?",choices:["Henry","Farad","Volt","Ohm"],answer:"Henry"},
{question:"Kirchhoff law?",choices:["Current","Voltage","Both","None"],answer:"Both"},
{question:"Ground?",choices:["0V","High","Low","AC"],answer:"0V"},
{question:"Node?",choices:["Point","Line","Loop","Wire"],answer:"Point"},
{question:"Loop?",choices:["Closed","Open","Wire","None"],answer:"Closed"},
{question:"Mesh?",choices:["Loop","Node","Wire","None"],answer:"Loop"},
{question:"Load?",choices:["Consume","Store","Send","Heat"],answer:"Consume"},
{question:"Source?",choices:["Supply","Store","Consume","None"],answer:"Supply"},
{question:"AC waveform?",choices:["Sine","Square","Both","None"],answer:"Sine"},
{question:"DC waveform?",choices:["Flat","Sine","Square","Random"],answer:"Flat"},
{question:"Resistance opposes?",choices:["Current","Voltage","Power","Heat"],answer:"Current"},
{question:"Capacitor blocks?",choices:["DC","AC","Both","None"],answer:"DC"}
],

programming: [
{question:"Variable?",choices:["Storage","Loop","If","Function"],answer:"Storage"},
{question:"Loop?",choices:["Repeat","Store","Check","Stop"],answer:"Repeat"},
{question:"If?",choices:["Condition","Loop","Store","Print"],answer:"Condition"},
{question:"Function?",choices:["Block","Loop","Var","Cond"],answer:"Block"},
{question:"Array?",choices:["List","Loop","Cond","Store"],answer:"List"},
{question:"String?",choices:["Text","Number","Loop","Func"],answer:"Text"},
{question:"Integer?",choices:["Whole","Decimal","Text","None"],answer:"Whole"},
{question:"Boolean?",choices:["True/False","Text","Num","Loop"],answer:"True/False"},
{question:"Compiler?",choices:["Translate","Store","Run","Stop"],answer:"Translate"},
{question:"Bug?",choices:["Error","Loop","Code","Var"],answer:"Error"},
{question:"Debug?",choices:["Fix","Break","Loop","Run"],answer:"Fix"},
{question:"IDE?",choices:["Editor","Browser","Game","App"],answer:"Editor"},
{question:"HTML?",choices:["Structure","Style","Logic","Server"],answer:"Structure"},
{question:"CSS?",choices:["Style","Logic","Data","Code"],answer:"Style"},
{question:"JS?",choices:["Logic","Style","Text","None"],answer:"Logic"},
{question:"API?",choices:["Interface","Loop","Var","Store"],answer:"Interface"},
{question:"JSON?",choices:["Data","Loop","Code","Style"],answer:"Data"},
{question:"Syntax?",choices:["Rules","Loop","Var","Func"],answer:"Rules"},
{question:"Runtime?",choices:["Execute","Write","Store","Compile"],answer:"Execute"},
{question:"Algorithm?",choices:["Steps","Loop","Var","Cond"],answer:"Steps"}
],

digital: [
{question:"Binary digits?",choices:["2","8","10","16"],answer:"2"},
{question:"AND gate?",choices:["All true","One true","None","Invert"],answer:"All true"},
{question:"OR gate?",choices:["One true","All","None","Invert"],answer:"One true"},
{question:"NOT gate?",choices:["Invert","Store","Add","Loop"],answer:"Invert"},
{question:"NAND?",choices:["NOT AND","AND","OR","XOR"],answer:"NOT AND"},
{question:"NOR?",choices:["NOT OR","AND","XOR","None"],answer:"NOT OR"},
{question:"XOR?",choices:["Different","Same","All","None"],answer:"Different"},
{question:"Flip-flop?",choices:["Memory","Logic","Wire","Loop"],answer:"Memory"},
{question:"Clock?",choices:["Timing","Signal","Power","Wire"],answer:"Timing"},
{question:"Bit?",choices:["1 digit","8 digit","16","32"],answer:"1 digit"},
{question:"Byte?",choices:["8 bits","4","16","32"],answer:"8 bits"},
{question:"Hex base?",choices:["16","10","8","2"],answer:"16"},
{question:"Decimal?",choices:["10","2","8","16"],answer:"10"},
{question:"Octal?",choices:["8","2","10","16"],answer:"8"},
{question:"Encoder?",choices:["Convert","Store","Loop","Add"],answer:"Convert"},
{question:"Decoder?",choices:["Convert","Store","Loop","Add"],answer:"Convert"},
{question:"Multiplexer?",choices:["Select","Store","Add","Loop"],answer:"Select"},
{question:"Demux?",choices:["Distribute","Store","Add","Loop"],answer:"Distribute"},
{question:"Register?",choices:["Store","Add","Loop","Wire"],answer:"Store"},
{question:"ALU?",choices:["Compute","Store","Loop","Wire"],answer:"Compute"}
]

};

let questions = [];
let current = 0;
let score = 0;
let username = "";
let time = 10;
let timer;

function startQuiz() {
    username = document.getElementById("username").value;
    let subject = document.getElementById("subject").value;

    if (username === "") {
        alert("Enter your name!");
        return;
    }

    questions = questionBank[subject];
    current = 0;
    score = 0;

    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("quizBox").classList.remove("hidden");

    loadQuestion();
}

function loadQuestion() {
    clearInterval(timer);

    if (current >= questions.length) {
        showResult();
        return;
    }

    let q = questions[current];
    document.getElementById("question").innerText = q.question;

    let choicesDiv = document.getElementById("choices");
    choicesDiv.innerHTML = "";

    q.choices.forEach(choice => {
        let btn = document.createElement("button");
        btn.innerText = choice;
        btn.classList.add("optionBtn");

        btn.onclick = () => {
            checkAnswer(choice);
        };

        choicesDiv.appendChild(btn);
    });

    time = 10;
    updateTimer();
}

function checkAnswer(choice) {
    if (choice === questions[current].answer) {
        score++;
    }

    current++;
    loadQuestion();
}

function updateTimer() {
    document.getElementById("timer").innerText = "Time: " + time;

    timer = setInterval(() => {
        time--;
        document.getElementById("timer").innerText = "Time: " + time;

        if (time <= 0) {
            clearInterval(timer);
            current++;
            loadQuestion();
        }
    }, 1000);
}

function showResult() {
    document.getElementById("quizBox").classList.add("hidden");
    document.getElementById("resultBox").classList.remove("hidden");

    document.getElementById("scoreText").innerText =
        username + ", your score is " + score + "/" + questions.length;

    saveScore();
}

function restartQuiz() {
    document.getElementById("resultBox").classList.add("hidden");
    document.getElementById("loginBox").classList.remove("hidden");
}

function saveScore() {
    let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

    leaderboard.push({ name: username, score: score });

    leaderboard.sort((a, b) => b.score - a.score);

    localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
}