const sidebarMenuList = document.getElementById("sidebar-menu-list");
const txtSidebarSearch = document.getElementById("txt-sidebar-search");
const txtGlobalSearch = document.getElementById("txt-global-search");
const searchResultsContainer = document.getElementById(
  "search-results-container",
);
const lblSidebarCourse = document.getElementById("lbl-sidebar-course");
const lblSidebarMeta = document.getElementById("lbl-sidebar-meta");
const contentViewPanel = document.getElementById("content-view-panel");
const contentPlaceholderPanel = document.getElementById(
  "content-placeholder-panel",
);
const lblActiveSection = document.getElementById("lbl-active-section");
const lblActiveTitle = document.getElementById("lbl-active-title");
const linkQuizPage = document.getElementById("link-quiz-page");
const linkQuizReview = document.getElementById("link-quiz-review");
const questionsListContainer = document.getElementById(
  "questions-list-container",
);
const sidebarDrawer = document.getElementById("sidebar-drawer");
const sidebarBackdrop = document.getElementById("sidebar-backdrop");
const btnMobileMenu = document.getElementById("btn-mobile-menu");
const lblMobileCourseTitle = document.getElementById("lbl-mobile-course-title");
const lblMobileTotalCount = document.getElementById("lbl-mobile-total-count");
const btnPrevQuiz = document.getElementById("btn-prev-quiz");
const btnNextQuiz = document.getElementById("btn-next-quiz");
const quizNavBar = document.getElementById("quiz-nav-bar");
const mainContent = document.getElementById("main-content");

const COMPLETED_STORAGE_KEY = "moodle_completed_quizzes_v1";
let completedQuizzes = JSON.parse(
  localStorage.getItem(COMPLETED_STORAGE_KEY) || "[]",
);
let activeQuizIndex = null;
let searchHighlightIndex = -1;
const collapsedGroups = new Set();
let sidebarTreeReady = false;
const btnCollapseAll = document.getElementById("btn-collapse-all");
const btnExpandAll = document.getElementById("btn-expand-all");
const btnCloseSidebar = document.getElementById("btn-close-sidebar");
const btnMarkDone = document.getElementById("btn-mark-done");
const LAST_QUIZ_KEY = "moodle_last_quiz_v1";
const SIDEBAR_COLLAPSED_KEY = "moodle_sidebar_collapsed_v1";
const mobileSidebarQuery = window.matchMedia("(max-width: 768px)");
const AOA_HOMEWORK_TITLES = new Set([
  "M11T01 - Home Work Coding SEB",
  "M11T02 - Homework Coding SEB",
  "M11T03 - Homework Coding SEB",
  "M11T04 - Homework Coding SEB",
  "M11T05 - Homework Coding SEB",
  "M12T01 - Homework Coding SEB CONFIG",
  "M12T02 - Homework Coding SEB CONFIG",
  "M12T03 - Homework Coding SEB CONFIG",
  "M12T04 - Home work Coding SEB CONFIG",
  "M12T05 - Homework Coding SEB CONFIG",
  "M13T01 - N Queens Problem & knight tour Home Work SEB CONFIG",
  "M13T02 - (Rat_in_Maze,Subset_Sum) - Homewok -SEB CONFIG",
  "M13T03 - Home Work SEB CONFIG",
  "M13T04 - Homework SEB CONFIG",
  "M13T05-Permutation Home Work SEB CONFIG",
  "M14T01 - Homework Coding questions SEB CONFIG",
  "M14T02 - Coding - Frog Jump, House Robber SEB CONFIG",
  "M14T03- Dynamic Programming - Coin Change, Minimum Cost Home Work SEB CONFIG",
  "M14T04-Dynamic Programming - Longest Common Subsequence, Longest Palindromic SubSequence Home Work SEB CONFIG",
  "M14T05-Dynamic Programming - Longest Increasing Subsequence, Edit Distance -SEB CONFIG",
  "M15T01 - Homework Coding SEB config",
  "M15T02 - Homework Coding SEB CONFIG",
  "M15T03 - Homework Coding- SEB CONFIG",
  "M15T04 - Homework Coding SEB CONFIG",
  "M15T05 - Homework Coding SEB CONFIG",
]);

const PAGE_MIN = Number(document.body.dataset.moduleMin || 0);
const PAGE_MAX = Number(document.body.dataset.moduleMax || 99);

function moduleNumber(quiz) {
  const sectionMatch = String(quiz.section || "").match(/(\d+)/);
  if (sectionMatch) {
    return parseInt(sectionMatch[1], 10);
  }
  const titleMatch = String(quiz.title || "").match(/M(\d+)/i);
  return titleMatch ? parseInt(titleMatch[1], 10) : null;
}

function isOnCurrentPage(quiz) {
  const number = moduleNumber(quiz);
  return number !== null && number >= PAGE_MIN && number <= PAGE_MAX;
}

function pageFileForQuiz(quiz) {
  const number = moduleNumber(quiz);
  return number !== null && number >= 11
    ? "modules-11-15.html"
    : "modules-05-10.html";
}

function catalogEntries() {
  return QUIZ_DATA.map((quiz, originalIndex) => ({ quiz, originalIndex }));
}

function pageEntries() {
  return catalogEntries().filter((entry) => isOnCurrentPage(entry.quiz));
}

function quizKeyFor(entry) {
  return (
    entry.quiz.reviewUrl ||
    entry.quiz.url ||
    entry.quiz.section + "||" + entry.quiz.title + "||" + entry.originalIndex
  );
}

function orderedPageIndexes(entries) {
  const sections = {};
  entries.forEach((entry) => {
    if (!sections[entry.quiz.section]) {
      sections[entry.quiz.section] = [];
    }
    sections[entry.quiz.section].push(entry);
  });

  const sortedSectionNames = Object.keys(sections).sort((a, b) => {
    const numA = parseInt(a.replace(/\D/g, ""), 10) || 0;
    const numB = parseInt(b.replace(/\D/g, ""), 10) || 0;
    return numA - numB;
  });

  const ordered = [];
  sortedSectionNames.forEach((sectionName) => {
    [...sections[sectionName]].sort(compareQuizEntries).forEach((entry) => {
      ordered.push(entry.originalIndex);
    });
  });
  return ordered;
}

document.addEventListener("DOMContentLoaded", () => {
  const pageQuizzes = pageEntries();
  lblSidebarCourse.textContent = "Java Modules";
  lblMobileTotalCount.textContent = String(pageQuizzes.length);

  ensureSidebarTreeDefaults();
  renderSidebarMenu(pageQuizzes);
  restoreSidebarState();
  setupEventListeners();
  renderProgress();
  openQuizFromUrl();
});

function toggleCompletion(quizKey, isChecked) {
  if (isChecked) {
    if (!completedQuizzes.includes(quizKey)) {
      completedQuizzes.push(quizKey);
    }
  } else {
    completedQuizzes = completedQuizzes.filter((key) => key !== quizKey);
  }
  localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(completedQuizzes));
  renderProgress();
}

function isDone(entry) {
  return completedQuizzes.includes(quizKeyFor(entry));
}

function progressOf(entries) {
  const done = entries.filter(isDone).length;
  const percent = entries.length ? (done / entries.length) * 100 : 0;
  return { done, total: entries.length, percent };
}

function barHtml(percent) {
  return (
    '<span class="bar" aria-hidden="true"><span style="width: ' +
    percent +
    '%"></span></span>'
  );
}

function renderProgress() {
  const all = progressOf(catalogEntries());
  lblSidebarMeta.textContent = all.done + " of " + all.total + " quizzes done";
  document.getElementById("bar-sidebar").style.width = all.percent + "%";
  if (activeQuizIndex === null) {
    renderHome();
    return;
  }
  const done = isDone({
    quiz: QUIZ_DATA[activeQuizIndex],
    originalIndex: activeQuizIndex,
  });
  btnMarkDone.setAttribute("aria-pressed", done ? "true" : "false");
  btnMarkDone.textContent = done ? "Done" : "Mark as done";
}

let homeRange = PAGE_MIN >= 11 ? "11" : "05";

function renderHome() {
  const entries = orderedPageIndexes(catalogEntries()).map((index) => ({
    quiz: QUIZ_DATA[index],
    originalIndex: index,
  }));
  const inModule = (number) =>
    entries.filter((entry) => moduleNumber(entry.quiz) === number);
  const nextIn = (list) => list.find((entry) => !isDone(entry)) || list[0];

  const lastKey = localStorage.getItem(LAST_QUIZ_KEY);
  const last = entries.find((entry) => quizKeyFor(entry) === lastKey);
  // A finished quiz hands over to the next open one in the same module.
  const current = last
    ? isDone(last)
      ? nextIn(inModule(moduleNumber(last.quiz)))
      : last
    : nextIn(pageEntries());
  const currentModule = moduleNumber(current.quiz);

  const rows = Object.keys(MODULE_TOPICS)
    .map(Number)
    .filter((number) => number >= 11 === (homeRange === "11"))
    .map((number) => {
      const list = inModule(number);
      const progress = progressOf(list);
      const questions = list.reduce((n, e) => n + e.quiz.questions.length, 0);
      return (
        '<button type="button" class="catalogue-row" data-open-quiz="' +
        nextIn(list).originalIndex +
        '"><svg class="topic-art" aria-hidden="true"><use href="assets/icons/topics.svg#module-' +
        number +
        '" /></svg><span class="catalogue-name">' +
        escapeHtml(MODULE_TOPICS[number]) +
        '</span><span class="catalogue-progress">' +
        barHtml(progress.percent) +
        "<span>" +
        progress.done +
        " of " +
        progress.total +
        '</span></span><span class="catalogue-module">Module ' +
        number +
        '</span><span class="catalogue-count">' +
        questions +
        ' questions</span><span class="icon icon-next"></span></button>'
      );
    })
    .join("");

  const kinds = [
    ["live", "Live coding"],
    ["inclass", "In-class coding"],
    ["homework", "Homework"],
  ];
  const stat = (label, list) => {
    const progress = progressOf(list);
    return (
      '<div class="progress-stat"><p><strong>' +
      progress.done +
      "</strong> / " +
      progress.total +
      "</p><p>" +
      label +
      "</p>" +
      barHtml(progress.percent) +
      "</div>"
    );
  };
  const tab = (range, label) =>
    '<button type="button" data-range="' +
    range +
    '" aria-pressed="' +
    (homeRange === range) +
    '">' +
    label +
    "</button>";

  contentPlaceholderPanel.innerHTML =
    '<div class="home-main"><h2>' +
    (last ? "Pick up where you left off" : "Pick a quiz to start") +
    '</h2><button type="button" class="continue-card" data-open-quiz="' +
    current.originalIndex +
    '"><span class="continue-title">' +
    escapeHtml(MODULE_TOPICS[currentModule]) +
    '</span><span class="continue-meta">' +
    escapeHtml(quizBreadcrumb(current.quiz)) +
    '</span><span class="icon icon-next"></span>' +
    barHtml(progressOf(inModule(currentModule)).percent) +
    '</button><section class="catalogue" aria-label="Browse by module"><div class="catalogue-tabs">' +
    tab("05", "Modules 05–10") +
    tab("11", "Modules 11–15") +
    "</div>" +
    rows +
    '</section></div><aside class="progress-panel" aria-label="Your progress"><h3>Your progress</h3>' +
    stat("All quizzes", entries) +
    kinds
      .map(([kind, label]) =>
        stat(
          label,
          entries.filter((entry) => classifyQuiz(entry.quiz).kind === kind),
        ),
      )
      .join("") +
    "</aside>";
}

function parseDayCode(title) {
  const match = String(title || "").match(/M(\d{1,2})T(\d{1,2})/i);
  if (!match) {
    return null;
  }
  return {
    moduleNum: parseInt(match[1], 10),
    dayNum: parseInt(match[2], 10),
  };
}

function classifyQuiz(quiz) {
  const title = String(quiz.title || "");
  const lower = title.toLowerCase();
  const day = parseDayCode(title);
  const moduleNum = moduleNumber(quiz);

  if (/assessment exam/i.test(title)) {
    return {
      kind: "assessment",
      kindLabel: "Final assessment",
      typePriority: 90,
      moduleNum,
      dayNum: null,
      dayLabel: "Final assessment",
    };
  }

  let kind = "other";
  let kindLabel = "Other quiz";
  let typePriority = 80;

  if (/\blive\b/.test(lower) && /cod/.test(lower)) {
    kind = "live";
    kindLabel = "Live Coding";
    typePriority = 1;
  } else if (/\b(in[-\s]?class|class)\b/.test(lower) && /cod/.test(lower)) {
    kind = "inclass";
    kindLabel = "In-Class Coding";
    typePriority = 2;
  } else if (
    /home\s*wok|home\s*work|homework/.test(lower) ||
    AOA_HOMEWORK_TITLES.has(title)
  ) {
    kind = "homework";
    kindLabel = "Homework";
    typePriority = 3;
  }

  return {
    kind,
    kindLabel,
    typePriority,
    moduleNum,
    dayNum: day ? day.dayNum : null,
    dayLabel: day ? "Day " + day.dayNum : null,
  };
}

function quizBreadcrumb(quiz) {
  const info = classifyQuiz(quiz);
  const parts = [];
  if (quiz.section) {
    parts.push(quiz.section);
  }
  if (info.kind === "assessment") {
    parts.push("Final assessment");
  } else if (info.dayLabel) {
    parts.push(info.dayLabel);
    parts.push(info.kindLabel);
  } else {
    parts.push(info.kindLabel);
  }
  return parts.join(" / ");
}

function displayQuizLabel(quiz) {
  const info = classifyQuiz(quiz);
  if (info.kind === "other") {
    return quiz.title;
  }
  if (info.kind === "assessment") {
    return "Final assessment";
  }
  return info.kindLabel;
}

