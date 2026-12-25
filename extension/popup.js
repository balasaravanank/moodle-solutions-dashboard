// popup.js

// Copy mock chrome API from parent window if running in test runner iframe
if (typeof chrome === 'undefined' || !chrome.tabs) {
  if (window.parent && window.parent !== window && window.parent.chrome) {
    window.chrome = window.parent.chrome;
  }
}

// DOM Elements
const panelNotMoodle = document.getElementById('panel-not-moodle');
const panelSetup = document.getElementById('panel-setup');
const panelProgress = document.getElementById('panel-progress');
const panelResults = document.getElementById('panel-results');

const lblCourseTitle = document.getElementById('lbl-course-title');
const txtQuizSearch = document.getElementById('txt-quiz-search');
const quizListContainer = document.getElementById('quiz-list-container');
const lblSelectedCount = document.getElementById('lbl-selected-count');

const btnStartExtract = document.getElementById('btn-start-extract');
const btnSelectCoding = document.getElementById('btn-select-coding');
const btnSelectAll = document.getElementById('btn-select-all');
const btnSelectNone = document.getElementById('btn-select-none');

const lblProgressPercent = document.getElementById('lbl-progress-percent');
const progressBarFill = document.getElementById('progress-bar-fill');
const lblCurrentQuiz = document.getElementById('lbl-current-quiz');

const lblResultsSummary = document.getElementById('lbl-results-summary');
const btnCopyMarkdown = document.getElementById('btn-copy-markdown');
const btnDownloadMarkdown = document.getElementById('btn-download-markdown');
const tabBtnPreview = document.getElementById('tab-btn-preview');
const tabBtnRaw = document.getElementById('tab-btn-raw');
const tabContentPreview = document.getElementById('tab-content-preview');
const tabContentRaw = document.getElementById('tab-content-raw');
const txtResultsSearch = document.getElementById('txt-results-search');
const previewContainer = document.getElementById('preview-container');
const txtRawMarkdown = document.getElementById('txt-raw-markdown');
const btnReset = document.getElementById('btn-reset');
const btnOpenMoodle = document.getElementById('btn-open-moodle');

// App state
let activeTab = null;
let courseData = null;
let selectedQuizzes = new Set();
let scrapedResults = [];

// Init popup
document.addEventListener('DOMContentLoaded', async () => {
  initEventListeners();
  await checkActiveTab();
});

// Check if current tab is a Moodle page and fetch initial details
async function checkActiveTab() {
  const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tabs.length === 0) return;
  activeTab = tabs[0];
  
  const isMoodlePage = activeTab.url.includes('/mod/quiz/') || 
                       activeTab.url.includes('/course/view.php') ||
                       activeTab.url.includes('moodle') ||
                       activeTab.url.includes('mod_quiz'); // Loose matching for custom domains
  
  if (!isMoodlePage) {
    showPanel(panelNotMoodle);
    return;
  }

  // Load state to check if we are already in progress
  chrome.tabs.sendMessage(activeTab.id, { action: 'getScrapingState' }, (response) => {
    if (chrome.runtime.lastError) {
      console.warn('Content script not loaded or not responding, injecting content script...');
      injectContentScript(activeTab.id);
      return;
    }
    
    if (response) {
      handleStateResponse(response);
    } else {
      fetchCourseData();
    }
  });
}

// Inject content script manually if it failed to run (e.g. extension loaded after page loaded)
function injectContentScript(tabId) {
  chrome.scripting.executeScript({
    target: { tabId: tabId },
    files: ['content.js']
  }, () => {
    if (chrome.runtime.lastError) {
      showPanel(panelNotMoodle);
    } else {
      setTimeout(() => fetchCourseData(), 200);
    }
  });
}

