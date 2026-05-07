let score = 0;
let correctAnswer;
let userAge = 0;

function initGame() {
    const ageInput = document.getElementById('user-age').value;
    if (!ageInput || ageInput < 3) {
        alert("Iltimos, yoshingizni kiriting!");
        return;
    }
    userAge = parseInt(ageInput);
    document.getElementById('age-screen').style.display = 'none';
    document.getElementById('gameplay').style.display = 'block';
    generateTask();
}

function backToMenu() {
    score = 0;
    document.getElementById('score-val').innerText = score;
    document.getElementById('age-screen').style.display = 'block';
    document.getElementById('gameplay').style.display = 'none';
}

function generateTask() {
    let n1, n2, op = "+";
    const visualBox = document.getElementById('visual-help');
    const qBox = document.getElementById('question');
    const levelInfo = document.getElementById('level-info');
    
    visualBox.innerHTML = "";
    document.getElementById('feedback').innerText = "";

    if (userAge <= 6) {
        n1 = Math.floor(Math.random() * 5) + 1;
        visualBox.innerHTML = "🌟".repeat(n1);
        qBox.innerText = "Nechta yulduz bor?";
        correctAnswer = n1;
        levelInfo.innerText = "Bog'cha";
    } 
    else if (userAge <= 8) {
        n1 = Math.floor(Math.random() * 20);
        n2 = Math.floor(Math.random() * 10);
        op = Math.random() > 0.5 ? "+" : "-";
        correctAnswer = op === "+" ? n1 + n2 : n1 - n2;
        qBox.innerText = `${n1} ${op} ${n2}`;
        levelInfo.innerText = userAge - 6 + "-Sinf";
    }
    else {
        n1 = Math.floor(Math.random() * 9) + 2;
        n2 = Math.floor(Math.random() * 9) + 2;
        qBox.innerText = `${n1} × ${n2}`;
        correctAnswer = n1 * n2;
        levelInfo.innerText = "Yuqori sinf";
    }

    renderOptions();
}

function renderOptions() {
    let opts = [correctAnswer];
    while(opts.length < 4) {
        let w = correctAnswer + (Math.floor(Math.random() * 10) - 5);
        if(!opts.includes(w) && w >= 0) opts.push(w);
    }
    opts.sort(() => Math.random() - 0.5);

    const div = document.getElementById('options');
    div.innerHTML = "";
    opts.forEach(o => {
        const b = document.createElement('button');
        b.className = 'option-btn';
        b.innerText = o;
        b.onclick = () => {
            if(o === correctAnswer) {
                score += 5;
                document.getElementById('score-val').innerText = score;
                document.getElementById('feedback').innerText = "To'g'ri! ✨";
                document.getElementById('feedback').style.color = "#2ecc71";
                setTimeout(generateTask, 1000);
            } else {
                document.getElementById('feedback').innerText = "Xato! Qaytadan ko'r 🤔";
                document.getElementById('feedback').style.color = "#e74c3c";
            }
        };
        div.appendChild(b);
    });
}
