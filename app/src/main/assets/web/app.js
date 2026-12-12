"use strict";
// 0 greet,1 class,2 numbers,3 next,4 how,5 right,6 retry,7 passed,8 history,9 dare,10 won,11 menu,12 duel,13 ask
const L = [
    ["🇫🇮", "fi-FI", "Minä kirjoitan. Mikä on luokkasi?|Luokka|Opetellaan luvut|Eteenpäin|Näin tämä merkki toimii|Oikein!|Yritä uudelleen|Läpäisit luokan!|Merkin historia|Miten uskalsit tulla tänne?!|Läpäisit pelin!|Päävalikko|Kaksintaistelu|Kysy apulaiselta"],
    ["🇩🇪", "de-DE", "Ich schreibe mit. In welcher Klasse bist du?|Klasse|Lerne die Zahlen|Weiter|So funktioniert das Zeichen|Richtig!|Versuch es noch einmal|Klasse geschafft!|Geschichte des Zeichens|Wie kannst du es wagen, hierher zu kommen?!|Du hast das Spiel geschafft!|Hauptmenü|Duell|Frag den Helfer"],
    ["🇬🇧", "en-GB", "I'm taking notes. Which class are you in?|Class|Learn the numbers|Next|Here is how this sign works|Correct!|Try again|You passed the class!|The story of the sign|How dare you come in here?!|You beat the game!|Main menu|Duel|Ask a helper"],
    ["🇺🇸", "en-US", "I'm writing this down. What grade are you in?|Grade|Learn the numbers|Next|Here's how this sign works|Correct!|Try again|You passed the grade!|The story of the sign|How dare you come in here?!|You beat the game!|Main menu|Duel|Ask a helper"],
    ["🇮🇹", "it-IT", "Prendo nota. In che classe sei?|Classe|Impara i numeri|Avanti|Ecco come funziona il segno|Giusto!|Riprova|Hai superato la classe!|Storia del segno|Come hai osato entrare qui?!|Hai finito il gioco!|Menu principale|Duello|Chiedi all'aiutante"],
    ["🇷🇺", "ru-RU", "Я записываю, говори, какой ты класс.|Класс|Учим числа|Дальше|Вот как пользоваться этим знаком|Правильно!|Попробуй ещё раз|Класс пройден!|История знака|Как ты посмел сюда лезть?!|Ты прошёл игру!|Главное меню|Соревнование|Спросить помощника"],
    ["🇪🇸", "es-ES", "Estoy anotando. ¿En qué clase estás?|Clase|Aprende los números|Siguiente|Así funciona este signo|¡Correcto!|Inténtalo otra vez|¡Has superado la clase!|Historia del signo|¿Cómo te atreves a entrar aquí?!|¡Has completado el juego!|Menú principal|Duelo|Preguntar al ayudante"],
    ["🇵🇹", "pt-PT", "Estou a anotar. Em que classe estás?|Classe|Aprende os números|Seguinte|É assim que o sinal funciona|Certo!|Tenta outra vez|Passaste de classe!|História do sinal|Como te atreves a entrar aqui?!|Terminaste o jogo!|Menu principal|Duelo|Perguntar ao ajudante"],
    ["🇨🇳", "zh-CN", "我来记录，你是几年级？|年级|学习数字|下一步|这个符号这样用|答对了！|再试一次|你通过了这一级！|符号的历史|你竟敢闯到这里来？！|你通关了！|主菜单|对战|问问助手"],
    ["🇰🇷", "ko-KR", "기록할게. 몇 학년이니?|학년|숫자 배우기|다음|이 기호는 이렇게 써요|정답!|다시 해 보세요|학년을 통과했어요!|기호의 역사|감히 여기에 들어오다니?!|게임을 클리어했어요!|메인 메뉴|대결|도우미에게 묻기"],
    ["🇯🇵", "ja-JP", "記録するよ。何年生かな？|年生|数字を学ぼう|次へ|この記号の使い方|正解！|もう一度|この学年をクリア！|記号の歴史|よくもここに来たな！？|ゲームクリア！|メインメニュー|対戦|ヘルパーに聞く"]
];
const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const fact = (n) => n < 2 ? 1 : n * fact(n - 1);
const pick = (a) => a[r(0, a.length - 1)];
const S = {
    "+": ["2 + 3 = 5", () => { const a = r(1, 10), b = r(1, 10); return [`${a} + ${b}`, a + b]; }, "1489", "J. Widmann"],
    "−": ["7 − 2 = 5", () => { const a = r(10, 20), b = r(1, 9); return [`${a} − ${b}`, a - b]; }, "1489", "J. Widmann"],
    "×": ["3 × 4 = 4 + 4 + 4 = 12", () => { const a = r(2, 5), b = r(2, 5); return [`${a} × ${b}`, a * b]; }, "1631", "W. Oughtred"],
    "≠": ["4 ≠ 5", () => { const a = r(2, 99); return [`${a} ? ${a + r(0, 1)}`, "", []]; }, "XVIII", "L. Euler"],
    "=": ["150 + 50 = 200", () => { const a = r(10, 150), b = r(10, 150); return [`${a} + ${b} = ?`, a + b]; }, "1557", "R. Recorde"],
    "÷": ["12 ÷ 3 = 4  (4 × 3 = 12)", () => { const a = r(2, 12), b = r(2, 12); return [`${a * b} ÷ ${b}`, a]; }, "1659", "J. Rahn"],
    "[ ]": ["[1 2 / 3 4] + [1 1 / 1 1] = [2 3 / 4 5]", () => { const m = [r(1, 9), r(1, 9), r(1, 9), r(1, 9)], k = r(0, 3); return [`[${m[0]} ${m[1]} / ${m[2]} ${m[3]}] → (${(k >> 1) + 1}, ${k % 2 + 1})`, m[k]]; }, "1850", "J. J. Sylvester"],
    "≈": ["998 ≈ 1000", () => { const n = r(1, 999) * 1000 + pick([r(1, 400), r(600, 999)]); return [`${n} ≈`, Math.round(n / 1000) * 1000]; }, "1892", "A. G. Greenhill"],
    "≡": ["(a + b)² ≡ a² + 2ab + b²", () => { const k = r(2, 9); return [`${k}(x + 1) ≡`, `${k}x + ${k}`, [`${k}x + 1`, `x + ${k}`]]; }, "1801", "C. F. Gauss"],
    "√": ["√25 = 5  (5 × 5 = 25)", () => { const a = r(2, 15); return [`√${a * a}`, a]; }, "1525", "C. Rudolff"],
    "|x|": ["|−7| = 7", () => { const a = r(1, 999); return [`|−${a}|`, a]; }, "1841", "K. Weierstrass"],
    "n!": ["4! = 1 × 2 × 3 × 4 = 24", () => { const a = r(1, 7); return [`${a}!`, fact(a)]; }, "1808", "C. Kramp"],
    "sf(n)": ["sf(3) = 1! × 2! × 3! = 12", () => { const a = r(1, 5); let p = 1; for (let i = 1; i <= a; i++)
            p *= fact(i); return [`sf(${a})`, p]; }, "1995", "N. Sloane, S. Plouffe"],
    "n$": ["n$ = n!^n!^… (n!)  →  2$ = 2^2 = 4", () => { const a = r(1, 2); return [`${a}$`, a === 1 ? 1 : 4]; }, "1995", "C. Pickover"],
    "∛": ["∛27 = 3", () => { const a = r(2, 10); return [`∛${a ** 3}`, a]; }, "1629", "A. Girard"],
    "log": ["log₂ 8 = 3  (2³ = 8)", () => { const b = pick([2, 3, 10]), e = r(1, 5); return [`log(${b}) ${b ** e}`, e]; }, "1614", "J. Napier"],
    "sin cos": ["sin 30° = ½, cos 60° = ½", () => trig([["sin 0°", "0"], ["sin 30°", "½"], ["sin 90°", "1"], ["cos 0°", "1"], ["cos 60°", "½"], ["cos 90°", "0"]]), "1626–1674", "A. Girard, J. Moore"],
    "tan cot": ["tan 45° = 1, cot x = 1 ÷ tan x", () => trig([["tan 0°", "0"], ["tan 45°", "1"], ["cot 45°", "1"], ["cot 90°", "0"], ["tan 60°", "√3"], ["cot 30°", "√3"]]), "1583–1620", "T. Fincke, E. Gunter"],
    "i": ["√−1 = i,  √−9 = 3i", () => { const a = r(2, 12); return [`√−${a * a}`, `${a}i`, [`−${a}`, `${a}`]]; }, "1777", "L. Euler"],
    "−n": ["−1 … −1 000 000 ;  −5 + 2 = −3", () => { const a = r(2, 999999), b = r(1, 999); return [`−${a} + ${b}`, b - a]; }, "~200 BC", "China"],
    "xⁿ": ["2³ = 2 × 2 × 2 = 8", () => { const a = r(2, 9), e = r(2, 3); return [`${a}${e === 2 ? "²" : "³"}`, a ** e]; }, "1637", "R. Descartes"],
    "∇ π Π": ["∇(x² + y²) = (2x, 2y);  π ≈ 3.14;  Π(k=1..3) k = 6", () => { const a = r(2, 9); return pick([[`∇(${a}x + y)`, `(${a}, 1)`, [`(1, ${a})`, `(${a}, 0)`]], [`Π(k=1..3) ${a}k`, 6 * a ** 3], ["π ≈", "3.14", ["3.41", "2.72"]]]); }, "1706 π, 1812 Π, 1837 ∇", "W. Jones, C. F. Gauss, W. Hamilton"]
};
function trig(a) { const [q, v] = pick(a); return [q, v, ["0", "½", "1", "√3"].filter(x => x !== v).slice(0, 2)]; }
const C = [
    [20, 4, ["+", "−", "×", "×"]], [300, 4, ["≠", "=", "÷"]], [1e6, 5, ["[ ]", "≈", "≡", "√"]],
    [1e9, 5, ["|x|", "n!", "sf(n)", "n$", "∛", "log"]], [1e9, 6, ["sin cos", "tan cot", "i", "−n", "xⁿ", "∇ π Π"]]
];
const FINAL = [["sin²x + cos²x", "1", ["0", "2"]], ["tan x × cot x", "1", ["0", "x"]], ["sin x ÷ cos x", "tan x", ["cot x", "1"]], ["i² + |−3|", 2, [4, -4]], ["log(2) 4! ÷ 3", 1, [2, 8]], ["√16 + 2³ × 0!", 12, [8, 4]]];
let lang = 2;
const done = JSON.parse(localStorage.getItem("done") || "[]");
let won = localStorage.getItem("won") === "1";
const t = (i) => L[lang][2].split("|")[i];
const app = document.getElementById("app");
function say(s) { if (typeof Android !== "undefined")
    Android.speak(s, L[lang][1]);
else {
    const u = new SpeechSynthesisUtterance(s);
    u.lang = L[lang][1];
    speechSynthesis.speak(u);
} }
function show(text, buttons = [], big = "", grid = false) {
    app.innerHTML = "";
    const add = (tag, cls, s, p = app) => { const e = document.createElement(tag); e.className = cls; e.textContent = s; p.appendChild(e); return e; };
    add("button", "home", "⌂").onclick = () => won ? menu() : classes();
    add("div", "helper", "∑").onclick = () => say(text);
    add("p", "bubble", text);
    if (big)
        add("div", "big", big);
    const box = add("div", grid ? "grid" : "list", "");
    buttons.forEach(([s, f]) => add("button", "", s, box).onclick = f);
}
function countries() {
    app.innerHTML = '<div class="helper">∑</div><div class="grid flags"></div>';
    L.forEach((l, i) => { const b = document.createElement("button"); b.textContent = l[0]; b.setAttribute("aria-label", l[1]); b.onclick = () => { lang = i; won ? menu() : classes(); }; app.lastElementChild.appendChild(b); });
}
function classes() { show(t(0), C.map((_, i) => [`${t(1)} ${i + 1} ${"★".repeat([1, 2, 4, 3, 5][i])}${done.includes(i) ? " ✓" : ""}`, () => numbers(i)])); say(t(0)); }
function numbers(c) {
    const max = C[c][0];
    const n = max === 20 ? Array.from({ length: 20 }, (_, i) => i + 1) : [1, 10, 100, max, ...Array.from({ length: 12 }, () => r(1, max))].sort((a, b) => a - b);
    show(t(2) + ` 1–${max.toLocaleString(L[lang][1])}`, [...n.map(x => [x.toLocaleString(L[lang][1]), () => say(String(x))]), [t(3) + " ▶", () => lesson(c, 0)]], "", true);
}
function lesson(c, k) {
    const [, count, list] = C[c];
    if (k >= list.length)
        return c === 4 ? history() : finish(c);
    const s = list[k], more = list.indexOf(s) < k;
    const n = c === 0 ? [4, 5, 1, 3][k] : count;
    show(`${t(4)}: ${s}`, [[t(3), () => quiz(Array.from({ length: n }, () => S[s][1]()), () => lesson(c, k + 1))]], more ? "5 × 3 = 3 × 5 = 15,  7 × 0 = 0,  7 × 1 = 7" : S[s][0]);
    say(t(4));
}
function quiz(tasks, end, i = 0, score) {
    if (i >= tasks.length)
        return end();
    let [q, a, w] = tasks[i];
    if (w && !w.length) {
        const [x, y] = q.split(" ? ");
        a = x === y ? "=" : "≠";
        w = [x === y ? "≠" : "="];
    }
    const n = Number(a), opts = [a, ...(w || [n + 1, n - 1])].sort(() => Math.random() - .5);
    let missed = false;
    const who = score ? `👤${i % 2 + 1}   ${score[0]} : ${score[1]}` : `${i + 1} / ${tasks.length}`;
    show(who, opts.map(o => [String(o), () => {
            if (String(o) === String(a)) {
                if (score && !missed)
                    score[i % 2]++;
                say(t(5));
                quiz(tasks, end, i + 1, score);
            }
            else if (score)
                quiz(tasks, end, i + 1, score);
            else {
                missed = true;
                app.querySelector(".bubble").textContent = t(6);
                say(t(6));
            }
        }]), q);
}
function finish(c) {
    if (!done.includes(c))
        done.push(c);
    localStorage.setItem("done", JSON.stringify(done));
    const next = [0, 1, 2, 3, 4].find(i => !done.includes(i));
    show(t(7), [[t(3), () => next === undefined ? final() : numbers(next)]], next === undefined ? "★" : `${t(1)} ${next + 1}`);
    say(t(7));
}
const story = (s) => `${t(8)} ${s}: ${S[s][2]}, ${S[s][3]}`;
function history() { show(t(8), Object.keys(S).map(s => [s, () => show(story(s), [[t(3), () => finish(4)]], S[s][0])]), "", true); }
function final() { app.className = "final"; quiz([...FINAL], () => { app.className = ""; show(t(9), [[t(3), () => { won = true; localStorage.setItem("won", "1"); show(t(10), [[t(11), menu]], "🏆"); say(t(10)); }]]); say(t(9)); }); }
function menu() {
    show(t(11), [[t(12), () => { const sc = [0, 0], keys = Object.keys(S); quiz(Array.from({ length: 10 }, () => S[pick(keys)][1]()), () => show(`👤1  ${sc[0]} : ${sc[1]}  👤2`, [[t(11), menu]], "🏆"), 0, sc); }],
        [t(13), () => show(t(13), Object.keys(S).map(s => [s, () => show(`${t(4)}: ${s}\n${story(s)}`, [["✎", () => quiz([S[s][1]()], menu)], [t(11), menu]], S[s][0])]), "", true)],
        [`${t(1)} 1–5`, classes], ["🌍", countries]]);
}
countries();
