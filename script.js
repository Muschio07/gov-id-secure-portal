document.addEventListener("DOMContentLoaded", () => {
    // 1. Mouse Tracking personalizzato
    const cursor = document.getElementById("fakeCursor");
    const trail = document.getElementById("cursorTrail");
    
    document.addEventListener("mousemove", (e) => {
        // Il fake cursor segue istantaneamente
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
        
        // Il trail segue con lag (effetto ubriaco)
        setTimeout(() => {
            trail.style.left = e.clientX + "px";
            trail.style.top = e.clientY + "px";
        }, 150);
    });

    // 2. Scroll Hijacking (Male Puro)
    let lastScrollTop = 0;
    window.addEventListener("scroll", function() {
        let st = window.pageYOffset || document.documentElement.scrollTop;
        
        // 10% di probabilità che se scorri giù, lui ti riporta su
        if (st > lastScrollTop && Math.random() < 0.1) {
            window.scrollBy(0, -100); 
            consoleLog("SYSTEM: Scroll Rejected.");
        }
        lastScrollTop = st <= 0 ? 0 : st;
    }, false);

    // 3. Console Nerd Automatica
    setInterval(() => {
        const errors = [
            "Error: undefined is not a function",
            "Warning: CSS deprecated in 2002",
            "Downloading: virus_scan.exe (99%)",
            "Memory Leak detected at 0x0000F",
            "User hesitation detected..."
        ];
        consoleLog(errors[Math.floor(Math.random() * errors.length)]);
    }, 2000);

    // 4. Timer Ansia
    let time = 10;
    setInterval(() => {
        time--;
        if(time < 0) time = 99; // Non finisce mai, resetta a 99
        document.getElementById("timer").innerText = time;
    }, 1000);
});

// Helper per scrivere nella console finta
function consoleLog(text) {
    const consoleDiv = document.getElementById("console-text");
    const newLine = document.createElement("div");
    newLine.innerText = "> " + text;
    consoleDiv.appendChild(newLine);
    consoleDiv.scrollTop = consoleDiv.scrollHeight;
}

// Funzioni Form
function showForm(n) {
    alert("Loading module " + n + " (Estimated time: 4 hours)");
    if(n===1) document.getElementById("form1").style.transform = "rotate(1deg)";
}

// Sposta il bottone "YES" del sondaggio
function moveBtn(btn) {
    btn.style.position = "relative";
    btn.style.left = Math.random() * 100 + "px";
    btn.style.top = Math.random() * 50 + "px";
}

// Finto Download
function fakeDownload() {
    alert("⬇️ Downloading RAM... Please do not close your eyes.");
    document.body.style.cursor = "wait";
    setTimeout(() => {
        alert("❌ Error: Not enough space on C: drive. Delete System32 to free space.");
        document.body.style.cursor = "none";
    }, 3000);
}

// Input Lag
document.querySelectorAll('.lag-input').forEach(input => {
    input.addEventListener('input', function(e) {
        const val = this.value;
        // Cancella quello che hai scritto
        this.value = "";
        // Lo riscrive dopo 300ms
        setTimeout(() => {
            this.value = val;
        }, 500);
    });
});