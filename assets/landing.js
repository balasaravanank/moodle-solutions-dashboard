const modules = new Map();
QUIZ_DATA.forEach((quiz, index) => {
  const number = parseInt(quiz.section.match(/\d+/)[0], 10);
  if (!modules.has(number)) {
    modules.set(number, { questions: 0, days: new Map(), exams: [] });
  }
  const module = modules.get(number);
  module.questions += quiz.questions.length;
  const day = quiz.title.match(/M\d+T(\d+)/i);
  if (!day) {
    module.exams.push(index);
    return;
  }
  // A day opens on its live coding quiz, the first one the dashboard lists.
  const dayNumber = parseInt(day[1], 10);
  if (!module.days.has(dayNumber) || /live/i.test(quiz.title)) {
    module.days.set(dayNumber, index);
  }
});

function quizLink(moduleNumber, index, label) {
  const link = document.createElement("a");
  link.className = "btn";
  link.href =
    (moduleNumber >= 11 ? "modules-11-15.html" : "modules-05-10.html") +
    "?quiz=" +
    index;
  link.textContent = label;
  link.setAttribute("aria-label", "Module " + moduleNumber + ", " + label);
  return link;
}

const list = document.getElementById("module-list");
[...modules.keys()]
  .sort((a, b) => a - b)
  .forEach((number) => {
    const module = modules.get(number);
    const item = document.createElement("li");
    const art = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    art.setAttribute("class", "topic-art");
    art.setAttribute("aria-hidden", "true");
    art.innerHTML = '<use href="assets/icons/topics.svg#module-' + number + '" />';
    const title = document.createElement("h3");
    title.textContent = MODULE_TOPICS[number] || "Module " + number;
    const meta = document.createElement("p");
    meta.textContent = "Module " + number + ", " + module.questions + " questions";
    const days = document.createElement("div");
    days.className = "module-days";
    [...module.days.keys()]
      .sort((a, b) => a - b)
      .forEach((day) => {
        days.append(quizLink(number, module.days.get(day), "Day " + day));
      });
    module.exams.forEach((index, position) => {
      const suffix = module.exams.length > 1 ? " " + (position + 1) : "";
      days.append(quizLink(number, index, "Exam" + suffix));
    });
    item.append(art, title, meta, days);
    list.append(item);
  });

const questionTotal = QUIZ_DATA.reduce((sum, q) => sum + q.questions.length, 0);
document.getElementById("stat-questions").textContent = questionTotal;
document.getElementById("stat-quizzes").textContent = QUIZ_DATA.length;
document.getElementById("stat-modules").textContent = modules.size;