function compareQuizEntries(a, b) {
  const keyA = classifyQuiz(a.quiz);
  const keyB = classifyQuiz(b.quiz);

  if ((keyA.moduleNum || 0) !== (keyB.moduleNum || 0)) {
    return (keyA.moduleNum || 0) - (keyB.moduleNum || 0);
  }
  if (keyA.kind === "assessment" && keyB.kind !== "assessment") return 1;
  if (keyB.kind === "assessment" && keyA.kind !== "assessment") return -1;
  if ((keyA.dayNum || 99) !== (keyB.dayNum || 99)) {
    return (keyA.dayNum || 99) - (keyB.dayNum || 99);
  }
  if (keyA.typePriority !== keyB.typePriority) {
    return keyA.typePriority - keyB.typePriority;
  }
  return String(a.quiz.title).localeCompare(String(b.quiz.title));
}

function groupKey(parts) {
  return parts.join(":");
}

function isGroupCollapsed(key, forceExpand) {
  if (forceExpand) {
    return false;
  }
  return collapsedGroups.has(key);
}

function toggleGroup(key) {
  if (collapsedGroups.has(key)) {
    collapsedGroups.delete(key);
  } else {
    collapsedGroups.add(key);
  }
  refreshSidebar();
}

function collectGroupKeys(entries) {
  const keys = [];
  const modules = new Map();
  entries.forEach((entry) => {
    const moduleNum = moduleNumber(entry.quiz);
    if (!modules.has(moduleNum)) {
      modules.set(moduleNum, {
        days: new Set(),
        assessment: false,
        other: false,
      });
    }
    const bucket = modules.get(moduleNum);
    const info = classifyQuiz(entry.quiz);
    if (info.kind === "assessment") {
      bucket.assessment = true;
    } else if (info.dayNum !== null) {
      bucket.days.add(info.dayNum);
    } else {
      bucket.other = true;
    }
  });
  [...modules.keys()]
    .sort((a, b) => a - b)
    .forEach((moduleNum) => {
      const bucket = modules.get(moduleNum);
      keys.push(groupKey(["module", moduleNum]));
      [...bucket.days]
        .sort((a, b) => a - b)
        .forEach((dayNum) => {
          keys.push(groupKey(["module", moduleNum, "day", dayNum]));
        });
      if (bucket.assessment) {
        keys.push(groupKey(["module", moduleNum, "assessment"]));
      }
      if (bucket.other) {
        keys.push(groupKey(["module", moduleNum, "other"]));
      }
    });
  return keys;
}

function collapseAllGroups() {
  collectGroupKeys(pageEntries()).forEach((key) => collapsedGroups.add(key));
  refreshSidebar();
}

function expandAllGroups() {
  collapsedGroups.clear();
  refreshSidebar();
}

function ensureSidebarTreeDefaults() {
  if (sidebarTreeReady) {
    return;
  }
  sidebarTreeReady = true;
  collectGroupKeys(pageEntries()).forEach((key) => collapsedGroups.add(key));
}

function expandQuizPath(quiz) {
  const moduleNum = moduleNumber(quiz);
  if (moduleNum === null) {
    return;
  }
  collapsedGroups.delete(groupKey(["module", moduleNum]));
  const info = classifyQuiz(quiz);
  if (info.kind === "assessment") {
    collapsedGroups.delete(groupKey(["module", moduleNum, "assessment"]));
    return;
  }
  if (info.dayNum !== null) {
    collapsedGroups.delete(groupKey(["module", moduleNum, "day", info.dayNum]));
    return;
  }
  collapsedGroups.delete(groupKey(["module", moduleNum, "other"]));
}

function createGroupHeader(key, label, count, className, forceExpand) {
  const collapsed = isGroupCollapsed(key, forceExpand);
  const header = document.createElement("button");
  header.type = "button";
  header.className = className;
  header.setAttribute("aria-expanded", collapsed ? "false" : "true");
  header.dataset.groupKey = key;

  const arrow = document.createElement("span");
  arrow.className = "task-arrow";
  arrow.setAttribute("aria-hidden", "true");

  const text = document.createElement("span");
  text.className = "group-header-label";
  text.textContent = label;

  const badge = document.createElement("span");
  badge.className = "group-count";
  badge.textContent = String(count);

  header.appendChild(arrow);
  header.appendChild(text);
  header.appendChild(badge);
  header.addEventListener("click", () => toggleGroup(key));
  return { header, collapsed };
}

function renderQuizItem(entry) {
  const quizKey = quizKeyFor(entry);
  const isCompleted = completedQuizzes.includes(quizKey);
  const wrapper = document.createElement("div");
  wrapper.className = "quiz-link-wrapper";

  const link = document.createElement("button");
  link.type = "button";
  link.className = "quiz-link";
  link.dataset.quizIndex = String(entry.originalIndex);
  if (entry.originalIndex === activeQuizIndex) {
    link.setAttribute("aria-current", "true");
    link.classList.add("active");
  }
  if (isCompleted) {
    link.classList.add("completed");
  }

  const titleSpan = document.createElement("span");
  titleSpan.className = "quiz-title-txt";
  titleSpan.textContent = displayQuizLabel(entry.quiz);

  const metaSpan = document.createElement("span");
  metaSpan.className = "quiz-meta-txt";
  const original = entry.quiz.title;
  const questionLabel =
    entry.quiz.questions.length +
    (entry.quiz.questions.length === 1 ? " question" : " questions");
  metaSpan.textContent =
    original === displayQuizLabel(entry.quiz)
      ? questionLabel
      : original;
  link.title = original;
  link.setAttribute(
    "aria-label",
    displayQuizLabel(entry.quiz) + ", " + original + ", " + questionLabel,
  );

  link.appendChild(titleSpan);
  link.appendChild(metaSpan);
  link.addEventListener("click", () => {
    selectQuiz(entry.originalIndex);
    closeMobileMenu();
  });

  const chk = document.createElement("input");
  chk.type = "checkbox";
  chk.className = "completion-checkbox";
  chk.checked = isCompleted;
  chk.setAttribute("aria-label", "Mark " + original + " as completed");
  chk.addEventListener("click", (e) => {
    e.stopPropagation();
  });
  chk.addEventListener("change", (e) => {
    const checked = e.target.checked;
    toggleCompletion(quizKey, checked);
    link.classList.toggle("completed", checked);
  });

  wrapper.appendChild(link);
  wrapper.appendChild(chk);
  return wrapper;
}

function missingDayNotes(dayEntries) {
  const kinds = new Set(
    dayEntries.map((entry) => classifyQuiz(entry.quiz).kind),
  );
  const notes = [];
  if (!kinds.has("live")) notes.push("Live Coding");
  if (!kinds.has("inclass")) notes.push("In-Class Coding");
  if (!kinds.has("homework")) notes.push("Homework");
  if (!notes.length) {
    return null;
  }
  return (
    notes.join(", ") +
    (notes.length === 1 ? " is" : " are") +
    " not present in the source for this day."
  );
}

function renderSidebarMenu(entries) {
  sidebarMenuList.innerHTML = "";
  const forceExpand = Boolean(txtSidebarSearch.value.trim());

  if (!entries.length) {
    const empty = document.createElement("p");
    empty.className = "sidebar-empty-state";
    empty.textContent = txtSidebarSearch.value.trim()
      ? "No quizzes match this filter."
      : "No quizzes are available on this page.";
    sidebarMenuList.appendChild(empty);
    return;
  }

  const modules = new Map();
  entries.forEach((entry) => {
    const moduleNum = moduleNumber(entry.quiz);
    const sectionName = entry.quiz.section || "Module " + moduleNum;
    if (!modules.has(moduleNum)) {
      modules.set(moduleNum, {
        sectionName,
        days: new Map(),
        assessment: [],
        other: [],
      });
    }
    const bucket = modules.get(moduleNum);
    const info = classifyQuiz(entry.quiz);
    if (info.kind === "assessment") {
      bucket.assessment.push(entry);
    } else if (info.dayNum !== null) {
      if (!bucket.days.has(info.dayNum)) {
        bucket.days.set(info.dayNum, []);
      }
      bucket.days.get(info.dayNum).push(entry);
    } else {
      bucket.other.push(entry);
    }
  });

  [...modules.keys()]
    .sort((a, b) => a - b)
    .forEach((moduleNum) => {
      const bucket = modules.get(moduleNum);
      const moduleEntriesCount =
        [...bucket.days.values()].reduce(
          (sum, dayEntries) => sum + dayEntries.length,
          0,
        ) +
        bucket.assessment.length +
        bucket.other.length;
      const moduleKey = groupKey(["module", moduleNum]);
      const moduleGroup = document.createElement("div");
      moduleGroup.className = "section-group";
      const moduleHeader = createGroupHeader(
        moduleKey,
        bucket.sectionName,
        moduleEntriesCount,
        "section-toggle",
        forceExpand,
      );
      if (moduleHeader.collapsed) {
        moduleGroup.classList.add("collapsed");
      }
      moduleGroup.appendChild(moduleHeader.header);

      const moduleBody = document.createElement("div");
      moduleBody.className = "section-group-content";

      [...bucket.days.keys()]
        .sort((a, b) => a - b)
        .forEach((dayNum) => {
          const dayEntries = [...bucket.days.get(dayNum)].sort(
            compareQuizEntries,
          );
          const dayKey = groupKey(["module", moduleNum, "day", dayNum]);
          const dayGroup = document.createElement("div");
          dayGroup.className = "task-group";
          const sampleCode = parseDayCode(dayEntries[0].quiz.title);
          const dayTitle =
            "Day " +
            dayNum +
            (sampleCode
              ? " (M" +
                String(sampleCode.moduleNum).padStart(2, "0") +
                "T" +
                String(dayNum).padStart(2, "0") +
                ")"
              : "");
          const dayHeader = createGroupHeader(
            dayKey,
            dayTitle,
            dayEntries.length,
            "task-group-header",
            forceExpand,
          );
          if (dayHeader.collapsed) {
            dayGroup.classList.add("collapsed");
          }
          dayGroup.appendChild(dayHeader.header);

          const dayBody = document.createElement("div");
          dayBody.className = "task-group-content";
          dayEntries.forEach((entry) =>
            dayBody.appendChild(renderQuizItem(entry)),
          );
          const missingNote = missingDayNotes(dayEntries);
          if (missingNote) {
            const note = document.createElement("p");
            note.className = "day-missing-note";
            note.textContent = missingNote;
            dayBody.appendChild(note);
          }
          dayGroup.appendChild(dayBody);
          moduleBody.appendChild(dayGroup);
        });

      if (bucket.assessment.length) {
        const assessmentKey = groupKey(["module", moduleNum, "assessment"]);
        const assessmentGroup = document.createElement("div");
        assessmentGroup.className = "task-group assessment-group";
        const assessmentHeader = createGroupHeader(
          assessmentKey,
          "Final assessment",
          bucket.assessment.length,
          "task-group-header",
          forceExpand,
        );
        if (assessmentHeader.collapsed) {
          assessmentGroup.classList.add("collapsed");
        }
        assessmentGroup.appendChild(assessmentHeader.header);
        const assessmentBody = document.createElement("div");
        assessmentBody.className = "task-group-content";
        [...bucket.assessment].sort(compareQuizEntries).forEach((entry) => {
          assessmentBody.appendChild(renderQuizItem(entry));
        });
        assessmentGroup.appendChild(assessmentBody);
        moduleBody.appendChild(assessmentGroup);
      }

      if (bucket.other.length) {
        const otherKey = groupKey(["module", moduleNum, "other"]);
        const otherGroup = document.createElement("div");
        otherGroup.className = "task-group";
        const otherHeader = createGroupHeader(
          otherKey,
          "Other quizzes in source",
          bucket.other.length,
          "task-group-header",
          forceExpand,
        );
        if (otherHeader.collapsed) {
          otherGroup.classList.add("collapsed");
        }
        otherGroup.appendChild(otherHeader.header);
        const otherBody = document.createElement("div");
        otherBody.className = "task-group-content";
        [...bucket.other].sort(compareQuizEntries).forEach((entry) => {
          otherBody.appendChild(renderQuizItem(entry));
        });
        otherGroup.appendChild(otherBody);
        moduleBody.appendChild(otherGroup);
      }

      moduleGroup.appendChild(moduleBody);
      sidebarMenuList.appendChild(moduleGroup);
    });

  const activeLink = sidebarMenuList.querySelector(".quiz-link.active");
  if (activeLink) {
    activeLink.scrollIntoView({ block: "nearest" });
  }
}

function currentFilterEntries() {
  const query = txtSidebarSearch.value.toLowerCase().trim();
  const entries = pageEntries();
  if (!query) {
    return entries;
  }
  return entries.filter((entry) => {
    if (entry.quiz.title.toLowerCase().includes(query)) return true;
    if (entry.quiz.section.toLowerCase().includes(query)) return true;
    if (quizBreadcrumb(entry.quiz).toLowerCase().includes(query)) return true;
    if (displayQuizLabel(entry.quiz).toLowerCase().includes(query)) return true;
    return entry.quiz.questions.some(
      (q) =>
        (q.text || "").toLowerCase().includes(query) ||
        (q.code || "").toLowerCase().includes(query) ||
        (q.explanation || "").toLowerCase().includes(query) ||
        (Array.isArray(q.flow) ? q.flow.join(" ") : "")
          .toLowerCase()
          .includes(query),
    );
  });
}

function refreshSidebar() {
  ensureSidebarTreeDefaults();
  renderSidebarMenu(currentFilterEntries());
}

function scrollPageToTop() {
  window.scrollTo(0, 0);
  if (mainContent) {
    mainContent.scrollTop = 0;
  }
}

function updateQuizNav() {
  if (!quizNavBar) {
    return;
  }
  if (activeQuizIndex === null) {
    quizNavBar.hidden = true;
    return;
  }
  const ordered = orderedPageIndexes(pageEntries());
  const position = ordered.indexOf(activeQuizIndex);
  quizNavBar.hidden = false;
  btnPrevQuiz.disabled = position <= 0;
  btnNextQuiz.disabled = position < 0 || position >= ordered.length - 1;
}

