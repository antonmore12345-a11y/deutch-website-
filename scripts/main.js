// main.js — автоматически генерирует 800 уникальных заданий на каждый курс (A1,A2,B1,B2)
// Поддерживает разную формулировку вопросов и уровни сложности (1..5).
// Проверка ответов — нечувствительна к регистру; допускает простую нормализацию.

const courseButtons = document.querySelectorAll(".course-btn");
const exerciseSection = document.getElementById("exercise");
const finishSection = document.getElementById("finish");
const courseSelect = document.getElementById("courseSelect");

const taskTitle = document.getElementById("taskTitle");
const taskText = document.getElementById("taskText");
const feedback = document.getElementById("feedback");
const userAnswer = document.getElementById("userAnswer");
const checkBtn = document.getElementById("checkBtn");
const backBtn = document.getElementById("backBtn");
const difficultyEl = document.getElementById("difficulty");
const progressBar = document.getElementById("progressBar");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const finishBtn = document.getElementById("finishBtn");
const finishText = document.getElementById("finishText");

let currentCourse = "";
let currentIndex = 0;
let courses = {}; // будет хранить массивы заданий

// ----------------- Словари (реальные слова/фразы) -----------------
// Не нужно 800 разных слов — комбинируем шаблоны (вопросы) и словарь,
// чтобы получить 800 уникальных текстов. Тем не менее словарь достаточно объёмный.
const vocabA1 = [
  ["Hallo","привет"],["Tschüss","пока"],["Guten Morgen","доброе утро"],["Gute Nacht","спокойной ночи"],
  ["Haus","дом"],["Hund","собака"],["Katze","кошка"],["Auto","машина"],["Buch","книга"],
  ["Stuhl","стул"],["Tisch","стол"],["Tür","дверь"],["Fenster","окно"],["Wasser","вода"],
  ["Brot","хлеб"],["Milch","молоко"],["Mutter","мать"],["Vater","отец"],["Bruder","брат"],
  ["Schwester","сестра"],["Tag","день"],["Nacht","ночь"],["Ja","да"],["Nein","нет"],
  ["Bitte","пожалуйста"],["Danke","спасибо"],["Entschuldigung","извините"],["Schule","школа"],
  ["Lehrer","учитель"],["Schüler","ученик"],["Stadt","город"],["Dorf","деревня"],["Apfel","яблоко"],
  ["Zucker","сахар"],["Salz","соль"],["Tasse","чашка"],["Gabel","вилка"],["Löffel","ложка"],
  ["Kaffee","кофе"],["Tee","чай"],["Zeit","время"],["Jahr","год"],["Name","имя"],
  ["Freund","друг"],["Familie","семья"],["Arbeit","работа"],["Straße","улица"],["Nummer","номер"],
  ["Telefon","телефон"],["Brief","письмо"],["Spiel","игра"],["Kind","ребенок"],["Mann","мужчина"],
  ["Frau","женщина"]
];

const vocabA2 = [
  ["Frühstück","завтрак"],["Mittagessen","обед"],["Abendessen","ужин"],["Reise","путешествие"],
  ["Wetter","погода"],["Freundschaft","дружба"],["Arbeiten","работать"],["Schlafen","спать"],
  ["Trinken","пить"],["Lesen","читать"],["Schreiben","писать"],["Lernen","учить"],["Sprechen","говорить"],
  ["Verstehen","понимать"],["Kaufen","покупать"],["Verkaufen","продавать"],["Preis","цена"],
  ["Geld","деньги"],["Markt","рынок"],["Restaurant","ресторан"],["Küche","кухня"],["Rechnung","счёт"],
  ["Zimmer","комната"],["Bett","кровать"],["Dusche","душ"],["Schlüssel","ключ"],["Koffer","чемодан"],
  ["Fahrrad","велосипед"],["Bus","автобус"],["Zug","поезд"],["Flug","рейс"],["Bahnhof","вокзал"],
  ["Flughafen","аэропорт"],["Ticket","билет"],["Reservierung","бронирование"],["Termin","встреча"],
  ["Gesundheit","здоровье"],["Arzt","врач"],["Krankenhaus","больница"],["Medikament","лекарство"],
  ["Übung","упражнение"],["Antwort","ответ"],["Frage","вопрос"],["Nachricht","сообщение"],
  ["Email","электронное письмо"],["Computer","компьютер"],["Internet","интернет"],["Problem","проблема"],
  ["Lösung","решение"],["Information","информация"]
];

