// content.js
// Copy mock chrome API from parent window if running in test runner iframe
if (typeof chrome === 'undefined' || !chrome.runtime || !chrome.runtime.onMessage) {
  if (window.parent && window.parent !== window && window.parent.chrome) {
    window.chrome = window.parent.chrome;
  }
}
console.log('Moodle Code Extractor Content Script loaded.');

// Global scraping state
let isScraping = false;

// Handle messages from the extension popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getCourseData') {
    const data = extractCourseData();
    sendResponse(data);
  } else if (request.action === 'extractDirectlyFromPage') {
    const data = extractFromActiveReviewPage();
    sendResponse(data);
  } else if (request.action === 'startScraping') {
    const { quizzes, courseTitle } = request;
    runScrapingQueue(quizzes, courseTitle);
    sendResponse({ status: 'started' });
  } else if (request.action === 'getScrapingState') {
    // Return in-memory state or read from storage
    chrome.storage.local.get(['moodle_extractor_state'], (result) => {
      sendResponse(result.moodle_extractor_state || { status: 'idle', progress: 0, results: [] });
    });
    return true; // Asynchronous response
  } else if (request.action === 'clearScrapingState') {
    chrome.storage.local.remove('moodle_extractor_state', () => {
      sendResponse({ status: 'cleared' });
    });
    return true; // Asynchronous response
  }
  return true; // Keep message channel open
});