const QUESTION_HEADING_NAMES =
  "Problem Statement|Input Format|Output Format|Constraints|Examples?(?: \\d+)?|For example|Note|Follow-up|Follow up|Sample Input|Sample Output|Sample";

function normalizeQuestionText(text) {
  let value = String(text || "")
    .replace(/\u00a0/g, " ")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+\n/g, "\n");
  value = value.replace(/\s*Answer:\s*\(?\s*penalty regime:[^)\n]*\)?/gi, "");
  value = value.replace(
    /^(Constraints|Examples|Example(?:\s+\d+)?|For example|Sample)\s*$/gim,
    "$1:",
  );
  value = value.replace(
    new RegExp("([^\\n])\\s*(" + QUESTION_HEADING_NAMES + ")\\s*:", "gi"),
    "$1\n$2:",
  );
  value = value.replace(
    new RegExp("(" + QUESTION_HEADING_NAMES + ")\\s*:\\s*", "gi"),
    "$1:\n",
  );
  value = value.replace(
    /([^\n])\s*(Input|Output|Explanation)\s*:/gi,
    "$1\n$2:",
  );
  value = value.replace(/([a-z0-9\)])\.([A-Z])/g, "$1. $2");
  value = value.replace(/:\s*(Fib\()/g, ":\n$1");
  value = value.replace(
    /(Fib\([^)]+\)\s*=\s*[^\n]+?)\s+(?=Fib\([^)]+\)\s*=)/g,
    "$1\n",
  );
  value = value.replace(/^([^\n.]{2,48}?[a-z])([A-Z][a-z]{2,})/, "$1 $2");
  value = splitGluedExampleIo(value);
  return value.replace(/\n{3,}/g, "\n\n").trim();
}

function splitGluedExampleIo(text) {
  return String(text || "")
    .replace(/([^\n])(?=Enter )/g, "$1\n")
    .replace(/([0-9\]\)])(?=[A-Z][a-z])/g, "$1\n")
    .replace(/([A-Za-z0-9)]):(?=[-0-9A-Za-z])/g, "$1: ")
    .replace(/:(?=(true|false)\b)/gi, ": ");
}

function headingType(label) {
  const key = String(label || "").toLowerCase();
  if (key === "for example" || key === "sample") return "samples";
  if (key.indexOf("example") === 0) return "example";
  if (key === "constraints") return "constraints";
  if (
    key === "input format" ||
    key === "output format" ||
    key === "sample input" ||
    key === "sample output"
  )
    return "format";
  if (key === "note" || key === "follow-up" || key === "follow up")
    return "note";
  return "statement";
}

function canonicalHeading(label) {
  const key = String(label || "").toLowerCase();
  if (key === "for example") return "Sample cases in the question";
  if (key.indexOf("example") === 0) return label.replace(/\s+/g, " ");
  if (key === "input format" || key === "sample input") return "Input";
  if (key === "output format" || key === "sample output") return "Output";
  if (key === "constraints") return "Constraints";
  if (key === "note") return "Note";
  if (key === "follow-up" || key === "follow up") return "Follow-up";
  if (key === "problem statement") return "Problem";
  return label;
}

function parseQuestionSections(text, hasSampleTests) {
  const lines = normalizeQuestionText(text).split("\n");
  const headingLine = new RegExp(
    "^(" + QUESTION_HEADING_NAMES + ")\\s*:\\s*(.*)$",
    "i",
  );
  const sections = [{ type: "statement", title: "Problem", lines: [] }];

  lines.forEach((line) => {
    const match = line.match(headingLine);
    if (match) {
      const type = headingType(match[1]);
      if (
        type === "statement" &&
        sections.length === 1 &&
        !sections[0].lines.some((item) => item.trim())
      ) {
        if (match[2]) {
          sections[0].lines.push(match[2]);
        }
        return;
      }
      sections.push({
        type: type,
        title: canonicalHeading(match[1]),
        lines: match[2] ? [match[2]] : [],
      });
      return;
    }
    sections[sections.length - 1].lines.push(line);
  });

  if (hasSampleTests) {
    sections.forEach((section) => {
      if (section.type !== "statement") {
        return;
      }
      const exampleStart = section.lines.findIndex((line) =>
        /^Input\s*:\s*.+=/.test(String(line || "").trim()),
      );
      if (exampleStart >= 0) {
        section.lines = section.lines.slice(0, exampleStart);
      }
    });
  }

  return sections.filter((section) => {
    if (section.type === "constraints") {
      return false;
    }
    if (
      hasSampleTests &&
      (section.type === "samples" || section.type === "example")
    ) {
      return false;
    }
    return (
      section.type === "statement" || section.lines.some((line) => line.trim())
    );
  });
}

function isPatternLine(line) {
  const trimmed = String(line || "").trim();
  return /^[\s*#.+-]+$/.test(trimmed) && /[*#]/.test(trimmed);
}

function isBulletLine(line) {
  return /^\s*([-*•]|\d+[.)])\s+/.test(line);
}

function isCodeLine(line) {
  const trimmed = String(line || "").trim();
  if (!trimmed) {
    return false;
  }
  if (isPatternLine(trimmed)) {
    return true;
  }
  if (/^(initialize |while |append |return |res\s*=)/i.test(trimmed)) {
    return true;
  }
  if (
    /^(Fib\(|N!)/.test(trimmed) ||
    /^[A-Za-z][\w]*\([^)]*\)\s*=/.test(trimmed)
  ) {
    return true;
  }
  if (/[{};]/.test(trimmed) && /[=()]/.test(trimmed)) {
    return true;
  }
  return (
    /^[A-Za-z0-9_.<>,\[\]\s]+\(.*\).*$/.test(trimmed) &&
    trimmed.length < 140 &&
    !/[.!?]$/.test(trimmed)
  );
}

function formatInline(text) {
  let html = escapeHtml(text);
  html = html.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  html = html.replace(
    /\b([A-Za-z_][\w]*(?:\[[^\]]+\])+)/g,
    '<code class="inline-code">$1</code>',
  );
  html = html.replace(
    /\b([A-Za-z_][\w]*&lt;[^&]+&gt;)/g,
    '<code class="inline-code">$1</code>',
  );
  return html;
}

function renderProseBlocks(lines) {
  const html = [];
  let prose = [];
  let code = [];
  let list = [];

  const flushProse = () => {
    if (!prose.length) {
      return;
    }
    html.push("<p>" + formatInline(prose.join(" ")) + "</p>");
    prose = [];
  };
  const flushCode = () => {
    if (!code.length) {
      return;
    }
    html.push(
      '<pre class="statement-pre">' + escapeHtml(code.join("\n")) + "</pre>",
    );
    code = [];
  };
  const flushList = () => {
    if (!list.length) {
      return;
    }
    html.push(
      "<ul>" +
        list.map((item) => "<li>" + formatInline(item) + "</li>").join("") +
        "</ul>",
    );
    list = [];
  };

  lines.forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed) {
      flushProse();
      flushCode();
      flushList();
      return;
    }
    if (isBulletLine(trimmed)) {
      flushProse();
      flushCode();
      list.push(trimmed.replace(/^\s*([-*•]|\d+[.)])\s+/, ""));
      return;
    }
    if (isCodeLine(line)) {
      flushProse();
      flushList();
      code.push(line.replace(/\s+$/, ""));
      return;
    }
    flushCode();
    flushList();
    if (prose.length && /[.?!:]$/.test(prose[prose.length - 1])) {
      flushProse();
    }
    prose.push(trimmed);
  });

  flushProse();
  flushCode();
  flushList();
  return html.join("");
}

function renderExampleSection(section) {
  const rows = [];
  section.lines.forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return;
    }
    const match = trimmed.match(/^(Input|Output|Explanation)\s*:\s*(.*)$/i);
    if (match) {
      rows.push({ label: match[1], value: match[2], extra: [] });
      return;
    }
    if (rows.length) {
      rows[rows.length - 1].extra.push(trimmed);
      return;
    }
    rows.push({ label: "", value: trimmed, extra: [] });
  });

  if (!rows.some((row) => row.label)) {
    return (
      '<pre class="statement-pre">' +
      escapeHtml(section.lines.join("\n").trim()) +
      "</pre>"
    );
  }

  return (
    '<div class="example-card">' +
    rows
      .map((row) => {
        const body = [row.value].concat(row.extra).filter(Boolean).join("\n");
        const label = row.label
          ? '<span class="example-label">' + escapeHtml(row.label) + "</span>"
          : "";
        return (
          '<div class="example-row">' +
          label +
          '<pre class="statement-pre">' +
          escapeHtml(body) +
          "</pre></div>"
        );
      })
      .join("") +
    "</div>"
  );
}

function renderConstraintSection(section) {
  const items = section.lines
    .map((line) => line.trim().replace(/^[-*•]\s+/, ""))
    .filter(Boolean);
  if (!items.length) {
    return "";
  }
  return (
    '<ul class="constraint-list">' +
    items.map((item) => "<li>" + formatInline(item) + "</li>").join("") +
    "</ul>"
  );
}

function renderSampleDump(section) {
  const body = section.lines.join("\n").trim();
  if (!body) {
    return "";
  }
  return '<pre class="statement-pre">' + escapeHtml(body) + "</pre>";
}

function renderFormatSection(section) {
  const lines = section.lines.map((line) => line.trim()).filter(Boolean);
  if (!lines.length) {
    return "";
  }
  if (lines.length === 1) {
    return "<p>" + formatInline(lines[0]) + "</p>";
  }
  return (
    "<ul>" +
    lines
      .map(
        (line) =>
          "<li>" + formatInline(line.replace(/^[-*•]\s+/, "")) + "</li>",
      )
      .join("") +
    "</ul>"
  );
}

