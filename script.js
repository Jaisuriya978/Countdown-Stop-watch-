let timer = null;
let seconds = 2, minutes = 0, hours = 0;
let countdownSeconds = 0;
let mode = "stopwatch";

function start() {
    if (timer !== null) return;

    if (mode === "countdown" && countdownSeconds <= 0) {
        countdownSeconds = Number(document.getElementById("countdownInput").value);
        if (!countdownSeconds) return alert("Enter countdown seconds");
    }

    timer = setInterval(() => {
        if (mode === "stopwatch") {
            seconds++;
            if (seconds === 60) { seconds = 0; minutes++; }
            if (minutes === 60) { minutes = 0; hours++; }
        } else {
            countdownSeconds--;
            if (countdownSeconds <= 0) {
                stop();
                alert("⏰ Time Up!");
            }
        }

        updateDisplay();
        saveTime();
    }, 1000);
}

function stop() {
    clearInterval(timer);
    timer = null;
}

function reset() {
    stop();
    seconds = minutes = hours = 0;
    countdownSeconds = 0;
    document.getElementById("laps").innerHTML = "";
    updateDisplay();
    localStorage.clear();
}

function lap() {
    if (timer === null) return;
    const lapTime = document.getElementById("display").innerText;
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.innerText = "Lap: " + lapTime;
    document.getElementById("laps").prepend(li);
}

function updateDisplay() {
    let h = hours, m = minutes, s = seconds;

    if (mode === "countdown") {
        h = Math.floor(countdownSeconds / 3600);
        m = Math.floor((countdownSeconds % 3600) / 60);
        s = countdownSeconds % 60;
    }

    document.getElementById("display").innerText =
        `${pad(h)} : ${pad(m)} : ${pad(s)}`;
}

function pad(n) {
    return n < 10 ? "0" + n : n;
}

function changeMode() {
    reset();
    mode = document.getElementById("mode").value;
    document.getElementById("countdownInput").hidden = mode !== "countdown";
}

function saveTime() {
    localStorage.setItem("time", JSON.stringify({ hours, minutes, seconds }));
}

window.onload = () => {
    const data = JSON.parse(localStorage.getItem("time"));
    if (data) {
        hours = data.hours;
        minutes = data.minutes;
        seconds = data.seconds;
        updateDisplay();
    }
};

document.addEventListener("keydown", e => {
    if (e.code === "Space") start();
    if (e.key === "l") lap();
    if (e.key === "r") reset();
});