const vocabB1 = [
  ["Entscheidung","решение"],["Verantwortung","ответственность"],["Umwelt","окружающая среда"],
  ["Zukunft","будущее"],["Erfahrung","опыт"],["Forschung","исследование"],["Wirtschaft","экономика"],
  ["Politik","политика"],["Kultur","культура"],["Gesellschaft","общество"],["Bildung","образование"],
  ["Nachrichten","новости"],["Diskussion","обсуждение"],["Argument","аргумент"],["Meinung","мнение"],
  ["Konflikt","конфликт"],["Projekt","проект"],["Strategie","стратегия"],["Chance","шанс"],["Risiko","риск"],
  ["Investition","инвестиция"],["Vertrag","договор"],["Recht","право"],["Gesetz","закон"],["Beruf","профессия"],
  ["Karriere","карьера"],["Team","команда"],["Innovation","инновация"],["Technologie","технология"],
  ["Daten","данные"],["Analyse","анализ"],["Ergebnis","результат"],["Motivation","мотивация"],
  ["Qualität","качество"],["Ressource","ресурс"],["Effizienz","эффективность"],["Kritik","критика"],
  ["Interview","интервью"],["Debatte","дебаты"],["Trend","тренд"],["Prozess","процесс"]
];

const vocabB2 = [
  ["Bewusstsein","сознание"],["Gleichberechtigung","равенство"],["Nachhaltigkeit","устойчивость"],
  ["Globalisierung","глобализация"],["Freiheit","свобода"],["Integration","интеграция"],["Demokratie","демократия"],
  ["Transparenz","прозрачность"],["Ethik","этика"],["Philosophie","философия"],["Theorie","теория"],
  ["Praxis","практика"],["Klimawandel","изменение климата"],["Biodiversität","биоразнообразие"],
  ["Energie","энергия"],["Infrastruktur","инфраструктура"],["Sozialpolitik","социальная политика"],
  ["Menschenrecht","права человека"],["Finanzsystem","финансовая система"],["Migration","миграция"],
  ["Demografie","демография"],["Wissenschaft","наука"],["Identität","идентичность"],["Kommunikation","коммуникация"],
  ["Medien","медиа"],["Diskurs","дискурс"],["Konsens","консенсус"],["Regulierung","регулирование"],
  ["Autonomie","автономия"],["Legitimität","легитимность"],["Komplexität","сложность"],["Ambivalenz","амбивалентность"],
  ["Privatsphäre","конфиденциальность"],["Innovation","инновация"],["Kapital","капитал"],["Lobby","лобби"]
];

// ----------------- Шаблоны вопросов -----------------
// Разные формулировки, направления перевода (de->ru или ru->de) и небольшие вариации
const templates = [
  { f:(de,ru,i) => `Переведи слово "${de}" на русский. (№${i})`, dir:"de->ru" },
  { f:(de,ru,i) => `Что означает "${de}"? Коротко на русском. (№${i})`, dir:"de->ru" },
  { f:(de,ru,i) => `Как будет по-немецки "${ru}"? (№${i})`, dir:"ru->de" },
  { f:(de,ru,i) => `Напиши перевод: ${de} → ? (вариант ${i})`, dir:"de->ru" },
  { f:(de,ru,i) => `Дай немецкий эквивалент слова "${ru}". (вариант ${i})`, dir:"ru->de" },
  { f:(de,ru,i) => `Короткий перевод "${de}" (вариант ${i})`, dir:"de->ru" },
  { f:(de,ru,i) => `Переведи: "${ru}" — ответ на немецком. (№${i})`, dir:"ru->de" },
  { f:(de,ru,i) => `Что значит "${de}"? Ответ на русском одним словом. (№${i})`, dir:"de->ru" },
  { f:(de,ru,i) => `Как сказать по-немецки: "${ru}"? (вариант ${i})`, dir:"ru->de" },
  { f:(de,ru,i) => `Перевод слова ${de} — ? (№${i})`, dir:"de->ru" }
];