function toExplanationPoints(explanation) {
  if (Array.isArray(explanation)) {
    return explanation.map((item) => String(item).trim()).filter(Boolean);
  }
  if (!explanation) {
    return [];
  }
  return String(explanation)
    .split(/(?<=[.!?])\s+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function compactMatchKey(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/[^a-z0-9]+/g, "");
}

function extractExampleNotes(text) {
  const lines = normalizeQuestionText(text).split("\n");
  const notes = [];
  let current = null;
  let field = "";

  const pushCurrent = () => {
    if (!current) {
      return;
    }
    current.input = current.input.trim();
    current.output = current.output.trim();
    current.explanation = current.explanation.trim();
    if (current.explanation) {
      notes.push(current);
    }
    current = null;
    field = "";
  };

  lines.forEach((line) => {
    const trimmed = line.trim();
    if (/^(Example(?:\s+\d+)?|Examples)\s*:/i.test(trimmed)) {
      pushCurrent();
      current = { input: "", output: "", explanation: "" };
      field = "";
      const rest = trimmed.replace(
        /^(Example(?:\s+\d+)?|Examples)\s*:\s*/i,
        "",
      );
      if (rest) {
        current.input = rest;
      }
      return;
    }
    if (
      /^(Constraints|For example|Note|Follow-up|Follow up|Approach)\s*:/i.test(
        trimmed,
      )
    ) {
      pushCurrent();
      return;
    }
    if (!current) {
      return;
    }
    const labeled = trimmed.match(/^(Input|Output|Explanation)\s*:\s*(.*)$/i);
    if (labeled) {
      field = labeled[1].toLowerCase();
      current[field] = labeled[2] || "";
      return;
    }
    if (field && trimmed) {
      current[field] += (current[field] ? "\n" : "") + trimmed;
    }
  });
  pushCurrent();
  return notes;
}

function extractMatchNumbers(value) {
  return String(value || "").match(/-?\d+(?:\.\d+)?/g) || [];
}

function numberOverlapScore(noteNumbers, testNumbers) {
  if (!noteNumbers.length || !testNumbers.length) {
    return 0;
  }
  const counts = {};
  testNumbers.forEach((num) => {
    counts[num] = (counts[num] || 0) + 1;
  });
  let hit = 0;
  noteNumbers.forEach((num) => {
    if (counts[num]) {
      hit += 1;
      counts[num] -= 1;
    }
  });
  return hit / noteNumbers.length;
}

function findExampleNote(notes, inputText, outputText, usedNotes) {
  const key = compactMatchKey(inputText);
  const available = notes.filter((note) => !usedNotes.has(note));
  if (key) {
    const exact = available.find((note) => {
      const noteKey = compactMatchKey(note.input);
      return noteKey && (key.includes(noteKey) || noteKey.includes(key));
    });
    if (exact) {
      return exact;
    }
  }

  const testNumbers = extractMatchNumbers(
    String(inputText || "") + " " + String(outputText || ""),
  );
  let best = null;
  let bestScore = 0;
  available.forEach((note) => {
    const score = numberOverlapScore(
      extractMatchNumbers(note.input + " " + note.output),
      testNumbers,
    );
    if (score > bestScore) {
      bestScore = score;
      best = note;
    }
  });
  return bestScore >= 0.6 ? best : null;
}

function enrichTestCasesHtml(html, questionText) {
  const notes = extractExampleNotes(questionText);
  if (!notes.length || !html) {
    return html;
  }
  const doc = new DOMParser().parseFromString(html, "text/html");
  const table = doc.querySelector("table");
  if (!table) {
    return html;
  }
  const headerRow =
    table.querySelector("thead tr") || table.querySelector("tr");
  const bodyRows = [...table.querySelectorAll("tbody tr")];
  if (!headerRow || !bodyRows.length) {
    return html;
  }

  const headers = [...headerRow.querySelectorAll("th, td")].map((cell) =>
    cell.textContent.trim().toLowerCase(),
  );
  const inputIdx = Math.max(
    0,
    headers.findIndex((header) => header === "input"),
  );
  const resultIdx = headers.findIndex(
    (header) => header === "result" || header === "output",
  );

  const usedNotes = new Set();
  const explanations = bodyRows.map((row) => {
    const cells = [...row.querySelectorAll("td")];
    const inputText = cells[inputIdx] ? cells[inputIdx].textContent : "";
    const outputText =
      resultIdx >= 0 && cells[resultIdx] ? cells[resultIdx].textContent : "";
    const note = findExampleNote(notes, inputText, outputText, usedNotes);
    if (note) {
      usedNotes.add(note);
      return note.explanation;
    }
    return "";
  });

  const unusedNotes = notes.filter((note) => !usedNotes.has(note));
  unusedNotes.forEach((note) => {
    const emptyIndex = explanations.findIndex((text) => !text);
    if (emptyIndex >= 0) {
      explanations[emptyIndex] = note.explanation;
      usedNotes.add(note);
    }
  });

  const matched = explanations.filter(Boolean).length;
  if (!matched) {
    const leftover = doc.createElement("div");
    leftover.className = "test-example-notes";
    notes.forEach((note) => {
      const item = doc.createElement("p");
      item.textContent = note.explanation;
      leftover.appendChild(item);
    });
    return html + leftover.outerHTML;
  }

  const columnCount = headerRow.querySelectorAll("th, td").length;
  bodyRows.forEach((row, index) => {
    if (!explanations[index]) {
      return;
    }
    const explainRow = doc.createElement("tr");
    explainRow.className = "test-explain-row";
    const cell = doc.createElement("td");
    cell.className = "test-explain";
    cell.colSpan = columnCount;
    cell.textContent = explanations[index];
    explainRow.appendChild(cell);
    row.parentNode.insertBefore(explainRow, row.nextSibling);
  });

  const leftoverNotes = notes.filter((note) => !usedNotes.has(note));
  let extra = "";
  if (leftoverNotes.length) {
    extra =
      '<div class="test-example-notes">' +
      leftoverNotes
        .map((note) => "<p>" + escapeHtml(note.explanation) + "</p>")
        .join("") +
      "</div>";
  }
  return (
    table.outerHTML +
    extra +
    (html.includes("overall-status-badge")
      ? html.slice(html.indexOf('<div class="overall-status-badge'))
      : "")
  );
}

function renderQuestionImages(images) {
  if (!Array.isArray(images) || !images.length) {
    return "";
  }
  return (
    '<div class="question-images">' +
    images
      .map((image) => {
        const src = escapeHtml(image.src || "");
        const alt = escapeHtml(image.alt || "Question diagram");
        if (!src) {
          return "";
        }
        return '<img src="' + src + '" alt="' + alt + '" loading="lazy" />';
      })
      .join("") +
    "</div>"
  );
}

function renderQuestionStatement(text, hasSampleTests) {
  const sections = parseQuestionSections(text, hasSampleTests);
  const html = sections
    .map((section) => {
      let body = "";
      if (section.type === "example") {
        body = renderExampleSection(section);
      } else if (section.type === "constraints") {
        body = renderConstraintSection(section);
      } else if (section.type === "samples") {
        body = renderSampleDump(section);
      } else if (section.type === "format") {
        body = renderFormatSection(section);
      } else {
        body = renderProseBlocks(section.lines);
      }
      if (!body) {
        return "";
      }
      if (section.type === "statement") {
        return (
          '<section class="statement-block statement-problem">' +
          body +
          "</section>"
        );
      }
      return (
        '<section class="statement-block"><h4>' +
        escapeHtml(section.title) +
        "</h4>" +
        body +
        "</section>"
      );
    })
    .join("");

  if (html.trim()) {
    return html;
  }
  return (
    '<section class="statement-block statement-problem"><p>' +
    formatInline(normalizeQuestionText(text) || text || "") +
    "</p></section>"
  );
}

const PLAYGROUND_STORAGE_KEY = "moodle_playground_code_v1";

function playgroundStore() {
  try {
    return JSON.parse(localStorage.getItem(PLAYGROUND_STORAGE_KEY) || "{}");
  } catch (error) {
    return {};
  }
}

function playgroundKey(quizIndex, questionIndex) {
  return String(quizIndex) + ":" + String(questionIndex);
}

function readPlaygroundCode(quizIndex, questionIndex, fallback) {
  const stored = playgroundStore()[playgroundKey(quizIndex, questionIndex)];
  return typeof stored === "string" ? stored : fallback;
}

function writePlaygroundCode(quizIndex, questionIndex, code) {
  const store = playgroundStore();
  store[playgroundKey(quizIndex, questionIndex)] = code;
  localStorage.setItem(PLAYGROUND_STORAGE_KEY, JSON.stringify(store));
}

function cellPlainText(cell) {
  const clone = cell.cloneNode(true);
  clone.querySelectorAll("br").forEach((br) => {
    br.replaceWith("\n");
  });
  return clone.textContent.replace(/\u00a0/g, " ");
}

function extractFirstTestCase(html) {
  if (!html) {
    return null;
  }
  const doc = new DOMParser().parseFromString(html, "text/html");
  const table = doc.querySelector("table");
  if (!table) {
    return null;
  }
  const headerRow =
    table.querySelector("thead tr") || table.querySelector("tr");
  const bodyRows = [...table.querySelectorAll("tbody tr")].filter(
    (row) => !row.classList.contains("test-explain-row"),
  );
  const row =
    bodyRows[0] ||
    [...table.querySelectorAll("tr")].find((item) => item !== headerRow);
  if (!headerRow || !row) {
    return null;
  }
  const headers = [...headerRow.querySelectorAll("th, td")].map((cell) =>
    cell.textContent.trim().toLowerCase(),
  );
  const cells = [...row.querySelectorAll("td")];
  const texts = cells.map((cell) => cellPlainText(cell).replace(/\s+$/g, ""));
  const nonempty = texts.filter((text) => text.trim());
  let input = "";
  let expected = "";
  if (cells.length === headers.length) {
    const inputIdx = headers.findIndex((header) => header === "input");
    const expectedIdx = headers.findIndex(
      (header) =>
        header === "expected" || header === "result" || header === "output",
    );
    const gotIdx = headers.findIndex((header) => header === "got");
    input = inputIdx >= 0 ? texts[inputIdx] : texts[0] || "";
    expected =
      expectedIdx >= 0
        ? texts[expectedIdx]
        : gotIdx >= 0
          ? texts[gotIdx]
          : texts[texts.length - 1] || "";
  } else if (
    nonempty.length >= 2 &&
    nonempty[nonempty.length - 1].trim() ===
      nonempty[nonempty.length - 2].trim()
  ) {
    input = nonempty[0];
    expected = nonempty[nonempty.length - 2];
  } else {
    const inputIdx = headers.findIndex((header) => header === "input");
    const expectedIdx = headers.findIndex(
      (header) =>
        header === "expected" || header === "result" || header === "output",
    );
    input =
      inputIdx >= 0 && texts[inputIdx] ? texts[inputIdx] : nonempty[0] || "";
    expected =
      expectedIdx >= 0 && texts[expectedIdx]
        ? texts[expectedIdx]
        : nonempty[nonempty.length - 1] || "";
  }
  input = input.replace(/^\s+/, "").replace(/\s+$/, "");
  expected = expected.replace(/^\s+/, "").replace(/\s+$/, "");
  if (!input && !expected) {
    return null;
  }
  return { input, expected };
}

function normalizeRunOutput(text) {
  return String(text || "")
    .replace(/\r\n/g, "\n")
    .replace(/\u00a0/g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .trim();
}

function outputsMatch(actual, expected) {
  const left = normalizeRunOutput(actual);
  const right = normalizeRunOutput(expected);
  if (left === right) {
    return true;
  }
  return left.replace(/\s+/g, " ") === right.replace(/\s+/g, " ");
}

function currentCodeFromContainer(container) {
  const editor = container.querySelector(".playground-editor");
  if (editor) {
    return editor.value;
  }
  const code = container.querySelector(".solution-pre code");
  return code ? code.textContent : "";
}

function playgroundResult(container) {
  return (
    container.querySelector(".playground-result") ||
    (container.parentElement &&
      container.parentElement.querySelector(".playground-result"))
  );
}

function isMobileCodeLayout() {
  return window.matchMedia("(max-width: 899px)").matches;
}

function prismJava(text) {
  if (window.Prism && Prism.languages && Prism.languages.java) {
    return Prism.highlight(String(text || ""), Prism.languages.java, "java");
  }
  return escapeHtml(text || "");
}

function highlightIoText(text) {
  return escapeHtml(text || "")
    .replace(
      /(&quot;[\s\S]*?&quot;|&#039;[\s\S]*?&#039;)/g,
      '<span class="token string">$1</span>',
    )
    .replace(/\b(true|false|null)\b/g, '<span class="token boolean">$1</span>')
    .replace(/\b\d+(?:\.\d+)?\b/g, '<span class="token number">$&</span>');
}

function highlightCompilerOutput(text) {
  return String(text || "")
    .split(/\r?\n/)
    .map((line) => {
      if (/error:|warning:/i.test(line)) {
        return (
          '<span class="compile-error-line">' + escapeHtml(line) + "</span>"
        );
      }
      if (/^\s*\^+\s*$/.test(line)) {
        return '<span class="compile-caret">' + escapeHtml(line) + "</span>";
      }
      if (/^\s+\S/.test(line) && !/^[A-Za-z]:\\/.test(line.trim())) {
        return prismJava(line);
      }
      return '<span class="compile-meta">' + escapeHtml(line) + "</span>";
    })
    .join("\n");
}

function resizePlaygroundEditor(editor) {
  if (!editor) {
    return;
  }
  const shell = editor.closest(".playground-shell");
  editor.style.height = "auto";
  const minHeight = isMobileCodeLayout()
    ? 220
    : shell
      ? shell.clientHeight
      : 420;
  editor.style.height = Math.max(editor.scrollHeight, minHeight) + "px";
}

function highlightPlaygroundEditor(container) {
  const editor = container.querySelector(".playground-editor");
  const highlight = container.querySelector(".playground-highlight");
  const shell = container.querySelector(".playground-shell");
  const code = highlight && highlight.querySelector("code");
  if (!editor || !code) {
    return;
  }
  const scrollTop = shell ? shell.scrollTop : 0;
  const scrollLeft = shell ? shell.scrollLeft : 0;
  code.textContent = editor.value + (editor.value.endsWith("\n") ? "" : "\n");
  if (window.Prism) {
    Prism.highlightElement(code);
  }
  resizePlaygroundEditor(editor);
  refreshPlaygroundChrome(container);
  if (shell) {
    shell.scrollTop = scrollTop;
    shell.scrollLeft = scrollLeft;
  }
}

function resizeOpenPlaygroundEditors() {
  document
    .querySelectorAll(".code-container.is-editing")
    .forEach((container) => {
      highlightPlaygroundEditor(container);
    });
}

function setPlaygroundMode(
  container,
  editing,
  quizIndex,
  questionIndex,
  solutionCode,
) {
  container.classList.toggle("is-editing", editing);
  const pre = container.querySelector(".solution-pre");
  const shell = container.querySelector(".playground-shell");
  const editor = container.querySelector(".playground-editor");
  const testBtn = container.querySelector(".btn-test-code");
  const runBtn = container.querySelector(".btn-run-code");
  const resetBtn = container.querySelector(".btn-reset-code");
  const doneBtn = container.querySelector(".btn-done-code");
  const result = playgroundResult(container);
  container.querySelector(".playground-input").hidden = !editing;
  if (editing) {
    getJavaEngine().catch(() => {});
    editor.value = readPlaygroundCode(quizIndex, questionIndex, solutionCode);
    pre.hidden = true;
    shell.hidden = false;
    testBtn.hidden = true;
    runBtn.hidden = false;
    resetBtn.hidden = false;
    doneBtn.hidden = false;
    if (result) {
      result.hidden = true;
    }
    highlightPlaygroundEditor(container);
    editor.focus();
    editor.setSelectionRange(0, 0);
    shell.scrollTop = 0;
    shell.scrollLeft = 0;
    return;
  }
  const nextCode = readPlaygroundCode(quizIndex, questionIndex, solutionCode);
  const code = pre.querySelector("code");
  code.textContent = nextCode;
  if (window.Prism) {
    Prism.highlightElement(code);
  }
  pre.hidden = false;
  shell.hidden = true;
  testBtn.hidden = false;
  runBtn.hidden = true;
  resetBtn.hidden = true;
  doneBtn.hidden = true;
  if (result) {
    result.hidden = true;
  }
}

function renderPlaygroundResult(result, payload) {
  result.hidden = false;
  result.className = "playground-result " + (payload.tone || "");
  result.innerHTML = payload.html;
  const container = result.closest(".code-container");
  if (container) {
    highlightPlaygroundEditor(container);
  }
}

let browserJavaRunnerPromise = null;

function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector('script[src="' + src + '"]');
    if (existing) {
      if (typeof window.cheerpjInit === "function") {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () => {
        reject(new Error("Could not load the in-browser Java runtime."));
      });
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => {
      script.remove();
      reject(new Error("Could not load the in-browser Java runtime."));
    };
    document.head.appendChild(script);
  });
}

function withTimeout(promise, ms, message) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(message)), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

const JAVA_TIME_LIMIT = 30000;
const JAVA_OUTPUT_LIMIT = 100000;
const JAVA_WARM_UP =
  "import java.util.*;class Main{public static void main(String[] a)" +
  "{System.out.println(new Scanner(System.in).nextInt());}}";
let javaEnginePromise = null;

function getJavaEngine() {
  if (!javaEnginePromise) {
    javaEnginePromise = (async () => {
      if (!window.JavaWasm) {
        await loadScriptOnce("playground/java/java-wasm.iife.js");
      }
      const engine = await window.JavaWasm.createRuntime();
      // The first compile is the slow one, so spend it while the user types.
      engine.queue = engine.run(JAVA_WARM_UP, { input: "1" });
      return engine;
    })();
    javaEnginePromise.catch(() => {
      javaEnginePromise = null;
    });
  }
  return javaEnginePromise;
}