// Query course structure from content script
function fetchCourseData() {
  chrome.tabs.sendMessage(activeTab.id, { action: 'getCourseData' }, (response) => {
    if (chrome.runtime.lastError || !response) {
      showPanel(panelNotMoodle);
      return;
    }
    
    courseData = response;
    lblCourseTitle.textContent = courseData.courseTitle || 'Course Overview';
    
    if (courseData.quizzes && courseData.quizzes.length > 0) {
      renderQuizList();
      showPanel(panelSetup);
    } else {
      // No quizzes found on this page
      showPanel(panelSetup);
      quizListContainer.innerHTML = '<div class="error-container"><p>No quiz links detected on this page. Navigate to the main course page or a section outline page containing quizzes.</p></div>';
    }
  });
}

// Restore state based on local storage / background status
function handleStateResponse(state) {
  if (state.status === 'extracting') {
    showPanel(panelProgress);
    updateProgressUI(state.progress, state.currentQuiz);
  } else if (state.status === 'complete' && state.results && state.results.length > 0) {
    scrapedResults = state.results;
    showPanel(panelResults);
    renderResults();
  } else {
    fetchCourseData();
  }
}

// Show specific panel, hide others
function showPanel(panelToShow) {
  [panelNotMoodle, panelSetup, panelProgress, panelResults].forEach(panel => {
    if (panel === panelToShow) {
      panel.classList.remove('hidden');
    } else {
      panel.classList.add('hidden');
    }
  });
}

// Render the checkboxes grouped by sections
function renderQuizList() {
  quizListContainer.innerHTML = '';
  
  // Group quizzes by section
  const sections = {};
  courseData.quizzes.forEach(quiz => {
    if (!sections[quiz.section]) {
      sections[quiz.section] = [];
    }
    sections[quiz.section].push(quiz);
  });
  
  Object.keys(sections).forEach(sectionName => {
    const sectionBlock = document.createElement('div');
    sectionBlock.className = 'section-block';
    sectionBlock.dataset.section = sectionName.toLowerCase();
    
    const header = document.createElement('div');
    header.className = 'section-header';
    header.textContent = sectionName;
    sectionBlock.appendChild(header);
    
    sections[sectionName].forEach(quiz => {
      const isCoding = isCodingQuiz(quiz.title);
      
      const row = document.createElement('div');
      row.className = 'quiz-item-row';
      row.dataset.title = quiz.title.toLowerCase();
      
      const left = document.createElement('div');
      left.className = 'quiz-item-left';
      
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'quiz-checkbox';
      checkbox.value = quiz.id;
      checkbox.checked = isCoding; // Auto-check coding tasks
      
      if (isCoding) {
        selectedQuizzes.add(quiz.id);
      }
      
      checkbox.addEventListener('change', (e) => {
        if (e.target.checked) {
          selectedQuizzes.add(quiz.id);
        } else {
          selectedQuizzes.delete(quiz.id);
        }
        updateSelectedCount();
      });
      
      const titleSpan = document.createElement('span');
      titleSpan.className = 'quiz-title-text';
      titleSpan.textContent = quiz.title;
      titleSpan.title = quiz.title;
      
      left.appendChild(checkbox);
      left.appendChild(titleSpan);
      row.appendChild(left);
      
      if (isCoding) {
        const codingBadge = document.createElement('span');
        codingBadge.className = 'coding-badge';
        codingBadge.textContent = 'Coding';
        row.appendChild(codingBadge);
      }
      
      // Row click handler (clicks checkbox)
      row.addEventListener('click', (e) => {
        if (e.target !== checkbox) {
          checkbox.checked = !checkbox.checked;
          checkbox.dispatchEvent(new Event('change'));
        }
      });
      
      sectionBlock.appendChild(row);
    });
    
    quizListContainer.appendChild(sectionBlock);
  });
  
  updateSelectedCount();
}

// Detect if a quiz name is likely a coding task
function isCodingQuiz(title) {
  const t = title.toLowerCase();
  return t.includes('coding') || 
         t.includes('live coding') || 
         t.includes('class coding') || 
         t.includes('in class') || 
         t.includes('in-class') || 
         t.includes('homework') || 
         t.includes('practical') || 
         t.includes('seb coding');
}