// ----------------- Утилиты -----------------
function normalizeAnswer(s){
  return s
    .toLowerCase()
    .replace(/[.,!?"«»()]/g,"")
    .replace(/\s+/g," ")
    .trim();
}

// Генерация заданий: комбинируем словарь и шаблоны, следим за уникальностью текста
function generateTasksFor(levelName, vocab, total = 800) {
  const tasks = [];
  const seenQ = new Set();
  let idx = 1;
  let wIdx = 0;
  // loop пока не нагенерим total уникальных вопросов
  while (tasks.length < total) {
    const pair = vocab[wIdx % vocab.length];
    const de = pair[0].trim();
    const ru = pair[1].trim();
    // комбинируем: меняем шаблон в зависимости от количества сдвига, также добавим небольшой вариант
    const template = templates[(tasks.length + Math.floor(wIdx/3)) % templates.length];
    const q = template.f(de, ru, idx);
    if (!seenQ.has(q)) {
      const dir = template.dir;
      const answerRaw = dir === "de->ru" ? ru : de;
      const answer = normalizeAnswer(answerRaw);
      // difficulty: каждое 160 заданий подъём сложности (800/5=160)
      const difficulty = Math.min(5, Math.ceil((tasks.length + 1) / 160));
      tasks.push({ id: idx, question: q, answer, difficulty });
      seenQ.add(q);
      idx++;
    }
    wIdx++;
    // safety: если словарь слишком мал и шаблоны не дают уникальности — немного варьируем добавкой индекса в текст вопроса
    if (wIdx > vocab.length * 50 && tasks.length < total) {
      // добавим вариант с пояснением, чтобы получить уникальный текст
      const extraQ = `Переведи "${de}" (вариант пояснение ${idx}).`;
      if (!seenQ.has(extraQ)) {
        tasks.push({ id: idx, question: extraQ, answer: normalizeAnswer(ru), difficulty: Math.min(5, Math.ceil((tasks.length + 1) / 160)) });
        seenQ.add(extraQ);
        idx++;
      }
    }
  }
  return tasks;
}

// ----------------- Сборка всех курсов -----------------
courses = {
  A1: generateTasksFor("A1", vocabA1, 800),
  A2: generateTasksFor("A2", vocabA2, 800),
  B1: generateTasksFor("B1", vocabB1, 800),
  B2: generateTasksFor("B2", vocabB2, 800)
};

// ----------------- UI / Логика показа -----------------
function showCourseSelection() {
  courseSelect.classList.remove("hidden");
  exerciseSection.classList.add("hidden");
  finishSection.classList.add("hidden");
}

function startCourse(level) {
  currentCourse = level;
  currentIndex = 0;
  courseSelect.classList.add("hidden");
  exerciseSection.classList.remove("hidden");
  finishSection.classList.add("hidden");
  progressBar.max = courses[currentCourse].length;
  updateUI();
}

function updateUI() {
  const arr = courses[currentCourse];
  const task = arr[currentIndex];
  taskTitle.textContent = `Курс ${currentCourse} — Задание ${currentIndex + 1} из ${arr.length}`;
  taskText.textContent = task.question;
  difficultyEl.textContent = `Сложность: ${task.difficulty} / 5`;
  progressBar.value = currentIndex + 1;
  feedback.textContent = "";
  userAnswer.value = "";
  finishBtn.classList.toggle("hidden", currentIndex < arr.length - 1);
}

// Навесим события на кнопки курсов
courseButtons.forEach(btn => {
  btn.addEventListener("click", () => startCourse(btn.dataset.level));
});

// Проверка ответа
checkBtn.addEventListener("click", () => {
  const arr = courses[currentCourse];
  const task = arr[currentIndex];
  const input = normalizeAnswer(userAnswer.value || "");
  if (!input) {
    feedback.textContent = "Введите ответ.";
    return;
  }
  // Точное сравнение с нормализацией. Позже можно добавить fuzzy-logic / список допустимых вариантов.
  if (input === task.answer) {
    feedback.textContent = "✅ Правильно!";
    setTimeout(() => {
      if (currentIndex < arr.length - 1) {
        currentIndex++;
        updateUI();
      } else {
        showFinish();
      }
    }, 500);
  } else {
    feedback.textContent = `❌ Неправильно. Правильный ответ: "${task.answer}"`;
  }
});

// навигация
nextBtn.addEventListener("click", () => {
  const arr = courses[currentCourse];
  if (currentIndex < arr.length - 1) {
    currentIndex++;
    updateUI();
  } else {
    showFinish();
  }
});
prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    updateUI();
  }
});
finishBtn.addEventListener("click", showFinish);
backBtn.addEventListener("click", showCourseSelection);

function showFinish() {
  exerciseSection.classList.add("hidden");
  finishSection.classList.remove("hidden");
  const total = courses[currentCourse].length;
  finishText.textContent = `Курс ${currentCourse} — пройдено ${currentIndex + 1} из ${total} заданий.`;
}

// инициализация
showCourseSelection();