// The compiler always names the file Main.java and has no System.exit, so
// adjust the source without moving any line.
function prepareJavaSource(code) {
  const mask = javaCodeMask(code);
  let depth = 0;
  let plain = "";
  let topLevel = "";
  for (let i = 0; i < code.length; i += 1) {
    const ch = mask[i] || code[i] === "\n" ? code[i] : " ";
    if (ch === "}") {
      depth -= 1;
    }
    plain += ch;
    topLevel += depth === 0 || ch === "\n" ? ch : " ";
    if (ch === "{") {
      depth += 1;
    }
  }
  const types = [
    ...topLevel.matchAll(/\b(?:class|interface|enum|record)\s+([\w$]+)/g),
  ];
  const main = types.find((type, i) =>
    /\bstatic\s[^;{}]*\bmain\s*\(/.test(
      plain.slice(type.index, types[i + 1] ? types[i + 1].index : undefined),
    ),
  );
  const edits = [
    ...[...topLevel.matchAll(/\bpublic\b|\bpackage\s[^;]*;/g)].map((match) => ({
      match,
      text: match[0].replace(/\S/g, " "),
    })),
    ...[...plain.matchAll(/\bSystem\s*\.\s*exit\b/g)].map((match) => ({
      match,
      text: "JavaExit.now",
    })),
  ].sort((a, b) => b.match.index - a.match.index);
  let source = code;
  edits.forEach(({ match, text }) => {
    source =
      source.slice(0, match.index) +
      text +
      source.slice(match.index + match[0].length);
  });
  if (source.includes("JavaExit.now")) {
    // shortcut: exit is an Error, so catch (Throwable) and finally still run; drop when the engine gains System.exit
    source +=
      '\nclass JavaExit{static void now(int c){throw new Error("JavaExit:"+c);}}';
  }
  return { source, mainClass: main ? main[1] : null };
}

async function runJavaEngine(engine, code, stdin) {
  const { source, mainClass } = prepareJavaSource(code);
  if (!mainClass) {
    return {
      ok: false,
      stage: "compile",
      stderr:
        "error: no main method found. Add public static void main(String[] args).",
    };
  }
  const run = engine.queue.then(() =>
    engine.run(source, { input: stdin, mainClass }),
  );
  engine.queue = run;
  const restart = () => {
    engine.destroy();
    javaEnginePromise = null;
    getJavaEngine().catch(() => {});
  };
  let raw;
  try {
    raw = await withTimeout(run, JAVA_TIME_LIMIT, "timeout");
  } catch (error) {
    restart();
    return {
      ok: false,
      timedOut: true,
      stderr:
        "The program ran too long and was stopped. Check for a loop that never ends.",
    };
  }
  if (raw.compileMs === undefined) {
    // The compiler itself failed and cannot be reused.
    restart();
  }
  let stdout = raw.stdout;
  if (stdout.length > JAVA_OUTPUT_LIMIT) {
    stdout = stdout.slice(0, JAVA_OUTPUT_LIMIT) + "\n(output cut here)";
  }
  const exit = /JavaExit:(-?\d+)\s*$/.exec(raw.stderr);
  return {
    ok: raw.ok || Boolean(exit && exit[1] === "0"),
    stage: raw.runMs === undefined ? "compile" : "run",
    stdout,
    stderr: raw.stderr
      .replace(/JavaExit:(-?\d+)\s*$/, (all, status) =>
        status === "0" ? "" : "Exited with code " + status,
      )
      .replace(/\n(?:\w*Error: .*\n)?\s+at [\s\S]*$/, "")
      .replace(/^Main\.java:(\d+): /gm, "Line $1: error: ")
      .replace("array element access out of bounds", "Array index out of bounds")
      .replace(
        "Maximum call stack size exceeded",
        "Stack overflow: the recursion never stops or goes too deep",
      ),
  };
}

async function getBrowserJavaRunner() {
  if (!browserJavaRunnerPromise) {
    browserJavaRunnerPromise = (async () => {
      await loadScriptOnce("https://cjrtnc.leaningtech.com/5.1/loader.js");
      if (typeof window.cheerpjInit !== "function") {
        throw new Error("The in-browser Java runtime did not start.");
      }
      await window.cheerpjInit({ version: 17, status: "none" });
      const lib = await window.cheerpjRunLibrary(
        "/app/playground/PlaygroundRunner.jar",
      );
      return lib.PlaygroundRunner;
    })().catch((error) => {
      browserJavaRunnerPromise = null;
      throw error;
    });
  }
  return browserJavaRunnerPromise;
}

async function runPlaygroundInBrowser(code, stdin, onStatus) {
  if (onStatus) {
    onStatus(
      "Loading Java in the browser. The first run can take a little while...",
    );
  }
  const runner = await withTimeout(
    getBrowserJavaRunner(),
    90000,
    "The in-browser Java runtime took too long to start.",
  );
  if (onStatus) {
    onStatus("Running the first sample test...");
  }
  const raw = await withTimeout(
    runner.compileAndRun(code, stdin || ""),
    20000,
    "The program ran too long and was stopped.",
  );
  return JSON.parse(String(raw || "{}"));
}

async function runPlaygroundPayload(code, stdin, onStatus) {
  let engine = null;
  try {
    engine = await getJavaEngine();
  } catch (error) {
    // Browsers without WebAssembly GC use the slower ways below.
  }
  if (engine) {
    return runJavaEngine(engine, code, stdin);
  }
  try {
    const response = await fetch("/api/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, stdin }),
    });
    const contentType = response.headers.get("Content-Type") || "";
    if (contentType.includes("application/json")) {
      const payload = await response.json();
      if (response.ok || payload.stderr || payload.stage) {
        return payload;
      }
    }
  } catch (error) {}
  return runPlaygroundInBrowser(code, stdin, onStatus);
}

async function runPlayground(container, quizIndex, questionIndex, question) {
  const runBtn = container.querySelector(".btn-run-code");
  const result = playgroundResult(container);
  const code = currentCodeFromContainer(container);
  writePlaygroundCode(quizIndex, questionIndex, code);
  const sample = extractFirstTestCase(question.testCasesHtml);
  const stdin = container.querySelector(".playground-stdin").value;
  // Some saved samples lost their line breaks, so spacing does not count as a change.
  const testCase =
    sample && stdin.replace(/\s/g, "") === sample.input.replace(/\s/g, "")
      ? { input: stdin, expected: sample.expected }
      : null;
  runBtn.disabled = true;
  runBtn.textContent = "Running...";
  renderPlaygroundResult(result, {
    tone: "is-running",
    html: "<p>Compiling and running...</p>",
  });
  try {
    const payload = await runPlaygroundPayload(
      code,
      stdin,
      (message) => {
        renderPlaygroundResult(result, {
          tone: "is-running",
          html: "<p>" + escapeHtml(message) + "</p>",
        });
      },
    );
    const compileFailed = payload.stage === "compile" && !payload.ok;
    const stdout = payload.stdout || "";
    const stderr = payload.stderr || "";
    if (compileFailed || payload.timedOut || (!payload.ok && stderr)) {
      renderPlaygroundResult(result, {
        tone: "is-fail",
        html:
          '<div class="playground-result-head"><strong>Could not finish the run</strong></div>' +
          '<pre class="playground-output compile-output">' +
          highlightCompilerOutput(
            [stdout.trimEnd(), stderr].filter(Boolean).join("\n") ||
              "Unknown error",
          ) +
          "</pre>",
      });
      return;
    }
    if (!testCase) {
      renderPlaygroundResult(result, {
        tone: "is-info",
        html:
          '<div class="playground-result-head"><strong>Program output</strong></div>' +
          '<pre class="playground-output">' +
          highlightIoText(stdout || "(no output)") +
          "</pre>" +
          (stderr
            ? '<pre class="playground-output compile-output">' +
              highlightCompilerOutput(stderr) +
              "</pre>"
            : ""),
      });
      return;
    }
    const passed = outputsMatch(stdout, testCase.expected);
    renderPlaygroundResult(result, {
      tone: passed ? "is-pass" : "is-fail",
      html:
        '<div class="playground-result-head"><strong>' +
        (passed ? "Passed sample test" : "Wrong answer") +
        "</strong></div>" +
        '<div class="playground-compare">' +
        '<div class="playground-io playground-io-actual"><span>Output</span><pre class="playground-output">' +
        highlightIoText(normalizeRunOutput(stdout) || "(no output)") +
        "</pre></div>" +
        '<div class="playground-io playground-io-expected"><span>Expected</span><pre class="playground-output">' +
        highlightIoText(testCase.expected || "(empty)") +
        "</pre></div></div>" +
        '<div class="playground-io playground-io-input"><span>Input</span><pre class="playground-output">' +
        highlightIoText(testCase.input || "(empty)") +
        "</pre></div>" +
        (stderr
          ? '<pre class="playground-output compile-output">' +
            highlightCompilerOutput(stderr) +
            "</pre>"
          : ""),
    });
  } catch (error) {
    renderPlaygroundResult(result, {
      tone: "is-fail",
      html:
        "<strong>Could not run this program</strong><p>" +
        escapeHtml(
          error && error.message
            ? error.message
            : "The in-browser Java runtime could not compile or run this code.",
        ) +
        "</p>",
    });
  } finally {
    runBtn.disabled = false;
    runBtn.textContent = "Run";
  }
}

const EDITOR_PAIRS = {
  "(": ")",
  "[": "]",
  "{": "}",
  '"': '"',
  "'": "'",
};
const EDITOR_CLOSERS = new Set([")", "]", "}", '"', "'"]);
const EDITOR_INDENT = "    ";
const EDITOR_OPENERS = "{[(";
const EDITOR_BRACKETS = "{}[]()";

function currentLineIndent(value, pos) {
  const lineStart = value.lastIndexOf("\n", pos - 1) + 1;
  let index = lineStart;
  while (
    index < value.length &&
    (value[index] === " " || value[index] === "\t")
  ) {
    index += 1;
  }
  return value.slice(lineStart, index);
}

function commitPlaygroundEditor(editor) {
  editor.dispatchEvent(new Event("input", { bubbles: true }));
}

function editorContainer(editor) {
  return editor.closest(".code-container");
}

function isModKey(event) {
  return event.ctrlKey || event.metaKey;
}

function replaceEditorRange(
  editor,
  start,
  end,
  text,
  selectionStart,
  selectionEnd,
) {
  editor.focus();
  editor.setSelectionRange(start, end);
  let inserted = false;
  try {
    inserted = document.execCommand("insertText", false, text);
  } catch (error) {
    inserted = false;
  }
  if (!inserted) {
    editor.setRangeText(text, start, end, "end");
  }
  const from =
    selectionStart == null ? start + String(text).length : selectionStart;
  const to = selectionEnd == null ? from : selectionEnd;
  editor.setSelectionRange(from, to);
  commitPlaygroundEditor(editor);
}

function lineStartIndex(value, line) {
  let index = 0;
  for (let i = 0; i < line; i += 1) {
    const next = value.indexOf("\n", index);
    if (next < 0) {
      return value.length;
    }
    index = next + 1;
  }
  return index;
}

function selectedLineBounds(value, start, end) {
  const lineStart = value.lastIndexOf("\n", start - 1) + 1;
  let rangeEnd = end;
  if (end > start && value[end - 1] === "\n") {
    rangeEnd = end - 1;
  }
  let lineEnd = value.indexOf("\n", rangeEnd);
  if (lineEnd < 0) {
    lineEnd = value.length;
  }
  return { lineStart, lineEnd };
}

function javaCodeMask(value) {
  const mask = new Array(value.length).fill(true);
  let index = 0;
  while (index < value.length) {
    const ch = value[index];
    const next = value[index + 1];
    if (ch === "/" && next === "/") {
      while (index < value.length && value[index] !== "\n") {
        mask[index] = false;
        index += 1;
      }
      continue;
    }
    if (ch === "/" && next === "*") {
      mask[index] = false;
      if (index + 1 < value.length) {
        mask[index + 1] = false;
      }
      index += 2;
      while (
        index < value.length &&
        !(value[index] === "*" && value[index + 1] === "/")
      ) {
        mask[index] = false;
        index += 1;
      }
      if (index < value.length) {
        mask[index] = false;
        if (index + 1 < value.length) {
          mask[index + 1] = false;
        }
        index += 2;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      const quote = ch;
      mask[index] = false;
      index += 1;
      while (index < value.length) {
        mask[index] = false;
        if (value[index] === "\\") {
          index += 1;
          if (index < value.length) {
            mask[index] = false;
          }
          index += 1;
          continue;
        }
        if (value[index] === quote) {
          index += 1;
          break;
        }
        index += 1;
      }
      continue;
    }
    index += 1;
  }
  return mask;
}

function matchingBracketIndex(value, index) {
  const mask = javaCodeMask(value);
  if (!mask[index]) {
    return -1;
  }
  const openToClose = { "(": ")", "[": "]", "{": "}" };
  const closeToOpen = { ")": "(", "]": "[", "}": "{" };
  const ch = value[index];
  if (openToClose[ch]) {
    let depth = 0;
    for (let i = index; i < value.length; i += 1) {
      if (!mask[i]) {
        continue;
      }
      if (value[i] === ch) {
        depth += 1;
      } else if (value[i] === openToClose[ch]) {
        depth -= 1;
        if (depth === 0) {
          return i;
        }
      }
    }
  }
  if (closeToOpen[ch]) {
    let depth = 0;
    for (let i = index; i >= 0; i -= 1) {
      if (!mask[i]) {
        continue;
      }
      if (value[i] === ch) {
        depth += 1;
      } else if (value[i] === closeToOpen[ch]) {
        depth -= 1;
        if (depth === 0) {
          return i;
        }
      }
    }
  }
  return -1;
}

function bracketIndexNearCaret(value, caret) {
  if (caret > 0 && EDITOR_BRACKETS.includes(value[caret - 1])) {
    return caret - 1;
  }
  if (caret < value.length && EDITOR_BRACKETS.includes(value[caret])) {
    return caret;
  }
  return -1;
}

function wrapCodeOffsets(root, ranges) {
  if (!root || !ranges.length) {
    return;
  }
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    nodes.push(walker.currentNode);
  }
  let offset = 0;
  nodes.forEach((node) => {
    const text = node.nodeValue;
    const nodeStart = offset;
    const nodeEnd = offset + text.length;
    offset = nodeEnd;
    const hits = ranges.filter(
      (range) => range.start < nodeEnd && range.end > nodeStart,
    );
    if (!hits.length) {
      return;
    }
    const cuts = new Set([0, text.length]);
    hits.forEach((range) => {
      cuts.add(Math.max(0, range.start - nodeStart));
      cuts.add(Math.min(text.length, range.end - nodeStart));
    });
    const ordered = [...cuts].sort((a, b) => a - b);
    const frag = document.createDocumentFragment();
    for (let i = 0; i < ordered.length - 1; i += 1) {
      const a = ordered[i];
      const b = ordered[i + 1];
      if (a === b) {
        continue;
      }
      const absStart = nodeStart + a;
      const absEnd = nodeStart + b;
      const mark = hits.find(
        (range) => absStart >= range.start && absEnd <= range.end,
      );
      const slice = text.slice(a, b);
      if (mark) {
        const span = document.createElement("span");
        span.className = mark.className;
        span.textContent = slice;
        frag.appendChild(span);
      } else {
        frag.appendChild(document.createTextNode(slice));
      }
    }
    node.parentNode.replaceChild(frag, node);
  });
}