// Update the checkbox totals badge
function updateSelectedCount() {
  lblSelectedCount.textContent = `${selectedQuizzes.size} quizzes selected`;
  btnStartExtract.disabled = selectedQuizzes.size === 0;
}

// Initialize button action listeners
function initEventListeners() {
  // Search box filter
  txtQuizSearch.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const sectionBlocks = quizListContainer.querySelectorAll('.section-block');
    
    sectionBlocks.forEach(block => {
      let visibleRows = 0;
      const rows = block.querySelectorAll('.quiz-item-row');
      
      rows.forEach(row => {
        const title = row.dataset.title;
        if (title.includes(query) || block.dataset.section.includes(query)) {
          row.classList.remove('hidden');
          visibleRows++;
        } else {
          row.classList.add('hidden');
        }
      });
      
      if (visibleRows > 0) {
        block.classList.remove('hidden');
      } else {
        block.classList.add('hidden');
      }
    });
  });

  // Filters buttons
  btnSelectCoding.addEventListener('click', () => {
    setActiveFilterButton(btnSelectCoding);
    selectedQuizzes.clear();
    const checkboxes = quizListContainer.querySelectorAll('.quiz-checkbox');
    checkboxes.forEach(cb => {
      const row = cb.closest('.quiz-item-row');
      const isCoding = row.querySelector('.coding-badge') !== null;
      cb.checked = isCoding;
      if (isCoding) selectedQuizzes.add(cb.value);
    });
    updateSelectedCount();
  });

  btnSelectAll.addEventListener('click', () => {
    setActiveFilterButton(btnSelectAll);
    selectedQuizzes.clear();
    const checkboxes = quizListContainer.querySelectorAll('.quiz-checkbox');
    checkboxes.forEach(cb => {
      cb.checked = true;
      selectedQuizzes.add(cb.value);
    });
    updateSelectedCount();
  });

  btnSelectNone.addEventListener('click', () => {
    setActiveFilterButton(btnSelectNone);
    selectedQuizzes.clear();
    const checkboxes = quizListContainer.querySelectorAll('.quiz-checkbox');
    checkboxes.forEach(cb => {
      cb.checked = false;
    });
    updateSelectedCount();
  });

  function setActiveFilterButton(activeBtn) {
    [btnSelectCoding, btnSelectAll, btnSelectNone].forEach(btn => {
      btn.classList.remove('active');
    });
    activeBtn.classList.add('active');
  }

  // Start Extraction trigger
  btnStartExtract.addEventListener('click', () => {
    if (selectedQuizzes.size === 0) return;
    
    // Convert IDs to full quiz objects
    const quizzesToScrape = courseData.quizzes.filter(q => selectedQuizzes.has(q.id));
    
    showPanel(panelProgress);
    updateProgressUI(0, 'Connecting with active page...');
    
    chrome.tabs.sendMessage(activeTab.id, {
      action: 'startScraping',
      quizzes: quizzesToScrape,
      courseTitle: courseData.courseTitle
    });
  });

  // Message listener for progress updates
  chrome.runtime.onMessage.addListener((request) => {
    if (request.action === 'progressUpdate') {
      updateProgressUI(request.progress, request.currentQuiz);
    } else if (request.action === 'extractionComplete') {
      scrapedResults = request.results;
      showPanel(panelResults);
      renderResults();
    }
  });

  // Results Tab switches
  tabBtnPreview.addEventListener('click', () => {
    tabBtnPreview.classList.add('active');
    tabBtnRaw.classList.remove('active');
    tabContentPreview.classList.add('active');
    tabContentRaw.classList.remove('active');
  });

  tabBtnRaw.addEventListener('click', () => {
    tabBtnRaw.classList.add('active');
    tabBtnPreview.classList.remove('active');
    tabContentRaw.classList.add('active');
    tabContentPreview.classList.remove('active');
  });

  // Copy Markdown
  btnCopyMarkdown.addEventListener('click', () => {
    const md = txtRawMarkdown.value;
    navigator.clipboard.writeText(md).then(() => {
      const origText = btnCopyMarkdown.innerHTML;
      btnCopyMarkdown.innerHTML = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg> Copied';
      btnCopyMarkdown.style.borderColor = 'var(--success-color)';
      setTimeout(() => {
        btnCopyMarkdown.innerHTML = origText;
        btnCopyMarkdown.style.borderColor = '';
      }, 2000);
    });
  });

  // Download File
  btnDownloadMarkdown.addEventListener('click', () => {
    const md = txtRawMarkdown.value;
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    
    // Make a safe filename
    let safeTitle = (courseData?.courseTitle || 'Moodle_Extracted')
      .replace(/[^a-zA-Z0-9\s-_]/g, '')
      .replace(/\s+/g, '_');
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `${safeTitle}_solutions.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  // Results search filter
  txtResultsSearch.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const cards = previewContainer.querySelectorAll('.preview-card');
    
    cards.forEach(card => {
      const text = card.dataset.searchable.toLowerCase();
      if (text.includes(query)) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });

  // Reset/Clear Extractor
  btnReset.addEventListener('click', () => {
    selectedQuizzes.clear();
    chrome.tabs.sendMessage(activeTab.id, { action: 'clearScrapingState' }, () => {
      fetchCourseData();
    });
  });

  // Open moodle link helper
  btnOpenMoodle.addEventListener('click', (e) => {
    e.preventDefault();
    chrome.tabs.create({ url: 'https://moodle.org/' });
  });
}

// Update progress bars
function updateProgressUI(percent, currentTask) {
  lblProgressPercent.textContent = `${percent}%`;
  progressBarFill.style.width = `${percent}%`;
  lblCurrentQuiz.textContent = currentTask || 'Processing...';
}

// Render visual details and markdown contents in results screen
function renderResults() {
  previewContainer.innerHTML = '';
  
  let totalSolutions = 0;
  scrapedResults.forEach(quiz => {
    totalSolutions += quiz.questions.length;
  });
  
  lblResultsSummary.textContent = `Extracted ${totalSolutions} solutions from ${scrapedResults.length} quizzes.`;
  
  // 1. Generate Raw Markdown Content
  const markdownText = generateMarkdown();
  txtRawMarkdown.value = markdownText;
  
  // 2. Render Visual Preview Cards
  scrapedResults.forEach(quiz => {
    quiz.questions.forEach((q, idx) => {
      const lang = detectLanguage(q.code, courseData?.courseTitle || '');
      
      const card = document.createElement('div');
      card.className = 'preview-card';
      
      // Store all searchable tokens on card
      card.dataset.searchable = `${quiz.quizTitle} ${q.number} ${q.text} ${q.code} ${quiz.section}`;
      
      const header = document.createElement('div');
      header.className = 'preview-card-header';
      
      const title = document.createElement('div');
      title.className = 'preview-card-title';
      title.innerHTML = `<span class="qnum">${q.number}</span> <span class="qname" title="${q.text}">${q.text.split('\n')[0]}</span>`;
      
      const right = document.createElement('div');
      right.className = 'preview-card-meta';
      right.innerHTML = `<span>${quiz.quizTitle}</span><span class="badge">${lang}</span><span class="preview-card-arrow"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 6 6 6-6 6"/></svg></span>`;
      
      header.appendChild(title);
      header.appendChild(right);
      card.appendChild(header);
      
      const body = document.createElement('div');
      body.className = 'preview-card-body';
      
      // Question text box
      const qTextDiv = document.createElement('div');
      qTextDiv.className = 'preview-question-text';
      qTextDiv.textContent = q.text;
      body.appendChild(qTextDiv);
      
      // Test cases box (NEW!)
      if (q.testCases && q.testCases.html) {
        const testTitle = document.createElement('div');
        testTitle.className = 'preview-section-title';
        testTitle.textContent = 'Test Cases / Feedback';
        body.appendChild(testTitle);
        
        const testCasesContainer = document.createElement('div');
        testCasesContainer.className = 'preview-test-cases-container';
        testCasesContainer.innerHTML = q.testCases.html;
        body.appendChild(testCasesContainer);
      }
      
      // Code wrapper
      const codeContainer = document.createElement('div');
      codeContainer.className = 'code-container';
      
      const codeHeader = document.createElement('div');
      codeHeader.className = 'code-header';
      codeHeader.innerHTML = `<span class="code-lang">${lang}</span>`;
      
      const copyBtn = document.createElement('button');
      copyBtn.className = 'btn-copy-code';
      copyBtn.textContent = 'Copy Code';
      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(q.code).then(() => {
          copyBtn.textContent = 'Copied!';
          setTimeout(() => { copyBtn.textContent = 'Copy Code'; }, 1500);
        });
      });
      codeHeader.appendChild(copyBtn);
      codeContainer.appendChild(codeHeader);
      
      const pre = document.createElement('pre');
      pre.className = 'code-pre';
      pre.textContent = q.code;
      codeContainer.appendChild(pre);
      
      body.appendChild(codeContainer);
      card.appendChild(body);
      
      // Toggle card collapse/expand
      header.addEventListener('click', () => {
        card.classList.toggle('expanded');
      });
      
      previewContainer.appendChild(card);
    });
  });
}