// Helper to clean up Moodle item titles
function cleanTitle(text) {
  if (!text) return '';
  return text
    .replace(/\s*Quiz\s*$/i, '')
    .replace(/\s*Interactive Content\s*$/i, '')
    .replace(/\s*Assignment\s*$/i, '')
    .replace(/\s*URL\s*$/i, '')
    .replace(/\s*Page\s*$/i, '')
    .replace(/\n/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Find the section/module name containing this quiz link
function findSectionName(anchor) {
  let parent = anchor.parentElement;
  while (parent && parent !== document.body) {
    if (
      parent.classList.contains('section') ||
      parent.classList.contains('course-section') ||
      parent.classList.contains('section-summary') ||
      (parent.id && parent.id.startsWith('section-'))
    ) {
      const header = parent.querySelector('.sectionname, .section-title, h3, h4, [role="heading"]');
      if (header) {
        let text = header.textContent || '';
        text = text.replace(/Collapse all/gi, '')
                   .replace(/Expand all/gi, '')
                   .replace(/\n/g, ' ')
                   .replace(/\s+/g, ' ')
                   .trim();
        if (text) return text;
      }
    }
    parent = parent.parentElement;
  }
  return 'General';
}

// Main logic to parse the course outlines
function extractCourseData() {
  const pageUrl = window.location.href;
  const courseTitle = document.querySelector('.page-header-headings h1, h1, #page-header h2')?.textContent.trim() || document.title;
  
  const quizzes = [];
  const quizLinks = document.querySelectorAll('a[href*="/mod/quiz/view.php?id="]');
  const seenUrls = new Set();
  
  quizLinks.forEach(link => {
    const url = link.href;
    const cleanUrlObj = new URL(url);
    const id = cleanUrlObj.searchParams.get('id');
    const cleanUrl = `${cleanUrlObj.origin}${cleanUrlObj.pathname}?id=${id}`;
    
    if (seenUrls.has(cleanUrl)) return;
    seenUrls.add(cleanUrl);
    
    const instanceNameEl = link.querySelector('.instancename');
    const rawTitle = instanceNameEl ? instanceNameEl.textContent : link.textContent;
    const title = cleanTitle(rawTitle);
    const section = findSectionName(link);
    
    quizzes.push({
      id: id,
      url: cleanUrl,
      title: title,
      section: section
    });
  });

  const isQuizView = pageUrl.includes('/mod/quiz/view.php');
  const isReviewPage = pageUrl.includes('/mod/quiz/review.php');
  
  let currentQuiz = null;
  if (isQuizView) {
    const urlObj = new URL(pageUrl);
    const id = urlObj.searchParams.get('id');
    currentQuiz = {
      id: id,
      url: pageUrl,
      title: cleanTitle(document.querySelector('.page-header-headings h1, h1')?.textContent) || document.title
    };
  }

  return {
    courseTitle: cleanTitle(courseTitle),
    quizzes: quizzes,
    isQuizView: isQuizView,
    isReviewPage: isReviewPage,
    currentQuiz: currentQuiz,
    url: pageUrl
  };
}

// Extract directly from active review page (if user is already viewing one)
function extractFromActiveReviewPage() {
  const courseTitle = document.querySelector('.page-header-headings h1, h1, #page-header h2')?.textContent.trim() || '';
  const quizTitle = document.querySelector('.breadcrumb-item a[href*="view.php"], h2')?.textContent.trim() || document.title;
  
  const questions = parseReviewPageQuestions(document);
  
  return {
    courseTitle: cleanTitle(courseTitle),
    quizTitle: cleanTitle(quizTitle),
    questions: questions,
    url: window.location.href
  };
}

// Helper to extract test cases and feedback as HTML and Markdown
function extractTestCasesData(block) {
  const tables = block.querySelectorAll('table');
  let html = '';
  let markdown = '';
  
  for (const table of tables) {
    const headers = Array.from(table.querySelectorAll('th')).map(th => th.textContent.trim().toLowerCase());
    const isTestResultsTable = headers.some(h => h.includes('input') || h.includes('expected') || h.includes('got') || h.includes('test'));
    
    if (isTestResultsTable) {
      // 1. Get Cleaned HTML for Popup Preview
      const cleanTable = table.cloneNode(true);
      cleanTable.removeAttribute('style');
      cleanTable.className = 'extracted-test-table';
      cleanTable.querySelectorAll('*').forEach(el => {
        el.removeAttribute('style');
        el.removeAttribute('class');
      });
      html = cleanTable.outerHTML;
      
      // 2. Generate Markdown Table for Export File
      const ths = Array.from(table.querySelectorAll('th')).map(th => th.textContent.trim());
      if (ths.length > 0) {
        markdown += `| ${ths.join(' | ')} |\n`;
        markdown += `| ${ths.map(() => '---').join(' | ')} |\n`;
        
        const rows = table.querySelectorAll('tbody tr');
        rows.forEach(row => {
          const tds = Array.from(row.querySelectorAll('td')).map(td => {
            let text = td.innerText || td.textContent || '';
            return text.trim().replace(/\n/g, '<br>');
          });
          if (tds.length > 0) {
            markdown += `| ${tds.join(' | ')} |\n`;
          }
        });
      }
      
      const outcome = block.querySelector('.outcome, .feedback');
      if (outcome && outcome.textContent.toLowerCase().includes('passed all tests')) {
        markdown += `\n**Status**: Passed all tests! ✅\n`;
      }
      
      break;
    }
  }
  
  if (!html) {
    const feedbackEl = block.querySelector('.outcome, .feedback');
    if (feedbackEl) {
      const clone = feedbackEl.cloneNode(true);
      clone.querySelectorAll('.accesshide').forEach(el => el.remove());
      const text = clone.textContent.trim();
      if (text) {
        html = `<div class="extracted-feedback-text">${clone.innerHTML.trim()}</div>`;
        markdown = `**Feedback/Outcome:**\n> ${text.split('\n').join('\n> ')}`;
      }
    }
  }
  
  return { html, markdown };
}

// General parser logic for a review page DOM
function parseReviewPageQuestions(doc) {
  const questions = [];
  const questionBlocks = doc.querySelectorAll('.que');
  
  questionBlocks.forEach(block => {
    // 1. Get Question Number
    const qnoEl = block.querySelector('.qno');
    const noEl = block.querySelector('.no');
    let qnoText = 'Question';
    if (qnoEl) {
      qnoText = `Question ${qnoEl.textContent.trim()}`;
    } else if (noEl) {
      qnoText = noEl.textContent.trim().replace(/\n/g, ' ').replace(/\s+/g, ' ');
    }
    
    // 2. Get Question Text (with robust fallbacks)
    const qtextEl = block.querySelector('.qtext') || block.querySelector('.formulation');
    let qtext = '';
    if (qtextEl) {
      const clone = qtextEl.cloneNode(true);
      clone.querySelectorAll('.ablock, .answer, .feedback, .outcome, .comment, textarea, input, button, select, .accesshide').forEach(el => el.remove());
      qtext = clone.innerText || clone.textContent || '';
      qtext = qtext.trim();
    }
    
    // 3. Extract Student Code/Answer
    let code = '';
    let usedSelector = '';
    
    // Selector 1: Check textareas with names ending in answer or _answer (CodeRunner style)
    const answerTextareas = block.querySelectorAll('textarea[name$="answer"], textarea[name$="_answer"], textarea[name$="val"]');
    for (const textarea of answerTextareas) {
      const val = textarea.value;
      if (val && val.trim().length > 0) {
        code = val;
        usedSelector = `textarea[name="${textarea.name}"]`;
        break;
      }
    }
    
    // Selector 2: Check textareas with coderunner class names
    if (!code) {
      const crTextareas = block.querySelectorAll('textarea.cr-coderunner-textarea, textarea.coderunner-answer-textarea, textarea[class*="coderunner"]');
      for (const textarea of crTextareas) {
        const val = textarea.value;
        if (val && val.trim().length > 0) {
          code = val;
          usedSelector = 'textarea.coderunner-answer-textarea';
          break;
        }
      }
    }
    
    // Selector 3: Check VPL code elements
    if (!code) {
      const vplTextarea = block.querySelector('textarea[name^="vpl_"]');
      if (vplTextarea && vplTextarea.value) {
        code = vplTextarea.value;
        usedSelector = 'textarea[name^="vpl_"]';
      }
    }

    // Selector 4: Look for read-only code display blocks
    if (!code) {
      const preBlock = block.querySelector('.ablock pre, .ablock code, .answer pre, .answer code, pre[id*="answer"], div.coderunner-code-wrapper pre');
      if (preBlock) {
        code = preBlock.innerText || preBlock.textContent || '';
        usedSelector = 'pre block';
      }
    }

    // Selector 5: Ace Editor elements (fallback if loaded)
    if (!code) {
      const aceLines = block.querySelectorAll('.ace_line');
      if (aceLines.length > 0) {
        const lines = Array.from(aceLines).map(line => line.textContent);
        code = lines.join('\n');
        usedSelector = 'ace-lines';
      }
    }

    // Selector 6: Any textarea in answer block
    if (!code) {
      const fallbackTextarea = block.querySelector('.ablock textarea, .answer textarea');
      if (fallbackTextarea && fallbackTextarea.value) {
        code = fallbackTextarea.value;
        usedSelector = 'fallback textarea';
      }
    }
    
    if (code) {
      code = decodeHTMLEntities(code);
      
      // Extract test cases (both HTML & Markdown)
      const testCases = extractTestCasesData(block);
      
      questions.push({
        number: qnoText,
        text: qtext,
        code: code.trim(),
        testCases: testCases,
        selectorUsed: usedSelector
      });
    }
  });
  
  return questions;
}

function decodeHTMLEntities(text) {
  const textArea = document.createElement('textarea');
  textArea.innerHTML = text;
  return textArea.value;
}

// Crawling engine queue
async function runScrapingQueue(quizzes, courseTitle) {
  if (isScraping) return;
  isScraping = true;
  
  console.log(`Starting extraction queue for ${quizzes.length} quizzes...`);
  
  // Set initial state
  let state = {
    status: 'extracting',
    progress: 0,
    currentQuiz: '',
    courseTitle: courseTitle,
    results: []
  };
  
  await updateState(state);
  
  const parser = new DOMParser();
  
  for (let i = 0; i < quizzes.length; i++) {
    const quiz = quizzes[i];
    console.log(`Processing quiz ${i + 1}/${quizzes.length}: ${quiz.title}`);
    
    // Update progress state
    state.currentQuiz = quiz.title;
    state.progress = Math.round((i / quizzes.length) * 100);
    await updateState(state);
    
    // Broadcast progress to popup
    broadcastProgress(state.progress, state.currentQuiz);
    
    try {
      // 1. Fetch the quiz view page
      const viewResponse = await fetch(quiz.url);
      if (!viewResponse.ok) throw new Error(`HTTP error ${viewResponse.status}`);
      const viewHtml = await viewResponse.text();
      const viewDoc = parser.parseFromString(viewHtml, 'text/html');

      // 1b. Grab the actual quiz activity name from the page <h1>
      //     This is the most reliable source — e.g. "M09T01 - Live Coding"
      const pageH1 = viewDoc.querySelector('.page-header-headings h1, h1[id], h1');
      const pageTitle = cleanTitle(pageH1?.textContent || '');
      if (pageTitle && !quiz.title) {
        quiz.title = pageTitle;
      }
      
      // 2. Locate attempt review links
      const reviewLinks = Array.from(viewDoc.querySelectorAll('a[href*="/mod/quiz/review.php?attempt="]'));
      if (reviewLinks.length === 0) {
        console.warn(`No attempts found for quiz: ${quiz.title}`);
        continue;
      }
      
      // Get unique attempt URLs
      const uniqueAttemptUrls = [...new Set(reviewLinks.map(a => a.href))];
      // Grab the latest attempt (last review link on the page)
      const latestAttemptUrl = uniqueAttemptUrls[uniqueAttemptUrls.length - 1];
      
      // 3. Make sure we show all questions on a single page
      const attemptUrlObj = new URL(latestAttemptUrl);
      attemptUrlObj.searchParams.set('showall', '1');
      const finalReviewUrl = attemptUrlObj.toString();
      
      console.log(`Fetching attempt review page: ${finalReviewUrl}`);
      
      // 4. Fetch the attempt review page
      const reviewResponse = await fetch(finalReviewUrl);
      if (!reviewResponse.ok) throw new Error(`HTTP error ${reviewResponse.status}`);
      const reviewHtml = await reviewResponse.text();
      const reviewDoc = parser.parseFromString(reviewHtml, 'text/html');
      
      // 5. Parse the questions and code solutions
      const questions = parseReviewPageQuestions(reviewDoc);
      console.log(`Successfully extracted ${questions.length} solutions for ${quiz.title}`);
      
      if (questions.length > 0) {
        state.results.push({
          quizId: quiz.id,
          quizTitle: quiz.title,
          section: quiz.section,
          url: quiz.url,
          reviewUrl: finalReviewUrl,
          questions: questions
        });
      }
    } catch (error) {
      console.error(`Error processing quiz ${quiz.title}:`, error);
      // Continue with next quiz
    }
    
    // Tiny delay to avoid hitting the Moodle server too fast
    await new Promise(resolve => setTimeout(resolve, 300));
  }
  
  // Complete the state
  state.status = 'complete';
  state.progress = 100;
  state.currentQuiz = '';
  isScraping = false;
  
  await updateState(state);
  broadcastComplete(state.results);
  console.log('Extraction complete! Results saved to storage.');
}

// Helpers for state and message broadcasting
function updateState(state) {
  return new Promise((resolve) => {
    chrome.storage.local.set({ moodle_extractor_state: state }, () => {
      resolve();
    });
  });
}

function broadcastProgress(progress, currentQuiz) {
  chrome.runtime.sendMessage({
    action: 'progressUpdate',
    progress: progress,
    currentQuiz: currentQuiz
  }).catch(() => {
    // Ignore error if popup is closed
  });
}

function broadcastComplete(results) {
  chrome.runtime.sendMessage({
    action: 'extractionComplete',
    results: results
  }).catch(() => {
    // Ignore error if popup is closed
  });
}