function syncPlaygroundMirror(editor) {
  const stage = editor.closest(".playground-stage");
  const mirror = stage && stage.querySelector(".playground-mirror");
  if (!mirror) {
    return null;
  }
  const style = getComputedStyle(editor);
  mirror.style.boxSizing = "border-box";
  mirror.style.width = editor.clientWidth + "px";
  mirror.style.fontFamily = style.fontFamily;
  mirror.style.fontSize = style.fontSize;
  mirror.style.fontWeight = style.fontWeight;
  mirror.style.lineHeight = style.lineHeight;
  mirror.style.letterSpacing = style.letterSpacing;
  mirror.style.padding = style.padding;
  mirror.style.border = style.border;
  mirror.style.whiteSpace = style.whiteSpace;
  mirror.style.overflowWrap = style.overflowWrap;
  mirror.style.wordBreak = style.wordBreak;
  mirror.style.tabSize = style.tabSize;
  return mirror;
}

function measurePlaygroundOffset(editor, index) {
  const mirror = syncPlaygroundMirror(editor);
  const lineHeight = parseFloat(getComputedStyle(editor).lineHeight) || 22;
  if (!mirror) {
    return { top: 0, left: 0, height: lineHeight };
  }
  mirror.textContent = "";
  mirror.appendChild(document.createTextNode(editor.value.slice(0, index)));
  const marker = document.createElement("span");
  marker.textContent = "\u200b";
  mirror.appendChild(marker);
  return {
    top: marker.offsetTop,
    left: marker.offsetLeft,
    height: marker.offsetHeight || lineHeight,
  };
}

function selectPlaygroundLine(editor, line) {
  const value = editor.value;
  const start = lineStartIndex(value, line);
  let end = value.indexOf("\n", start);
  if (end < 0) {
    end = value.length;
  }
  editor.setSelectionRange(start, end);
}

function playgroundFindMatches(value, query) {
  if (!query) {
    return [];
  }
  const matches = [];
  const hay = value.toLowerCase();
  const needle = query.toLowerCase();
  let from = 0;
  while (from <= hay.length) {
    const index = hay.indexOf(needle, from);
    if (index < 0) {
      break;
    }
    matches.push(index);
    from = index + Math.max(needle.length, 1);
  }
  return matches;
}

function closePlaygroundFind(container) {
  const find = container.querySelector(".playground-find");
  if (find) {
    find.hidden = true;
  }
  container._playgroundFindOpen = false;
}

function updatePlaygroundFindCount(container, matches, active) {
  const count = container.querySelector(".playground-find-count");
  if (!count) {
    return;
  }
  if (!matches.length) {
    count.textContent = "0/0";
    return;
  }
  count.textContent = active + 1 + "/" + matches.length;
}

function jumpPlaygroundFind(container, direction, reset) {
  const editor = container.querySelector(".playground-editor");
  const input = container.querySelector(".playground-find-input");
  const find = container.querySelector(".playground-find");
  if (!editor || !input || !find) {
    return;
  }
  if (find.dataset.mode === "goto") {
    const line = parseInt(input.value, 10);
    if (!line || line < 1) {
      return;
    }
    const start = lineStartIndex(editor.value, line - 1);
    editor.focus();
    editor.setSelectionRange(start, start);
    highlightPlaygroundEditor(container);
    return;
  }
  const query = input.value;
  container._playgroundFindQuery = query;
  const matches = playgroundFindMatches(editor.value, query);
  if (!matches.length) {
    updatePlaygroundFindCount(container, matches, 0);
    highlightPlaygroundEditor(container);
    return;
  }
  let active = container._playgroundFindIndex || 0;
  if (reset) {
    const caret = editor.selectionStart;
    active = matches.findIndex((index) => index >= caret);
    if (active < 0) {
      active = 0;
    }
  } else {
    active = (active + direction + matches.length) % matches.length;
  }
  container._playgroundFindIndex = active;
  const start = matches[active];
  editor.focus();
  editor.setSelectionRange(start, start + query.length);
  updatePlaygroundFindCount(container, matches, active);
  highlightPlaygroundEditor(container);
}

function openPlaygroundFind(container, mode) {
  ensurePlaygroundChrome(container);
  const editor = container.querySelector(".playground-editor");
  const find = container.querySelector(".playground-find");
  const input = container.querySelector(".playground-find-input");
  if (!editor || !find || !input) {
    return;
  }
  find.hidden = false;
  find.dataset.mode = mode;
  container._playgroundFindOpen = true;
  input.placeholder = mode === "goto" ? "Go to line" : "Find";
  const selected = editor.value.slice(
    editor.selectionStart,
    editor.selectionEnd,
  );
  if (mode === "goto") {
    input.value = "";
  } else if (selected && !selected.includes("\n")) {
    input.value = selected;
  } else {
    input.value = container._playgroundFindQuery || "";
  }
  input.focus();
  input.select();
  if (mode !== "goto") {
    jumpPlaygroundFind(container, 1, true);
  }
}

function ensurePlaygroundChrome(container) {
  const shell = container.querySelector(".playground-shell");
  if (!shell || shell.dataset.chrome === "1") {
    return;
  }
  const highlight = shell.querySelector(".playground-highlight");
  const editor = shell.querySelector(".playground-editor");
  const gutter = document.createElement("div");
  gutter.className = "playground-gutter";
  gutter.setAttribute("aria-hidden", "true");
  const stage = document.createElement("div");
  stage.className = "playground-stage";
  const current = document.createElement("div");
  current.className = "playground-current-line";
  current.setAttribute("aria-hidden", "true");
  const mirror = document.createElement("div");
  mirror.className = "playground-mirror";
  mirror.setAttribute("aria-hidden", "true");
  const find = document.createElement("div");
  find.className = "playground-find";
  find.hidden = true;
  find.innerHTML =
    '<input class="playground-find-input" type="text" spellcheck="false" />' +
    '<span class="playground-find-count"></span>' +
    '<button type="button" class="playground-find-btn" data-find="prev" aria-label="Previous match"><span class="icon icon-previous"></span></button>' +
    '<button type="button" class="playground-find-btn" data-find="next" aria-label="Next match"><span class="icon icon-next"></span></button>' +
    '<button type="button" class="playground-find-btn" data-find="close" aria-label="Close find"><span class="icon icon-close"></span></button>';
  stage.appendChild(current);
  stage.appendChild(highlight);
  stage.appendChild(editor);
  stage.appendChild(mirror);
  shell.textContent = "";
  shell.appendChild(gutter);
  shell.appendChild(stage);
  shell.appendChild(find);
  shell.dataset.chrome = "1";
  find.addEventListener("click", (event) => {
    const action = event.target.getAttribute("data-find");
    if (!action) {
      return;
    }
    if (action === "close") {
      closePlaygroundFind(container);
      editor.focus();
      return;
    }
    jumpPlaygroundFind(container, action === "prev" ? -1 : 1);
  });
  find
    .querySelector(".playground-find-input")
    .addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        jumpPlaygroundFind(container, event.shiftKey ? -1 : 1);
      } else if (event.key === "Escape") {
        event.preventDefault();
        closePlaygroundFind(container);
        editor.focus();
      }
    });
  find.querySelector(".playground-find-input").addEventListener("input", () => {
    jumpPlaygroundFind(container, 1, true);
  });
  gutter.addEventListener("mousedown", (event) => {
    const line = event.target.closest("[data-line]");
    if (!line) {
      return;
    }
    event.preventDefault();
    selectPlaygroundLine(editor, Number(line.getAttribute("data-line")));
    editor.focus();
    refreshPlaygroundChrome(container);
  });
}

function refreshPlaygroundChrome(container) {
  if (!container) {
    return;
  }
  ensurePlaygroundChrome(container);
  const editor = container.querySelector(".playground-editor");
  const gutter = container.querySelector(".playground-gutter");
  const current = container.querySelector(".playground-current-line");
  const highlight = container.querySelector(".playground-highlight code");
  if (!editor || !gutter || !current) {
    return;
  }
  const value = editor.value;
  const lines = value.split("\n");
  const caretLine =
    value.slice(0, editor.selectionStart).split("\n").length - 1;
  const lineHeight = parseFloat(getComputedStyle(editor).lineHeight) || 22;
  gutter.textContent = "";
  for (let i = 0; i < lines.length; i += 1) {
    const top = measurePlaygroundOffset(editor, lineStartIndex(value, i)).top;
    const bottom =
      i + 1 < lines.length
        ? measurePlaygroundOffset(editor, lineStartIndex(value, i + 1)).top
        : measurePlaygroundOffset(editor, value.length).top + lineHeight;
    const row = document.createElement("div");
    row.className =
      "playground-gutter-line" + (i === caretLine ? " is-active" : "");
    row.dataset.line = String(i);
    row.textContent = String(i + 1);
    row.style.height = Math.max(bottom - top, lineHeight) + "px";
    gutter.appendChild(row);
  }
  const currentTop = measurePlaygroundOffset(
    editor,
    lineStartIndex(value, caretLine),
  ).top;
  const currentBottom =
    caretLine + 1 < lines.length
      ? measurePlaygroundOffset(editor, lineStartIndex(value, caretLine + 1))
          .top
      : currentTop + lineHeight;
  current.style.top = currentTop + "px";
  current.style.height =
    Math.max(currentBottom - currentTop, lineHeight) + "px";

  if (!highlight) {
    return;
  }
  const ranges = [];
  const query = container._playgroundFindOpen
    ? container._playgroundFindQuery || ""
    : "";
  playgroundFindMatches(value, query).forEach((start) => {
    ranges.push({
      start,
      end: start + query.length,
      className: "playground-find-hit",
    });
  });
  const near = bracketIndexNearCaret(value, editor.selectionStart);
  const match = near >= 0 ? matchingBracketIndex(value, near) : -1;
  if (near >= 0 && match >= 0) {
    ranges.push({
      start: near,
      end: near + 1,
      className: "playground-bracket",
    });
    ranges.push({
      start: match,
      end: match + 1,
      className: "playground-bracket",
    });
  }
  wrapCodeOffsets(highlight, ranges);
}

function indentSelectedLines(editor, outdent) {
  const value = editor.value;
  const start = editor.selectionStart;
  const end = editor.selectionEnd;
  const bounds = selectedLineBounds(value, start, end);
  const block = value.slice(bounds.lineStart, bounds.lineEnd);
  const lines = block.split("\n");
  const next = lines
    .map((line) => {
      if (outdent) {
        if (line.startsWith(EDITOR_INDENT)) {
          return line.slice(EDITOR_INDENT.length);
        }
        if (line.startsWith("\t")) {
          return line.slice(1);
        }
        return line.replace(/^ {1,4}/, "");
      }
      return EDITOR_INDENT + line;
    })
    .join("\n");
  const firstDelta = next.split("\n")[0].length - lines[0].length;
  replaceEditorRange(
    editor,
    bounds.lineStart,
    bounds.lineEnd,
    next,
    Math.max(bounds.lineStart, start + firstDelta),
    Math.max(bounds.lineStart, end + (next.length - block.length)),
  );
}