// Generate the consolidated Markdown string
function generateMarkdown() {
  const title = courseData?.courseTitle || 'Moodle Course';
  let md = `# ${title} - Coding Solutions\n\n`;
  md += `Generated on: ${new Date().toLocaleString()}\n`;
  md += `Total Quizzes Scraped: ${scrapedResults.length}\n\n`;
  
  md += `## Table of Contents\n`;
  scrapedResults.forEach(quiz => {
    const safeAnchor = quiz.quizTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    md += `- [${quiz.quizTitle}](#${safeAnchor})\n`;
  });
  md += `\n---\n\n`;
  
  scrapedResults.forEach(quiz => {
    md += `## ${quiz.quizTitle}\n`;
    md += `- **Section**: ${quiz.section}\n`;
    md += `- **Quiz Page**: [Link](${quiz.url})\n`;
    md += `- **Attempt Review**: [Review Link](${quiz.reviewUrl})\n\n`;
    
    quiz.questions.forEach(q => {
      const lang = detectLanguage(q.code, title);
      md += `### ${q.number}\n\n`;
      md += `**Question Text:**\n`;
      md += `> ${q.text.split('\n').join('\n> ')}\n\n`;
      
      if (q.testCases && q.testCases.markdown) {
        md += `**Test Cases / Results:**\n`;
        md += `${q.testCases.markdown}\n\n`;
      }
      
      md += `**Solution Code (${lang}):**\n`;
      md += `\`\`\`${lang}\n`;
      md += `${q.code}\n`;
      md += `\`\`\`\n\n`;
    });
    
    md += `---\n\n`;
  });
  
  return md;
}

// Detect language of the solution code
function detectLanguage(code, courseTitle) {
  const codeLower = code.toLowerCase();
  const titleLower = courseTitle.toLowerCase();
  
  if (titleLower.includes('java') || codeLower.includes('public class') || codeLower.includes('system.out.print') || codeLower.includes('import java.')) {
    return 'java';
  }
  if (titleLower.includes('python') || codeLower.includes('def ') || codeLower.includes('print(') && !codeLower.includes(';')) {
    return 'python';
  }
  if (titleLower.includes('c++') || titleLower.includes(' cpp') || codeLower.includes('#include') || codeLower.includes('std::')) {
    return 'cpp';
  }
  if (codeLower.includes('function ') || codeLower.includes('const ') || codeLower.includes('let ')) {
    return 'javascript';
  }
  return 'java'; // Default fallback
}