function togglePlaygroundComment(editor) {
  const value = editor.value;
  const start = editor.selectionStart;
  const end = editor.selectionEnd;
  const bounds = selectedLineBounds(value, start, end);
  const lines = value.slice(bounds.lineStart, bounds.lineEnd).split("\n");
  const uncomment = lines
    .filter((line) => line.trim())
    .every((line) => /^\s*\/\//.test(line));
  const next = lines
    .map((line) => {
      if (!line.trim()) {
        return line;
      }
      if (uncomment) {
        return line.replace(/^(\s*)\/\/ ?/, "$1");
      }
      const indent = line.match(/^\s*/)[0];
      return indent + "// " + line.slice(indent.length);
    })
    .join("\n");
  replaceEditorRange(
    editor,
    bounds.lineStart,
    bounds.lineEnd,
    next,
    bounds.lineStart,
    bounds.lineStart + next.length,
  );
}

function duplicatePlaygroundLines(editor) {
  const value = editor.value;
  const bounds = selectedLineBounds(
    value,
    editor.selectionStart,
    editor.selectionEnd,
  );
  const block = value.slice(bounds.lineStart, bounds.lineEnd);
  const insertion = "\n" + block;
  replaceEditorRange(
    editor,
    bounds.lineEnd,
    bounds.lineEnd,
    insertion,
    bounds.lineEnd + 1,
    bounds.lineEnd + 1 + block.length,
  );
}

function deletePlaygroundLines(editor) {
  const value = editor.value;
  const bounds = selectedLineBounds(
    value,
    editor.selectionStart,
    editor.selectionEnd,
  );
  let from = bounds.lineStart;
  let to = bounds.lineEnd;
  if (to < value.length && value[to] === "\n") {
    to += 1;
  } else if (from > 0) {
    from -= 1;
  }
  replaceEditorRange(editor, from, to, "", from, from);
}

function movePlaygroundLines(editor, direction) {
  const value = editor.value;
  const start = editor.selectionStart;
  const end = editor.selectionEnd;
  const bounds = selectedLineBounds(value, start, end);
  if (direction < 0) {
    if (bounds.lineStart === 0) {
      return;
    }
    const prevStart = value.lastIndexOf("\n", bounds.lineStart - 2) + 1;
    const prev = value.slice(prevStart, bounds.lineStart - 1);
    const block = value.slice(bounds.lineStart, bounds.lineEnd);
    const swapped = block + "\n" + prev;
    replaceEditorRange(
      editor,
      prevStart,
      bounds.lineEnd,
      swapped,
      start - (bounds.lineStart - prevStart),
      end - (bounds.lineStart - prevStart),
    );
    return;
  }
  if (bounds.lineEnd >= value.length) {
    return;
  }
  const nextEndRaw = value.indexOf("\n", bounds.lineEnd + 1);
  const nextEnd = nextEndRaw < 0 ? value.length : nextEndRaw;
  const block = value.slice(bounds.lineStart, bounds.lineEnd);
  const following = value.slice(bounds.lineEnd + 1, nextEnd);
  const swapped = following + "\n" + block;
  replaceEditorRange(
    editor,
    bounds.lineStart,
    nextEnd,
    swapped,
    start + following.length + 1,
    end + following.length + 1,
  );
}

function handleSmartHome(editor, event) {
  const value = editor.value;
  const caret = editor.selectionStart;
  const lineStart = value.lastIndexOf("\n", caret - 1) + 1;
  let first = lineStart;
  while (
    first < value.length &&
    (value[first] === " " || value[first] === "\t")
  ) {
    first += 1;
  }
  const target = caret === first ? lineStart : first;
  event.preventDefault();
  if (event.shiftKey) {
    const anchor =
      editor.selectionStart === caret
        ? editor.selectionEnd
        : editor.selectionStart;
    editor.setSelectionRange(
      Math.min(anchor, target),
      Math.max(anchor, target),
      target < anchor ? "backward" : "forward",
    );
  } else {
    editor.setSelectionRange(target, target);
  }
  const container = editorContainer(editor);
  if (container) {
    refreshPlaygroundChrome(container);
  }
}

function handlePlaygroundEditorKeydown(event, editor) {
  if (event.isComposing) {
    return;
  }

  const container = editorContainer(editor);
  const start = editor.selectionStart;
  const end = editor.selectionEnd;
  const value = editor.value;
  const selected = value.slice(start, end);
  const mod = isModKey(event);

  if (mod && !event.altKey && event.key.toLowerCase() === "f") {
    event.preventDefault();
    if (container) {
      openPlaygroundFind(container, "find");
    }
    return;
  }
  if (mod && !event.altKey && event.key.toLowerCase() === "g") {
    event.preventDefault();
    if (container) {
      openPlaygroundFind(container, "goto");
    }
    return;
  }
  if (mod && !event.altKey && event.key === "/") {
    event.preventDefault();
    togglePlaygroundComment(editor);
    return;
  }
  if (
    mod &&
    !event.shiftKey &&
    !event.altKey &&
    event.key.toLowerCase() === "d"
  ) {
    event.preventDefault();
    duplicatePlaygroundLines(editor);
    return;
  }
  if (
    mod &&
    event.shiftKey &&
    !event.altKey &&
    event.key.toLowerCase() === "k"
  ) {
    event.preventDefault();
    deletePlaygroundLines(editor);
    return;
  }
  if (mod && event.shiftKey && event.key === "\\") {
    event.preventDefault();
    const near = bracketIndexNearCaret(value, start);
    const match = near >= 0 ? matchingBracketIndex(value, near) : -1;
    if (match >= 0) {
      const caret = match < near ? match : match + 1;
      editor.setSelectionRange(caret, caret);
      if (container) {
        refreshPlaygroundChrome(container);
      }
    }
    return;
  }
  if (
    event.altKey &&
    !mod &&
    (event.key === "ArrowUp" || event.key === "ArrowDown")
  ) {
    event.preventDefault();
    movePlaygroundLines(editor, event.key === "ArrowUp" ? -1 : 1);
    return;
  }
  if (event.key === "Home" && !mod && !event.altKey) {
    handleSmartHome(editor, event);
    return;
  }
  if (event.key === "Escape" && container && container._playgroundFindOpen) {
    event.preventDefault();
    closePlaygroundFind(container);
    return;
  }

  if (event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }

  if (event.key === "Tab") {
    event.preventDefault();
    if (start !== end || event.shiftKey) {
      indentSelectedLines(editor, event.shiftKey);
      return;
    }
    replaceEditorRange(
      editor,
      start,
      end,
      EDITOR_INDENT,
      start + EDITOR_INDENT.length,
    );
    return;
  }

  if (event.key === "Enter") {
    event.preventDefault();
    const before = value.slice(0, start);
    const after = value.slice(end);
    const indent = currentLineIndent(value, start);
    const trimmedBefore = before.replace(/[ \t]+$/, "");
    const open = trimmedBefore.slice(-1);
    const closer = EDITOR_PAIRS[open];
    const expandsBlock =
      (open === "{" || open === "(" || open === "[") &&
      closer &&
      after.startsWith(closer);
    if (expandsBlock) {
      const insertion = "\n" + indent + EDITOR_INDENT + "\n" + indent;
      replaceEditorRange(
        editor,
        start,
        end,
        insertion,
        before.length + 1 + indent.length + EDITOR_INDENT.length,
      );
    } else {
      const nextIndent =
        open === "{" || open === "(" || open === "["
          ? indent + EDITOR_INDENT
          : indent;
      const insertion = "\n" + nextIndent;
      replaceEditorRange(
        editor,
        start,
        end,
        insertion,
        before.length + insertion.length,
      );
    }
    return;
  }

  if (event.key === "Backspace" && start === end && start > 0) {
    const prev = value[start - 1];
    const next = value[start];
    if (EDITOR_PAIRS[prev] === next) {
      event.preventDefault();
      replaceEditorRange(editor, start - 1, start + 1, "", start - 1);
    }
    return;
  }

  const pairCloser = EDITOR_PAIRS[event.key];
  if (pairCloser) {
    event.preventDefault();
    if (selected) {
      replaceEditorRange(
        editor,
        start,
        end,
        event.key + selected + pairCloser,
        start + 1,
        start + 1 + selected.length,
      );
    } else if (
      (event.key === '"' || event.key === "'") &&
      value[start] === event.key
    ) {
      editor.setSelectionRange(start + 1, start + 1);
    } else {
      replaceEditorRange(editor, start, end, event.key + pairCloser, start + 1);
    }
    return;
  }

  if (
    EDITOR_CLOSERS.has(event.key) &&
    start === end &&
    value[start] === event.key
  ) {
    event.preventDefault();
    editor.setSelectionRange(start + 1, start + 1);
    if (container) {
      refreshPlaygroundChrome(container);
    }
    return;
  }

  if (
    (event.key === "}" || event.key === "]" || event.key === ")") &&
    start === end
  ) {
    const lineStart = value.lastIndexOf("\n", start - 1) + 1;
    const beforeCaret = value.slice(lineStart, start);
    if (/^[ \t]*$/.test(beforeCaret)) {
      const openIndex = matchingBracketIndex(
        value.slice(0, start) + event.key,
        start,
      );
      if (openIndex >= 0) {
        event.preventDefault();
        const targetIndent = currentLineIndent(value, openIndex);
        replaceEditorRange(
          editor,
          lineStart,
          start,
          targetIndent + event.key,
          lineStart + targetIndent.length + 1,
        );
      }
    }
  }
}

function bindPlayground(container, quizIndex, questionIndex, question) {
  const solutionCode = question.code || "";
  ensurePlaygroundChrome(container);
  const editor = container.querySelector(".playground-editor");
  const testBtn = container.querySelector(".btn-test-code");
  const runBtn = container.querySelector(".btn-run-code");
  const resetBtn = container.querySelector(".btn-reset-code");
  const doneBtn = container.querySelector(".btn-done-code");

  testBtn.addEventListener("click", () => {
    setPlaygroundMode(container, true, quizIndex, questionIndex, solutionCode);
  });
  doneBtn.addEventListener("click", () => {
    writePlaygroundCode(quizIndex, questionIndex, editor.value);
    setPlaygroundMode(container, false, quizIndex, questionIndex, solutionCode);
  });
  resetBtn.addEventListener("click", () => {
    editor.value = solutionCode;
    writePlaygroundCode(quizIndex, questionIndex, solutionCode);
    highlightPlaygroundEditor(container);
    editor.focus();
  });
  runBtn.addEventListener("click", () => {
    runPlayground(container, quizIndex, questionIndex, question);
  });
  editor.addEventListener("input", () => {
    writePlaygroundCode(quizIndex, questionIndex, editor.value);
    highlightPlaygroundEditor(container);
  });
  editor.addEventListener("keydown", (event) => {
    handlePlaygroundEditorKeydown(event, editor);
  });
  editor.addEventListener("keyup", () => {
    refreshPlaygroundChrome(container);
  });
  editor.addEventListener("click", () => {
    refreshPlaygroundChrome(container);
  });
  editor.addEventListener("select", () => {
    refreshPlaygroundChrome(container);
  });
}

// Emoji stay when the program has to print them; elsewhere they are decoration.
function withoutDecorativeEmoji(question) {
  const text = String(question.text || "");
  if (/\p{Extended_Pictographic}/u.test(question.code || "")) {
    return text;
  }
  return text.replace(/\p{Extended_Pictographic}[\uFE0F\u200D]*[ \t]*/gu, "");
}

function selectQuiz(index, scrollTargetQuestion = null) {
  const quiz = QUIZ_DATA[index];
  if (!quiz) {
    return;
  }

  if (!isOnCurrentPage(quiz)) {
    const params = new URLSearchParams();
    params.set("quiz", String(index));
    if (scrollTargetQuestion !== null) {
      params.set("q", String(scrollTargetQuestion));
    }
    window.location.href = pageFileForQuiz(quiz) + "?" + params.toString();
    return;
  }

  activeQuizIndex = index;
  localStorage.setItem(
    LAST_QUIZ_KEY,
    quizKeyFor({ quiz, originalIndex: index }),
  );
  // Keeps the open quiz on refresh and makes the address shareable.
  history.replaceState(null, "", "?quiz=" + index);
  renderProgress();
  expandQuizPath(quiz);
  refreshSidebar();

  lblActiveSection.textContent = quizBreadcrumb(quiz);
  lblActiveTitle.textContent = quiz.title;
  lblMobileCourseTitle.textContent = quiz.title;

  if (quiz.url) {
    linkQuizPage.style.display = "inline-flex";
    linkQuizPage.href = quiz.url;
  } else {
    linkQuizPage.style.display = "none";
  }

  if (quiz.reviewUrl) {
    linkQuizReview.style.display = "inline-flex";
    linkQuizReview.href = quiz.reviewUrl;
  } else {
    linkQuizReview.style.display = "none";
  }

  questionsListContainer.innerHTML = "";

  quiz.questions.forEach((q, idx) => {
    const card = document.createElement("article");
    card.className = "question-card";
    card.id = "q-" + idx;

    const header = document.createElement("div");
    header.className = "question-header";
    const heading = document.createElement("h3");
    heading.className = "question-num";
    heading.textContent = q.number || "Question " + (idx + 1);
    header.appendChild(heading);
    card.appendChild(header);

    const layout = document.createElement("div");
    layout.className = "question-layout";

    const readCol = document.createElement("div");
    readCol.className = "question-read";

    const statement = document.createElement("div");
    statement.className = "question-statement";
    statement.innerHTML =
      renderQuestionStatement(
        withoutDecorativeEmoji(q),
        Boolean(q.testCasesHtml),
      ) +
      renderQuestionImages(q.images);
    readCol.appendChild(statement);

    if (q.testCasesHtml) {
      const historicalAssessment =
        /ASSESSMENT EXAM/i.test(quiz.title || "") &&
        quiz.source !== "moodle-review";
      const title = document.createElement("div");
      title.className = "preview-section-title";
      title.textContent = historicalAssessment
        ? "Historical Moodle attempt feedback"
        : "Sample tests";
      readCol.appendChild(title);
      if (historicalAssessment) {
        const note = document.createElement("p");
        note.className = "historical-feedback-note";
        note.textContent =
          "This feedback is from the original Moodle attempt. It is not a result for the solution shown below.";
        readCol.appendChild(note);
      }
      const wrap = document.createElement("div");
      wrap.className = "test-cases-wrapper";
      wrap.innerHTML = enrichTestCasesHtml(q.testCasesHtml, q.text).replace(
        /(Passed all tests!)\s*✅/g,
        "$1",
      );
      readCol.appendChild(wrap);
    } else {
      const missing = document.createElement("p");
      missing.className = "missing-tests-note";
      missing.textContent = "No sample tests were stored for this question.";
      readCol.appendChild(missing);
    }

    const explainPoints = toExplanationPoints(q.explanation);
    if (explainPoints.length) {
      const explainWrap = document.createElement("div");
      explainWrap.className = "answer-explain";
      const explainLabel = document.createElement("div");
      explainLabel.className = "solution-label";
      explainLabel.textContent = "Explanation";
      const explainList = document.createElement("ul");
      explainList.className = "answer-explain-list";
      explainPoints.forEach((point) => {
        const item = document.createElement("li");
        item.textContent = point;
        explainList.appendChild(item);
      });
      explainWrap.appendChild(explainLabel);
      explainWrap.appendChild(explainList);
      readCol.appendChild(explainWrap);
    }

    if (Array.isArray(q.flow) && q.flow.length) {
      const flowWrap = document.createElement("div");
      flowWrap.className = "answer-flow";
      const flowLabel = document.createElement("div");
      flowLabel.className = "solution-label";
      flowLabel.textContent = "Remember this flow";
      const flowList = document.createElement("ol");
      flowList.className = "answer-flow-chart";
      q.flow.forEach((step, stepIndex) => {
        const item = document.createElement("li");
        item.className = "answer-flow-step";
        const index = document.createElement("span");
        index.className = "answer-flow-index";
        index.textContent = String(stepIndex + 1);
        const text = document.createElement("span");
        text.className = "answer-flow-text";
        text.textContent = step;
        item.appendChild(index);
        item.appendChild(text);
        flowList.appendChild(item);
      });
      flowWrap.appendChild(flowLabel);
      flowWrap.appendChild(flowList);
      readCol.appendChild(flowWrap);
    }

    const solutionCol = document.createElement("div");
    solutionCol.className = "question-solution";

    const solutionLabel = document.createElement("div");
    solutionLabel.className = "solution-label";
    solutionLabel.textContent = "Solution";
    solutionCol.appendChild(solutionLabel);

    const codeContainer = document.createElement("div");
    codeContainer.className = "code-container";
    const codeHeader = document.createElement("div");
    codeHeader.className = "code-header";
    const lang = document.createElement("span");
    lang.className = "code-lang";
    lang.textContent = q.lang || "code";
    const actions = document.createElement("div");
    actions.className = "code-header-actions";
    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "btn btn-copy-code";
    copyBtn.textContent = "Copy";
    copyBtn.addEventListener("click", () => copyCodeText(copyBtn));
    const testBtn = document.createElement("button");
    testBtn.type = "button";
    testBtn.className = "btn btn-primary btn-test-code";
    testBtn.textContent = "Edit and run";
    const runBtn = document.createElement("button");
    runBtn.type = "button";
    runBtn.className = "btn btn-primary btn-run-code";
    runBtn.textContent = "Run";
    runBtn.hidden = true;
    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "btn btn-reset-code";
    resetBtn.textContent = "Reset";
    resetBtn.hidden = true;
    const doneBtn = document.createElement("button");
    doneBtn.type = "button";
    doneBtn.className = "btn btn-done-code";
    doneBtn.textContent = "Done";
    doneBtn.hidden = true;
    actions.appendChild(copyBtn);
    actions.appendChild(testBtn);
    actions.appendChild(resetBtn);
    actions.appendChild(runBtn);
    actions.appendChild(doneBtn);
    codeHeader.appendChild(lang);
    codeHeader.appendChild(actions);
    const pre = document.createElement("pre");
    pre.className = "solution-pre";
    const code = document.createElement("code");
    code.className = "language-" + (q.lang || "java");
    code.textContent = readPlaygroundCode(index, idx, q.code || "");
    pre.appendChild(code);
    const shell = document.createElement("div");
    shell.className = "playground-shell";
    shell.hidden = true;
    const highlight = document.createElement("pre");
    highlight.className = "playground-highlight";
    highlight.setAttribute("aria-hidden", "true");
    const highlightCode = document.createElement("code");
    highlightCode.className = "language-" + (q.lang || "java");
    highlight.appendChild(highlightCode);
    const editor = document.createElement("textarea");
    editor.className = "playground-editor";
    editor.spellcheck = false;
    editor.setAttribute("aria-label", "Edit and test this solution");
    shell.appendChild(highlight);
    shell.appendChild(editor);
    const input = document.createElement("label");
    input.className = "playground-input";
    input.hidden = true;
    input.textContent = "Input";
    const stdin = document.createElement("textarea");
    stdin.className = "playground-stdin";
    stdin.rows = 2;
    stdin.spellcheck = false;
    const sample = extractFirstTestCase(q.testCasesHtml);
    stdin.value = sample ? sample.input : "";
    input.appendChild(stdin);
    const result = document.createElement("div");
    result.className = "playground-result";
    result.hidden = true;
    codeContainer.appendChild(codeHeader);
    codeContainer.appendChild(pre);
    codeContainer.appendChild(shell);
    codeContainer.appendChild(input);
    codeContainer.appendChild(result);
    bindPlayground(codeContainer, index, idx, q);
    solutionCol.appendChild(codeContainer);

    layout.appendChild(readCol);
    layout.appendChild(solutionCol);
    card.appendChild(layout);
    questionsListContainer.appendChild(card);
  });

  contentPlaceholderPanel.style.display = "none";
  contentViewPanel.style.display = "block";
  updateQuizNav();

  if (window.Prism) {
    Prism.highlightAll();
  }

  if (scrollTargetQuestion !== null) {
    setTimeout(() => {
      const element = document.getElementById("q-" + scrollTargetQuestion);
      if (element) {
        element.scrollIntoView({ block: "start" });
        element.classList.add("is-target");
        setTimeout(() => element.classList.remove("is-target"), 2500);
      }
    }, 100);
  } else {
    scrollPageToTop();
    lblActiveTitle.focus();
  }
}

function openQuizFromUrl() {
  const params = new URLSearchParams(window.location.search);
  if (!params.has("quiz")) {
    return;
  }
  const quizIndex = parseInt(params.get("quiz"), 10);
  const questionIndex = params.has("q") ? parseInt(params.get("q"), 10) : null;
  if (Number.isNaN(quizIndex)) {
    return;
  }
  selectQuiz(quizIndex, Number.isNaN(questionIndex) ? null : questionIndex);
}

function isMobileSidebar() {
  return mobileSidebarQuery.matches;
}

function updateSidebarToggleState() {
  const expanded = isMobileSidebar()
    ? sidebarDrawer.classList.contains("open")
    : !document.body.classList.contains("sidebar-collapsed");
  btnMobileMenu.setAttribute("aria-expanded", expanded ? "true" : "false");
  btnCloseSidebar.setAttribute("aria-expanded", expanded ? "true" : "false");
}

function closeMobileMenu() {
  sidebarDrawer.classList.remove("open");
  sidebarBackdrop.classList.remove("active");
  updateSidebarToggleState();
}

function openMobileMenu() {
  sidebarDrawer.classList.add("open");
  sidebarBackdrop.classList.add("active");
  updateSidebarToggleState();
}

function setDesktopSidebarCollapsed(collapsed) {
  document.body.classList.toggle("sidebar-collapsed", collapsed);
  localStorage.setItem(SIDEBAR_COLLAPSED_KEY, collapsed ? "1" : "0");
  updateSidebarToggleState();
}

function toggleSidebar() {
  if (isMobileSidebar()) {
    closeMobileMenu();
    return;
  }
  setDesktopSidebarCollapsed(
    !document.body.classList.contains("sidebar-collapsed"),
  );
}

function restoreSidebarState() {
  if (isMobileSidebar()) {
    document.body.classList.remove("sidebar-collapsed");
    closeMobileMenu();
    return;
  }
  setDesktopSidebarCollapsed(
    localStorage.getItem(SIDEBAR_COLLAPSED_KEY) !== "0",
  );
}

function syncSidebarForViewport() {
  if (isMobileSidebar()) {
    document.body.classList.remove("sidebar-collapsed");
    closeMobileMenu();
    return;
  }
  closeMobileMenu();
  setDesktopSidebarCollapsed(
    localStorage.getItem(SIDEBAR_COLLAPSED_KEY) !== "0",
  );
}

function hideSearchResults() {
  searchResultsContainer.style.display = "none";
  searchResultsContainer.innerHTML = "";
  searchHighlightIndex = -1;
  txtGlobalSearch.setAttribute("aria-expanded", "false");
}

function highlightSearchResult(index) {
  const items = [
    ...searchResultsContainer.querySelectorAll(".search-result-item"),
  ];
  items.forEach((item, itemIndex) => {
    item.classList.toggle("active", itemIndex === index);
    item.setAttribute("aria-selected", itemIndex === index ? "true" : "false");
  });
  searchHighlightIndex = index;
  if (items[index]) {
    items[index].scrollIntoView({ block: "nearest" });
  }
}

function activateSearchResult(item) {
  if (!item || !item.dataset.quizIndex) {
    return;
  }
  const quizIndex = parseInt(item.dataset.quizIndex, 10);
  const questionIndex = parseInt(item.dataset.questionIndex, 10);
  hideSearchResults();
  txtGlobalSearch.value = "";
  selectQuiz(quizIndex, questionIndex);
}

function setupEventListeners() {
  btnMobileMenu.addEventListener("click", () => {
    if (sidebarDrawer.classList.contains("open")) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  if (btnCloseSidebar) {
    btnCloseSidebar.addEventListener("click", toggleSidebar);
  }

  btnMarkDone.addEventListener("click", () => {
    const entry = {
      quiz: QUIZ_DATA[activeQuizIndex],
      originalIndex: activeQuizIndex,
    };
    toggleCompletion(quizKeyFor(entry), !isDone(entry));
    refreshSidebar();
  });

  contentPlaceholderPanel.addEventListener("click", (event) => {
    const range = event.target.closest("[data-range]");
    if (range) {
      homeRange = range.dataset.range;
      renderHome();
      contentPlaceholderPanel
        .querySelector('[data-range="' + homeRange + '"]')
        .focus();
      return;
    }
    const target = event.target.closest("[data-open-quiz]");
    if (target) {
      selectQuiz(Number(target.dataset.openQuiz));
    }
  });

  sidebarBackdrop.addEventListener("click", closeMobileMenu);
  mobileSidebarQuery.addEventListener("change", syncSidebarForViewport);
  window.addEventListener("resize", resizeOpenPlaygroundEditors);

  txtSidebarSearch.addEventListener("input", refreshSidebar);

  if (btnCollapseAll) {
    btnCollapseAll.addEventListener("click", collapseAllGroups);
  }
  if (btnExpandAll) {
    btnExpandAll.addEventListener("click", expandAllGroups);
  }

  txtGlobalSearch.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (query.length < 2) {
      hideSearchResults();
      return;
    }

    const results = [];
    QUIZ_DATA.forEach((quiz, qIndex) => {
      quiz.questions.forEach((q, idx) => {
        if (
          (q.text || "").toLowerCase().includes(query) ||
          (q.code || "").toLowerCase().includes(query) ||
          (q.explanation || "").toLowerCase().includes(query) ||
          (Array.isArray(q.flow) ? q.flow.join(" ") : "")
            .toLowerCase()
            .includes(query)
        ) {
          results.push({
            quizIndex: qIndex,
            questionIndex: idx,
            quizTitle: quiz.title,
            section: quiz.section,
            questionNum: q.number,
            snippet: (q.text || "").split("\n")[0],
          });
        }
      });
    });

    searchResultsContainer.innerHTML = "";
    searchHighlightIndex = -1;

    if (results.length === 0) {
      const empty = document.createElement("div");
      empty.className = "search-empty-state";
      empty.textContent = "No matches found for this search.";
      searchResultsContainer.appendChild(empty);
    } else {
      results.slice(0, 30).forEach((r) => {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "search-result-item";
        item.dataset.quizIndex = String(r.quizIndex);
        item.dataset.questionIndex = String(r.questionIndex);
        item.setAttribute("role", "option");

        const title = document.createElement("div");
        title.className = "result-title";
        title.textContent =
          quizBreadcrumb(QUIZ_DATA[r.quizIndex]) +
          " / " +
          r.questionNum;

        const snippet = document.createElement("div");
        snippet.className = "result-snippet";
        snippet.textContent = r.snippet;

        item.appendChild(title);
        item.appendChild(snippet);
        item.addEventListener("click", () => activateSearchResult(item));
        searchResultsContainer.appendChild(item);
      });
    }
    searchResultsContainer.style.display = "block";
    txtGlobalSearch.setAttribute("aria-expanded", "true");
  });

  txtGlobalSearch.addEventListener("keydown", (e) => {
    const items = [
      ...searchResultsContainer.querySelectorAll(".search-result-item"),
    ];
    if (e.key === "Escape") {
      hideSearchResults();
      return;
    }
    if (!items.length || searchResultsContainer.style.display !== "block") {
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      highlightSearchResult((searchHighlightIndex + 1) % items.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      highlightSearchResult(
        (searchHighlightIndex - 1 + items.length) % items.length,
      );
    } else if (e.key === "Enter" && searchHighlightIndex >= 0) {
      e.preventDefault();
      activateSearchResult(items[searchHighlightIndex]);
    }
  });

  document.addEventListener("click", (e) => {
    if (
      !txtGlobalSearch.contains(e.target) &&
      !searchResultsContainer.contains(e.target)
    ) {
      hideSearchResults();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (searchResultsContainer.style.display === "block") {
        hideSearchResults();
        return;
      }
      closeMobileMenu();
    }
    const typingTarget =
      e.target &&
      (e.target.tagName === "INPUT" ||
        e.target.tagName === "TEXTAREA" ||
        e.target.isContentEditable);
    if (typingTarget || activeQuizIndex === null) {
      return;
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      btnPrevQuiz.click();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      btnNextQuiz.click();
    }
  });

  if (btnPrevQuiz && btnNextQuiz) {
    btnPrevQuiz.addEventListener("click", () => {
      const ordered = orderedPageIndexes(pageEntries());
      const position = ordered.indexOf(activeQuizIndex);
      if (position > 0) {
        selectQuiz(ordered[position - 1]);
      }
    });
    btnNextQuiz.addEventListener("click", () => {
      const ordered = orderedPageIndexes(pageEntries());
      const position = ordered.indexOf(activeQuizIndex);
      if (position >= 0 && position < ordered.length - 1) {
        selectQuiz(ordered[position + 1]);
      }
    });
  }
}

function escapeHtml(text) {
  if (!text) return "";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

window.copyCodeText = function (button) {
  const container = button.closest(".code-container");
  const code = currentCodeFromContainer(container);
  const origText = button.textContent;
  const showStatus = (label) => {
    button.textContent = label;
    setTimeout(() => {
      button.textContent = origText;
      button.classList.remove("is-copied");
    }, 1500);
  };

  if (!navigator.clipboard || !navigator.clipboard.writeText) {
    showStatus("Copy failed");
    return;
  }

  navigator.clipboard
    .writeText(code)
    .then(() => {
      button.classList.add("is-copied");
      showStatus("Copied");
    })
    .catch(() => {
      showStatus("Copy failed");
    });
};
