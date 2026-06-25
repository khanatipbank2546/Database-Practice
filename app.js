/**
 * SQL Practice App Coordinator - English Version with Monaco Editor
 * Integrates SQL.js, coordinates UI states, evaluates code inputs.
 */

(function() {
  // Application State
  const state = {
    activeDifficulty: 'easy',
    activeDialect: 'sqlite',
    activeQuestionId: 1,
    hintsRevealed: 0,
    completedQuestions: {
      beginner: [],
      easy: [],
      medium: [],
      intermediate: [],
      hard: [],
      advanced: []
    },
    submissions: {}, // Format: { "easy-1": [ { code, status, timestamp } ] }
    SQL: null,
    editorInstance: null, // Monaco Editor Reference
    isConsoleCollapsed: true,
    activeUser: null,
    userList: [],
    
    activePlayground: false,
    playgroundDb: null,
    quizAnswers: {},
    quizSubmitted: false,
    activeDocTopicId: 'intro'
  };

  // DOM Elements
  const el = {
    dialectSelect: document.getElementById('dialectSelect'),
    difficultySelect: document.getElementById('difficultySelect'),
    progressText: document.getElementById('progressText'),
    progressBar: document.getElementById('progressBar'),
    questionSearch: document.getElementById('questionSearch'),
    questionList: document.getElementById('questionList'),
    
    // Description Tab
    problemId: document.getElementById('problemId'),
    problemTitle: document.getElementById('problemTitle'),
    problemDifficulty: document.getElementById('problemDifficulty'),
    problemTopic: document.getElementById('problemTopic'),
    problemDescription: document.getElementById('problemDescription'),
    schemaContainer: document.getElementById('schemaContainer'),
    
    // Solutions Tab
    solutionsTabButton: document.getElementById('solutionsTabButton'),
    hintsContainer: document.getElementById('hintsContainer'),
    solutionBlock: document.getElementById('solutionBlock'),
    solutionDialectLabel: document.getElementById('solutionDialectLabel'),
    solutionCode: document.getElementById('solutionCode'),
    solutionExplanation: document.getElementById('solutionExplanation'),
    hintPlaceholder: document.getElementById('hintPlaceholder'),
    hintCountText: document.getElementById('hintCountText'),
    
    // Submissions Tab
    submissionHistory: document.getElementById('submissionHistory'),
    
    // Split View
    leftPane: document.getElementById('leftPane'),
    rightPane: document.getElementById('rightPane'),
    splitResizer: document.getElementById('splitResizer'),
    
    // Editor Container
    monacoEditorContainer: document.getElementById('monacoEditorContainer'),
    
    // Console
    consoleContainer: document.getElementById('consoleContainer'),
    consoleHeader: document.getElementById('consoleHeader'),
    consoleToggleBtn: document.getElementById('consoleToggleBtn'),
    resultTabButton: document.getElementById('resultTabButton'),
    testcaseWrapper: document.getElementById('testcaseWrapper'),
    resultOutputContainer: document.getElementById('resultOutputContainer'),
    
    // Action Buttons
    btnGetHint: document.getElementById('btnGetHint'),
    btnRunCode: document.getElementById('btnRunCode'),
    btnSubmit: document.getElementById('btnSubmit'),
    
    // Success Modal
    successOverlay: document.getElementById('successOverlay'),
    successMessage: document.getElementById('successMessage'),
    btnOverlayClose: document.getElementById('btnOverlayClose'),
    btnNextQuestion: document.getElementById('btnNextQuestion'),

    // Login Overlay Elements
    loginOverlay: document.getElementById('loginOverlay'),
    profileSelect: document.getElementById('profileSelect'),
    newUsername: document.getElementById('newUsername'),
    btnLoginExisting: document.getElementById('btnLoginExisting'),
    btnRegisterUser: document.getElementById('btnRegisterUser'),
    existingProfilesGroup: document.getElementById('existingProfilesGroup'),
    headerUserName: document.getElementById('headerUserName'),
    btnSwitchUser: document.getElementById('btnSwitchUser'),
    descriptionTestcases: document.getElementById('descriptionTestcases')
  };

  // Initialize App
  function init() {
    loadUserList();
    setupEventListeners();
    setupSplitResizer();
    initializeSqlJsEngine();
    initializeMonacoEditor();
    
    // Initialize W3Schools docs sidebar
    renderDocsSidebar();
  }

  function initializeMonacoEditor() {
    require.config({ paths: { vs: 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.39.0/min/vs' } });
    require(['vs/editor/editor.main'], function() {
      // Register custom autocomplete provider for SQL
      monaco.languages.registerCompletionItemProvider('sql', {
        provideCompletionItems: function(model, position) {
          var word = model.getWordUntilPosition(position);
          var range = {
            startLineNumber: position.lineNumber,
            endLineNumber: position.lineNumber,
            startColumn: word.startColumn,
            endColumn: word.endColumn
          };
          
          var suggestions = [
            {
              label: 'LIMIT',
              kind: monaco.languages.CompletionItemKind.Keyword,
              insertText: 'LIMIT ${1:count}',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'SQLite/MySQL Limit',
              range: range
            },
            {
              label: 'OFFSET',
              kind: monaco.languages.CompletionItemKind.Keyword,
              insertText: 'OFFSET ${1:start}',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'SQLite/MySQL Offset',
              range: range
            },
            {
              label: 'FETCH FIRST',
              kind: monaco.languages.CompletionItemKind.Keyword,
              insertText: 'OFFSET ${1:0} ROWS FETCH FIRST ${2:10} ROWS ONLY',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'PostgreSQL Standard Pagination',
              range: range
            },
            {
              label: 'ON CONFLICT DO UPDATE',
              kind: monaco.languages.CompletionItemKind.Keyword,
              insertText: 'ON CONFLICT(${1:id}) DO UPDATE SET ${2:col} = EXCLUDED.${2:col}',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'PostgreSQL/SQLite Upsert',
              range: range
            },
            {
              label: 'ON CONFLICT DO NOTHING',
              kind: monaco.languages.CompletionItemKind.Keyword,
              insertText: 'ON CONFLICT(${1:id}) DO NOTHING',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'PostgreSQL/SQLite Ignore Conflict',
              range: range
            },
            {
              label: 'ON DUPLICATE KEY UPDATE',
              kind: monaco.languages.CompletionItemKind.Keyword,
              insertText: 'ON DUPLICATE KEY UPDATE ${1:col} = VALUES(${1:col})',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'MySQL Upsert',
              range: range
            },
            {
              label: 'ROW_NUMBER',
              kind: monaco.languages.CompletionItemKind.Function,
              insertText: 'ROW_NUMBER() OVER (PARTITION BY ${1:col} ORDER BY ${2:col} DESC)',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'Window row numbering ranking',
              range: range
            },
            {
              label: 'DENSE_RANK',
              kind: monaco.languages.CompletionItemKind.Function,
              insertText: 'DENSE_RANK() OVER (PARTITION BY ${1:col} ORDER BY ${2:col} DESC)',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'Window rank with no gaps',
              range: range
            },
            {
              label: 'RANK',
              kind: monaco.languages.CompletionItemKind.Function,
              insertText: 'RANK() OVER (PARTITION BY ${1:col} ORDER BY ${2:col} DESC)',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'Window rank with gaps',
              range: range
            },
            {
              label: 'LEAD',
              kind: monaco.languages.CompletionItemKind.Function,
              insertText: 'LEAD(${1:column}, ${2:1}) OVER (PARTITION BY ${3:col} ORDER BY ${4:col} ASC)',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'Fetch next row value',
              range: range
            },
            {
              label: 'LAG',
              kind: monaco.languages.CompletionItemKind.Function,
              insertText: 'LAG(${1:column}, ${2:1}) OVER (PARTITION BY ${3:col} ORDER BY ${4:col} ASC)',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'Fetch previous row value',
              range: range
            },
            {
              label: 'strftime',
              kind: monaco.languages.CompletionItemKind.Function,
              insertText: "strftime('%Y-%m-%d', ${1:date_col})",
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'SQLite date format string',
              range: range
            },
            {
              label: 'DATE_FORMAT',
              kind: monaco.languages.CompletionItemKind.Function,
              insertText: "DATE_FORMAT(${1:date_col}, '%Y-%m-%d')",
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'MySQL date format',
              range: range
            },
            {
              label: 'TO_CHAR',
              kind: monaco.languages.CompletionItemKind.Function,
              insertText: "TO_CHAR(${1:date_col}, 'YYYY-MM-DD')",
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'PostgreSQL date/char format',
              range: range
            },
            {
              label: 'COALESCE',
              kind: monaco.languages.CompletionItemKind.Function,
              insertText: "COALESCE(${1:val1}, ${2:fallback})",
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'Return first non-null argument',
              range: range
            },
            {
              label: 'CASE WHEN',
              kind: monaco.languages.CompletionItemKind.Keyword,
              insertText: "CASE WHEN ${1:condition} THEN ${2:result} ELSE ${3:fallback} END",
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'Conditional expression',
              range: range
            }
          ];
          return { suggestions: suggestions };
        }
      });

      state.editorInstance = monaco.editor.create(el.monacoEditorContainer, {
        value: '-- Write your SQL query here...\nSELECT * FROM customers;',
        language: 'sql',
        theme: 'vs-dark',
        automaticLayout: true,
        fontSize: 13.5,
        lineNumbers: 'on',
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        bracketPairColorization: { enabled: true },
        padding: { top: 12, bottom: 12 },
        scrollbar: {
          verticalScrollbarSize: 8,
          horizontalScrollbarSize: 8
        }
      });
      
      // Bind Ctrl + Enter (or Cmd + Enter) execution hotkey inside Monaco Editor
      state.editorInstance.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, function() {
        evaluateQuery(true); // Trigger Submit
      });

      console.log("Monaco Editor initialized successfully.");

      // Check active user profile session after Monaco is ready
      const savedActiveUser = localStorage.getItem('sql_practice_active_user');
      if (savedActiveUser) {
        loginAsUser(savedActiveUser);
      } else {
        showLoginModal();
      }
    });
  }

  // Load User List from localStorage
  function loadUserList() {
    const savedUsers = localStorage.getItem('sql_practice_users');
    if (savedUsers) {
      try {
        state.userList = JSON.parse(savedUsers);
      } catch (e) {
        state.userList = [];
      }
    } else {
      state.userList = [];
    }
  }

  // Show login overlay modal
  function showLoginModal() {
    el.loginOverlay.style.display = "flex";
    el.newUsername.value = "";
    
    if (state.userList.length > 0) {
      el.existingProfilesGroup.style.display = "block";
      el.profileSelect.innerHTML = "";
      state.userList.forEach(user => {
        const opt = document.createElement('option');
        opt.value = user;
        opt.textContent = user;
        el.profileSelect.appendChild(opt);
      });
    } else {
      el.existingProfilesGroup.style.display = "none";
    }
  }

  // Login action
  function loginAsUser(username) {
    username = username.trim();
    if (!username) return;
    
    state.activeUser = username;
    localStorage.setItem('sql_practice_active_user', username);
    
    // Add username to user list if not exists
    if (!state.userList.includes(username)) {
      state.userList.push(username);
      localStorage.setItem('sql_practice_users', JSON.stringify(state.userList));
    }
    
    el.headerUserName.textContent = username;
    el.loginOverlay.style.display = "none";
    
    // Load progress for current profile
    loadProgress();
    
    // Render list
    renderQuestionList();
    loadQuestion(1);
  }

  // Switch profiles
  function switchUser() {
    localStorage.removeItem('sql_practice_active_user');
    state.activeUser = null;
    loadUserList();
    showLoginModal();
  }

  // Load SQL.js WebAssembly
  function initializeSqlJsEngine() {
    const config = {
      locateFile: filename => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/${filename}`
    };
    
    initSqlJs(config).then(function(SQL) {
      state.SQL = SQL;
      console.log("SQL.js initialized successfully.");
      // Render testcase since database engine is ready
      renderTestcase();
    }).catch(err => {
      console.error("Failed to load SQL.js WASM:", err);
      alert("Failed to load the virtual database simulator. Please check your internet connection or reload the page.");
    });
  }

  // Load progress from localStorage scoped by activeUser
  function loadProgress() {
    if (!state.activeUser) return;

    const completedKey = `sql_practice_user_${state.activeUser}_completed`;
    const submissionsKey = `sql_practice_user_${state.activeUser}_submissions`;

    const savedCompleted = localStorage.getItem(completedKey);
    if (savedCompleted) {
      try {
        state.completedQuestions = JSON.parse(savedCompleted);
        
        // Ensure all 6 difficulty keys exist
        const difficulties = ['beginner', 'easy', 'medium', 'intermediate', 'hard', 'advanced'];
        difficulties.forEach(diff => {
          if (!state.completedQuestions[diff]) {
            state.completedQuestions[diff] = [];
          }
        });
      } catch (e) {
        state.completedQuestions = { beginner: [], easy: [], medium: [], intermediate: [], hard: [], advanced: [] };
      }
    } else {
      state.completedQuestions = { beginner: [], easy: [], medium: [], intermediate: [], hard: [], advanced: [] };
    }
    
    const savedSubmissions = localStorage.getItem(submissionsKey);
    if (savedSubmissions) {
      try {
        state.submissions = JSON.parse(savedSubmissions);
      } catch (e) {
        state.submissions = {};
      }
    } else {
      state.submissions = {};
    }
    
    updateProgressBar();
  }

  // Save progress to localStorage scoped by activeUser
  function saveProgress() {
    if (!state.activeUser) return;

    const completedKey = `sql_practice_user_${state.activeUser}_completed`;
    const submissionsKey = `sql_practice_user_${state.activeUser}_submissions`;

    localStorage.setItem(completedKey, JSON.stringify(state.completedQuestions));
    localStorage.setItem(submissionsKey, JSON.stringify(state.submissions));
    updateProgressBar();
  }

  // Update header progress bars
  function updateProgressBar() {
    const list = state.completedQuestions[state.activeDifficulty] || [];
    const count = list.length;
    el.progressText.textContent = `${count}/100`;
    el.progressBar.style.width = `${count}%`;
  }

  // Set up Event Listeners
  function setupEventListeners() {
    // Switch User Button
    el.btnSwitchUser.addEventListener('click', switchUser);

    // Profile Login buttons
    el.btnLoginExisting.addEventListener('click', function() {
      const selectedUser = el.profileSelect.value;
      if (selectedUser) {
        loginAsUser(selectedUser);
      }
    });

    el.btnRegisterUser.addEventListener('click', function() {
      const inputName = el.newUsername.value.trim();
      const cleanName = inputName.replace(/[^a-zA-Z0-9_]/g, ''); // alphanumeric and underscore
      if (!cleanName || cleanName.length < 2 || cleanName.length > 15) {
        alert("Please enter a username in English (A-Z, 0-9, or _) with length 2-15 characters.");
        return;
      }
      loginAsUser(cleanName);
    });

    // Difficulty select change
    el.difficultySelect.addEventListener('change', function(e) {
      state.activeDifficulty = e.target.value;
      updateProgressBar();
      renderQuestionList();
      loadQuestion(1);
      
      // If quiz tab is active, reload quiz
      if (document.getElementById('tab-quiz').classList.contains('active')) {
        renderQuizTab();
      }
    });

    // Dialect select change
    el.dialectSelect.addEventListener('change', function(e) {
      state.activeDialect = e.target.value;
      updateSolutionTab();
    });

    // Question Search
    el.questionSearch.addEventListener('input', function(e) {
      renderQuestionList(e.target.value.trim());
    });

    // Tab switcher (Left Pane)
    const tabs = document.querySelectorAll('.pane-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', function() {
        tabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        
        const targetId = this.getAttribute('data-tab');
        const panels = document.querySelectorAll('.left-pane .tab-panel');
        panels.forEach(p => p.classList.remove('active'));
        document.getElementById(targetId).classList.add('active');
        
        // Render quiz specifically if tab-quiz is chosen
        if (targetId === 'tab-quiz') {
          renderQuizTab();
        }
      });
    });

    // Tab switcher (Console)
    const consoleTabs = document.querySelectorAll('.console-tab');
    consoleTabs.forEach(tab => {
      tab.addEventListener('click', function(e) {
        e.stopPropagation(); // Avoid triggering console toggle
        consoleTabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        
        const targetId = this.getAttribute('data-console-tab');
        const panels = document.querySelectorAll('.console-content .console-panel');
        panels.forEach(p => p.classList.remove('active'));
        document.getElementById(targetId).classList.add('active');
        
        // Expand console if it was collapsed
        if (state.isConsoleCollapsed) {
          toggleConsole(false);
        }
      });
    });

    // Console Toggle Header Click
    el.consoleHeader.addEventListener('click', function() {
      toggleConsole(!state.isConsoleCollapsed);
    });

    // Button actions
    el.btnRunCode.addEventListener('click', () => evaluateQuery(false));
    el.btnSubmit.addEventListener('click', () => evaluateQuery(true));
    
    // Hint System
    el.btnGetHint.addEventListener('click', triggerNextHint);

    // Overlay buttons
    el.btnOverlayClose.addEventListener('click', function() {
      el.successOverlay.classList.remove('active');
    });

    el.btnNextQuestion.addEventListener('click', function() {
      el.successOverlay.classList.remove('active');
      const nextId = state.activeQuestionId + 1;
      if (nextId <= 100) {
        loadQuestion(nextId);
        // Highlight active question in sidebar
        const activeItem = document.querySelector(`.question-item[data-id="${nextId}"]`);
        if (activeItem) {
          document.querySelectorAll('.question-item').forEach(qi => qi.classList.remove('active'));
          activeItem.classList.add('active');
          activeItem.scrollIntoView({ block: 'nearest' });
        }
      } else {
        alert("You have completed all questions in this difficulty level!");
      }
    });

    // Quiz submit/reset buttons
    document.getElementById('btnSubmitQuiz').addEventListener('click', submitQuiz);
    document.getElementById('btnResetQuiz').addEventListener('click', renderQuizTab);

    // Backup & Restore progress buttons
    const btnBackup = document.getElementById('btnBackupProgress');
    if (btnBackup) btnBackup.addEventListener('click', backupProgress);

    const btnRestore = document.getElementById('btnRestoreProgress');
    const restoreInput = document.getElementById('restoreFileInput');
    if (btnRestore && restoreInput) {
      btnRestore.addEventListener('click', () => restoreInput.click());
      restoreInput.addEventListener('change', restoreProgress);
    }

    // Google Gmail Sign-in button
    const btnGoogleLogin = document.getElementById('btnGoogleLogin');
    if (btnGoogleLogin) btnGoogleLogin.addEventListener('click', handleGoogleLogin);

    // SQL Docs Search bar filter
    const docsSearch = document.getElementById('docsSearch');
    if (docsSearch) {
      docsSearch.addEventListener('input', function(e) {
        renderDocsSidebar(e.target.value);
      });
    }

    // SQL Docs Dialect selector
    const docsDialectSelect = document.getElementById('docsDialectSelect');
    if (docsDialectSelect) {
      docsDialectSelect.addEventListener('change', function() {
        if (state.activeDocTopicId) {
          loadDocsContent(state.activeDocTopicId);
        }
      });
    }
  }

  // Setup Resizable Split Screen
  function setupSplitResizer() {
    let isDragging = false;

    el.splitResizer.addEventListener('mousedown', function(e) {
      isDragging = true;
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    });

    document.addEventListener('mousemove', function(e) {
      if (!isDragging) return;
      
      const containerWidth = document.querySelector('.main-content').offsetWidth;
      const leftPaneWidth = e.clientX - el.splitResizer.offsetWidth / 2;
      
      if (leftPaneWidth > 200 && leftPaneWidth < containerWidth - 200) {
        const percentage = (leftPaneWidth / containerWidth) * 100;
        el.leftPane.style.flex = `0 0 ${percentage}%`;
        el.rightPane.style.flex = `0 0 ${100 - percentage}%`;
      }
    });

    document.addEventListener('mouseup', function() {
      if (isDragging) {
        isDragging = false;
        document.body.style.cursor = 'default';
        document.body.style.userSelect = 'auto';
      }
    });
  }

  // Toggle bottom console panel
  function toggleConsole(collapseState) {
    state.isConsoleCollapsed = collapseState;
    if (collapseState) {
      el.consoleContainer.classList.add('collapsed');
      el.consoleToggleBtn.innerHTML = '<i class="fa-solid fa-chevron-up"></i>';
    } else {
      el.consoleContainer.classList.remove('collapsed');
      el.consoleToggleBtn.innerHTML = '<i class="fa-solid fa-chevron-down"></i>';
    }
  }

  // Render Sidebar Question List
  function renderQuestionList(filterQuery = "") {
    el.questionList.innerHTML = "";
    
    for (let i = 1; i <= 100; i++) {
      const q = SQLPracticeQuestions.getQuestion(state.activeDifficulty, i);
      if (!q) continue;

      // Filter matches
      if (filterQuery) {
        const qTitleLower = q.title.toLowerCase();
        const topicLower = q.topic.toLowerCase();
        const filterLower = filterQuery.toLowerCase();
        if (!qTitleLower.includes(filterLower) && !topicLower.includes(filterLower) && !String(i).includes(filterLower)) {
          continue;
        }
      }

      const completedList = state.completedQuestions[state.activeDifficulty] || [];
      const isCompleted = completedList.includes(i);
      
      const item = document.createElement('div');
      item.className = `question-item ${i === state.activeQuestionId ? 'active' : ''}`;
      item.setAttribute('data-id', i);
      
      item.innerHTML = `
        <div class="question-item-info">
          <span class="question-status ${isCompleted ? 'status-completed' : 'status-unsolved'}">
            ${isCompleted ? '<i class="fa-solid fa-check"></i>' : ''}
          </span>
          <span class="question-title-text">${i}. ${q.title.replace(/\[System Question #\d+\] /, "")}</span>
        </div>
        <span class="difficulty-badge diff-${q.difficulty}">${q.difficulty.toUpperCase()}</span>
      `;

      item.addEventListener('click', function() {
        document.querySelectorAll('.question-item').forEach(qi => qi.classList.remove('active'));
        this.classList.add('active');
        loadQuestion(i);
      });

      el.questionList.appendChild(item);
    }

    if (el.questionList.children.length === 0) {
      el.questionList.innerHTML = `<div class="console-empty-state"><p>No questions matched your search.</p></div>`;
    }
  }

  // Load question data
  function loadQuestion(id) {
    // Automatically exit playground mode when loading a standard question
    state.activePlayground = false;
    if (state.playgroundDb) {
      state.playgroundDb.close();
      state.playgroundDb = null;
    }

    state.activeQuestionId = id;
    state.hintsRevealed = 0;
    
    const q = SQLPracticeQuestions.getQuestion(state.activeDifficulty, id);
    if (!q) return;

    // Load problem metadata & description
    el.problemId.textContent = `#${id}`;
    el.problemTitle.textContent = q.title.replace(/\[System Question #\d+\] /, "");
    el.problemDifficulty.textContent = q.difficulty.toUpperCase();
    el.problemDifficulty.className = `difficulty-badge diff-${q.difficulty}`;
    el.problemTopic.textContent = q.topic;
    el.problemDescription.innerHTML = q.description.replace(/\n/g, '<br>');

    // Load template/default code in editor
    let templateSQL = `-- Write your SQL query for Question ${id} (${state.activeDifficulty.toUpperCase()}) here...\n`;
    if (q.schemas && q.schemas.length > 0) {
      const match = q.schemas[0].match(/CREATE TABLE (\w+)/);
      if (match) {
        templateSQL += `SELECT * FROM ${match[1]} LIMIT 5;`;
      } else {
        templateSQL += "SELECT * FROM ";
      }
    }
    
    // Set Monaco Editor content if it exists
    if (state.editorInstance) {
      state.editorInstance.setValue(templateSQL);
    }

    // Render database schemas
    renderSchemaView(q);

    // Hints & solutions resetting
    resetSolutionTabs();
    
    // Render testcase inputs
    renderTestcase();
    
    // Render submission history
    renderSubmissions();
    
    // Auto collapse console on new question
    toggleConsole(true);
    // Switch left tabs back to Description
    document.querySelector('.pane-tab[data-tab="tab-description"]').click();
  }

  // Render Schema Cards
  function renderSchemaView(q) {
    el.schemaContainer.innerHTML = "";
    
    q.schemas.forEach(schemaSql => {
      // Parse table name
      const tableMatch = schemaSql.match(/CREATE TABLE (\w+)\s*\(([\s\S]*?)\);/i);
      if (!tableMatch) return;
      
      const tableName = tableMatch[1];
      const colsRaw = tableMatch[2].split(',');

      const card = document.createElement('div');
      card.className = "schema-card";
      
      let rowsHTML = "";
      colsRaw.forEach(col => {
        const parts = col.trim().split(/\s+/);
        if (parts.length < 2) return;
        const colName = parts[0];
        const colType = parts[1].replace(/[\(\)\d]/g, ''); // strip length definitions
        const isPk = col.toUpperCase().includes('PRIMARY KEY');
        
        rowsHTML += `
          <tr>
            <td class="${isPk ? 'col-pk' : ''}">${colName} ${isPk ? '<i class="fa-solid fa-key" style="font-size:0.7rem;"></i>' : ''}</td>
            <td class="col-type">${colType.toLowerCase()}</td>
            <td style="color: var(--text-muted);">${isPk ? 'Primary Key' : ''}</td>
          </tr>
        `;
      });

      card.innerHTML = `
        <div class="schema-card-header">
          <span><i class="fa-solid fa-table"></i> ${tableName}</span>
        </div>
        <table class="schema-table">
          <thead>
            <tr>
              <th>Column</th>
              <th>Type</th>
              <th>Key/Constraint</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHTML}
          </tbody>
        </table>
      `;

      el.schemaContainer.appendChild(card);
    });
  }

  // Render inputs testcase
  function renderTestcase() {
    el.testcaseWrapper.innerHTML = "";
    el.descriptionTestcases.innerHTML = "";
    if (!state.SQL) {
      el.testcaseWrapper.innerHTML = `<div class="console-empty-state"><p><i class="fa-solid fa-spinner fa-spin"></i> Loading database engine...</p></div>`;
      el.descriptionTestcases.innerHTML = `<div class="console-empty-state"><p><i class="fa-solid fa-spinner fa-spin"></i> Loading question databases...</p></div>`;
      return;
    }

    const q = SQLPracticeQuestions.getQuestion(state.activeDifficulty, state.activeQuestionId);
    if (!q) return;

    try {
      // Create a temporary database to read the sample seed records and run the expected output
      const tempDb = new state.SQL.Database();
      registerCustomFunctions(tempDb);
      q.schemas.forEach(sql => tempDb.run(sql));
      q.inserts.forEach(sql => tempDb.run(sql));

      // 1. Render Sample Data tables
      q.schemas.forEach(schemaSql => {
        const tableMatch = schemaSql.match(/CREATE TABLE (\w+)/i);
        if (!tableMatch) return;
        const tableName = tableMatch[1];

        // Fetch sample rows
        const res = tempDb.exec(`SELECT * FROM ${tableName}`);
        if (res.length === 0) return;

        const columns = res[0].columns;
        const values = res[0].values;

        // Render function helper
        function makeTableWrapper(isForDescription = false) {
          const tableWrapper = document.createElement('div');
          tableWrapper.className = "sample-data-container";
          tableWrapper.style.margin = isForDescription ? "0" : "";
          
          let headerRow = columns.map(c => `<th>${c}</th>`).join('');
          let bodyRows = values.map(row => {
            return `<tr>${row.map(val => `<td>${val === null ? 'NULL' : val}</td>`).join('')}</tr>`;
          }).join('');

          tableWrapper.innerHTML = `
            <div class="sample-data-title"><i class="fa-solid fa-table"></i> ${isForDescription ? 'Sample Data Table' : 'Sample Data'}: <strong>${tableName}</strong></div>
            <div class="sample-table-wrapper">
              <table class="sample-table">
                <thead>
                  <tr>${headerRow}</tr>
                </thead>
                <tbody>
                  ${bodyRows}
                </tbody>
              </table>
            </div>
          `;
          return tableWrapper;
        }

        el.testcaseWrapper.appendChild(makeTableWrapper(false));
        el.descriptionTestcases.appendChild(makeTableWrapper(true));
      });

      // 2. Render Expected Output table (only inside el.descriptionTestcases)
      try {
        const expectedRes = tempDb.exec(q.expectedQuery);
        if (expectedRes.length > 0) {
          const expCols = expectedRes[0].columns;
          const expVals = expectedRes[0].values;

          const expWrapper = document.createElement('div');
          expWrapper.className = "sample-data-container";
          expWrapper.style.margin = "0";
          expWrapper.style.border = "1px solid var(--color-success)";
          expWrapper.style.background = "rgba(44, 187, 93, 0.03)";
          
          let headerRow = expCols.map(c => `<th>${c}</th>`).join('');
          let bodyRows = expVals.map(row => {
            return `<tr>${row.map(val => `<td>${val === null ? 'NULL' : val}</td>`).join('')}</tr>`;
          }).join('');

          expWrapper.innerHTML = `
            <div class="sample-data-title" style="color: var(--color-success);">
              <i class="fa-solid fa-square-poll-vertical"></i> Expected Output:
            </div>
            <div class="sample-table-wrapper">
              <table class="sample-table">
                <thead>
                  <tr>${headerRow}</tr>
                </thead>
                <tbody>
                  ${bodyRows}
                </tbody>
              </table>
            </div>
          `;
          el.descriptionTestcases.appendChild(expWrapper);
        }
      } catch (e) {
        console.error("Error executing expected query for description testcases:", e);
      }
      
      tempDb.close();

    } catch (e) {
      console.error("Testcase rendering error", e);
      el.testcaseWrapper.innerHTML = `<div class="console-empty-state"><p>Failed to load sample data: ${e.message}</p></div>`;
      el.descriptionTestcases.innerHTML = `<div class="console-empty-state"><p>Failed to load sample data: ${e.message}</p></div>`;
    }
  }

  // Hints system triggers
  function resetSolutionTabs() {
    el.hintPlaceholder.style.display = "flex";
    el.solutionBlock.style.display = "none";
    el.hintsContainer.innerHTML = "";
    el.hintCountText.textContent = `0/3`;
  }

  // Hints progressive triggers
  function triggerNextHint() {
    const q = SQLPracticeQuestions.getQuestion(state.activeDifficulty, state.activeQuestionId);
    if (!q) return;

    // Switch tab to Solutions
    el.solutionsTabButton.click();
    el.hintPlaceholder.style.display = "none";

    if (state.hintsRevealed < q.hints.length) {
      state.hintsRevealed++;
      
      const newHint = document.createElement('div');
      newHint.className = "hint-box";
      newHint.innerHTML = `
        <div class="hint-box-header">
          <i class="fa-regular fa-lightbulb"></i> Hint #${state.hintsRevealed}
        </div>
        <div>${q.hints[state.hintsRevealed - 1]}</div>
      `;
      el.hintsContainer.appendChild(newHint);
      
      el.hintsContainer.scrollTop = el.hintsContainer.scrollHeight;
    } else if (state.hintsRevealed === q.hints.length) {
      state.hintsRevealed++; // 4
      el.solutionBlock.style.display = "block";
      updateSolutionTab();
      
      const solMsg = document.createElement('div');
      solMsg.className = "hint-box";
      solMsg.style.borderColor = "var(--color-success)";
      solMsg.innerHTML = `
        <div class="hint-box-header" style="color: var(--color-success);">
          <i class="fa-solid fa-circle-check"></i> Solution Revealed
        </div>
        <div>The solution code is now displayed below for your reference.</div>
      `;
      el.hintsContainer.appendChild(solMsg);
      
      el.hintsContainer.scrollTop = el.hintsContainer.scrollHeight;
    }

    const count = Math.min(state.hintsRevealed, 3);
    el.hintCountText.textContent = `${count}/3`;
  }

  // Update Solutions blocks depending on Dialect
  function updateSolutionTab() {
    const q = SQLPracticeQuestions.getQuestion(state.activeDifficulty, state.activeQuestionId);
    if (!q || state.hintsRevealed <= q.hints.length) return;

    const dialect = state.activeDialect;
    const dialectNames = {
      sqlite: 'SQLite',
      mysql: 'MySQL',
      postgresql: 'PostgreSQL'
    };

    el.solutionDialectLabel.textContent = `${dialectNames[dialect]} Solution:`;
    
    const code = q.solutions[dialect] || q.solutions.sqlite;
    el.solutionCode.innerHTML = highlightSQL(code);
    el.solutionExplanation.innerHTML = q.solutions.explanation.replace(/\n/g, '<br>');
  }

  // Render Submissions Tab
  function renderSubmissions() {
    el.submissionHistory.innerHTML = "";
    const key = `${state.activeDifficulty}-${state.activeQuestionId}`;
    const list = state.submissions[key] || [];

    if (list.length === 0) {
      el.submissionHistory.innerHTML = `
        <div class="console-empty-state">
          <i class="fa-solid fa-clock-rotate-left"></i>
          <p>No submission history for this question.</p>
        </div>
      `;
      return;
    }

    list.slice().reverse().forEach(sub => {
      const isAccepted = sub.status === "Accepted";
      
      const item = document.createElement('div');
      item.className = "history-item";
      item.innerHTML = `
        <div class="history-meta">
          <span style="font-weight:600; color: ${isAccepted ? 'var(--color-success)' : 'var(--color-error)'};">
            ${sub.status}
          </span>
          <span class="history-time">${sub.timestamp}</span>
        </div>
        <button class="btn btn-secondary btn-copy-history" style="font-size:0.75rem; padding: 4px 8px;">
          Use Code
        </button>
      `;

      item.querySelector('.btn-copy-history').addEventListener('click', function() {
        if (state.editorInstance) {
          state.editorInstance.setValue(sub.code);
        }
        alert("Code copied to editor.");
      });

      el.submissionHistory.appendChild(item);
    });
  }

  // SQLite execution and comparison
  function evaluateQuery(isSubmit = false) {
    if (!state.SQL) {
      alert("The database engine is still loading, please wait...");
      return;
    }

    const userCode = state.editorInstance ? state.editorInstance.getValue().trim() : '';
    if (!userCode) {
      alert("Please write your SQL query in the editor.");
      return;
    }

    // Toggle console view
    toggleConsole(false);
    el.resultTabButton.click();
    el.resultOutputContainer.innerHTML = `<div class="console-empty-state"><i class="fa-solid fa-spinner fa-spin"></i> Running your query...</div>`;

    if (state.activePlayground) {
      executePlaygroundQuery(userCode);
      return;
    }

    const q = SQLPracticeQuestions.getQuestion(state.activeDifficulty, state.activeQuestionId);
    if (!q) return;

    let db;
    try {
      // 1. Initialize SQLite Database
      db = new state.SQL.Database();
      registerCustomFunctions(db);
      
      // 2. Build structures & seed data
      q.schemas.forEach(sql => db.run(sql));
      q.inserts.forEach(sql => db.run(sql));
      
      // 3. Execute reference solution
      let expectedColumns = [];
      let expectedRows = [];
      try {
        const expectedRes = db.exec(q.expectedQuery);
        if (expectedRes.length > 0) {
          expectedColumns = expectedRes[0].columns;
          expectedRows = expectedRes[0].values;
        }
      } catch (e) {
        console.error("Reference solution syntax error:", e);
      }

      // 4. Execute user solution
      let userColumns = [];
      let userRows = [];
      let executionError = null;

      try {
        const userRes = db.exec(userCode);
        if (userRes.length > 0) {
          userColumns = userRes[0].columns;
          userRows = userRes[0].values;
        }
      } catch (e) {
        executionError = e.message;
      }

      // 5. Build output results UI
      if (executionError) {
        renderResultUI("Runtime Error", executionError, null, null, expectedColumns, expectedRows);
        saveSubmissionRecord(userCode, "Runtime Error", isSubmit);
      } else {
        const checkResult = compareResultSets(userColumns, userRows, expectedColumns, expectedRows);
        
        if (checkResult.correct) {
          renderResultUI("Accepted", null, userColumns, userRows, expectedColumns, expectedRows);
          saveSubmissionRecord(userCode, "Accepted", isSubmit);
          
          if (isSubmit) {
            const completedList = state.completedQuestions[state.activeDifficulty];
            if (!completedList.includes(state.activeQuestionId)) {
              completedList.push(state.activeQuestionId);
              saveProgress();
              renderQuestionList();
            }
            
            setTimeout(() => {
              el.successMessage.textContent = `Congratulations! Your solution for Question #${state.activeQuestionId} is correct.`;
              el.successOverlay.classList.add('active');
            }, 300);
          }
        } else {
          renderResultUI("Wrong Answer", checkResult.reason, userColumns, userRows, expectedColumns, expectedRows);
          saveSubmissionRecord(userCode, "Wrong Answer", isSubmit);
        }
      }

    } catch (e) {
      renderResultUI("Runtime Error", e.message, null, null, [], []);
      saveSubmissionRecord(userCode, "Runtime Error", isSubmit);
    } finally {
      if (db) db.close();
    }
  }

  // Canonical Result set Comparison
  function compareResultSets(userCols, userRows, expCols, expRows) {
    if (userCols.length !== expCols.length) {
      return { correct: false, reason: `Column count mismatch (User: ${userCols.length}, Expected: ${expCols.length})` };
    }

    const userColsLower = userCols.map(c => c.toLowerCase());
    const expColsLower = expCols.map(c => c.toLowerCase());
    for (let i = 0; i < expColsLower.length; i++) {
      if (userColsLower[i] !== expColsLower[i]) {
        return { correct: false, reason: `Column name mismatch at index ${i+1} (User: "${userCols[i]}", Expected: "${expCols[i]}")` };
      }
    }

    if (userRows.length !== expRows.length) {
      return { correct: false, reason: `Row count mismatch (User: ${userRows.length}, Expected: ${expRows.length})` };
    }

    for (let r = 0; r < expRows.length; r++) {
      for (let c = 0; c < expCols.length; c++) {
        const uVal = userRows[r][c];
        const eVal = expRows[r][c];
        
        if (String(uVal) !== String(eVal)) {
          return { 
            correct: false, 
            reason: `Value mismatch at row ${r+1}, column "${expCols[c]}" (User: "${uVal}", Expected: "${eVal}")` 
          };
        }
      }
    }

    return { correct: true };
  }

  // Save Submission
  function saveSubmissionRecord(code, status, isSubmit) {
    if (!isSubmit) return;
    
    const key = `${state.activeDifficulty}-${state.activeQuestionId}`;
    if (!state.submissions[key]) {
      state.submissions[key] = [];
    }

    const timestamp = new Date().toLocaleString('en-US');
    state.submissions[key].push({
      code: code,
      status: status,
      timestamp: timestamp
    });

    saveProgress();
    renderSubmissions();
  }

  // Render results container
  function renderResultUI(status, errorMsg, userCols, userRows, expCols, expRows) {
    const isAccepted = status === "Accepted";
    
    let html = `
      <div class="status-header-box">
        <span class="status-badge-result ${isAccepted ? 'result-accepted' : 'result-failed'}">
          <i class="${isAccepted ? 'fa-solid fa-circle-check' : 'fa-solid fa-triangle-exclamation'}"></i> ${status}
        </span>
        ${errorMsg ? `<span style="font-size: 0.85rem; color: var(--color-error); font-weight: 500;">${errorMsg}</span>` : ''}
      </div>
    `;

    if (status === "Runtime Error") {
      html += `
        <div class="error-output-box">${errorMsg || "Syntax Error: Please check your query variables or table joins."}</div>
      `;
    } else {
      let userHeaders = userCols.map(c => `<th>${c}</th>`).join('');
      let userBody = userRows.map(row => {
        return `<tr>${row.map(val => `<td>${val === null ? 'NULL' : val}</td>`).join('')}</tr>`;
      }).join('');

      let expHeaders = expCols.map(c => `<th>${c}</th>`).join('');
      let expBody = expRows.map(row => {
        return `<tr>${row.map(val => `<td>${val === null ? 'NULL' : val}</td>`).join('')}</tr>`;
      }).join('');

      html += `
        <div class="comparison-grid">
          <div>
            <div class="comparison-column-title">User Output:</div>
            <div class="db-output-table-wrapper">
              <table class="db-output-table">
                <thead><tr>${userHeaders}</tr></thead>
                <tbody>${userBody}</tbody>
              </table>
            </div>
          </div>
          <div>
            <div class="comparison-column-title">Expected Output:</div>
            <div class="db-output-table-wrapper">
              <table class="db-output-table">
                <thead><tr>${expHeaders}</tr></thead>
                <tbody>${expBody}</tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    }

    el.resultOutputContainer.innerHTML = html;
  }

  // Register custom JS functions inside SQLite database engine to emulate MySQL and PostgreSQL functions
  function registerCustomFunctions(db) {
    if (!db) return;

    // CONCAT(str1, str2, ...)
    db.create_function("CONCAT", (...args) => {
      if (args.some(arg => arg === null)) return null;
      return args.join('');
    });

    // DATE_FORMAT(date, format)
    db.create_function("DATE_FORMAT", (dateStr, formatStr) => {
      if (!dateStr || !formatStr) return null;
      const datePart = String(dateStr).split(' ')[0]; // get only YYYY-MM-DD
      const parts = datePart.split('-');
      if (parts.length === 3) {
        const [year, month, day] = parts;
        return formatStr
          .replace(/%Y/g, year)
          .replace(/%m/g, month)
          .replace(/%d/g, day);
      }
      // Fallback using Date object
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return formatStr
        .replace(/%Y/g, year)
        .replace(/%m/g, month)
        .replace(/%d/g, day);
    });

    // TO_CHAR(date, format)
    db.create_function("TO_CHAR", (val, formatStr) => {
      if (!val || !formatStr) return null;
      const datePart = String(val).split(' ')[0];
      const parts = datePart.split('-');
      if (parts.length === 3) {
        const [year, month, day] = parts;
        return formatStr
          .replace(/YYYY/g, year)
          .replace(/MM/g, month)
          .replace(/DD/g, day);
      }
      // Fallback using Date object
      const d = new Date(val);
      if (isNaN(d.getTime())) return val;
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return formatStr
        .replace(/YYYY/g, year)
        .replace(/MM/g, month)
        .replace(/DD/g, day);
    });
  }

  // W3Schools Documentations Sidebar setup
  function renderDocsSidebar(filterQuery = "") {
    const sidebar = document.getElementById('docsSidebar');
    if (!sidebar) return;

    sidebar.innerHTML = "";
    const query = filterQuery.toLowerCase().trim();

    const filteredTopics = SQLPracticeDocs.topics.filter(topic => {
      if (!query) return true;
      if (topic.title.toLowerCase().includes(query)) return true;
      const content = SQLPracticeDocs.content[topic.id];
      if (content && (content.title.toLowerCase().includes(query) || content.desc.toLowerCase().includes(query))) {
        return true;
      }
      return false;
    });

    if (filteredTopics.length === 0) {
      sidebar.innerHTML = `<div style="padding:15px; color:var(--text-muted); font-size:0.8rem;">No results found</div>`;
      return;
    }

    let basicsHeader = false;
    let managementHeader = false;
    let joinsHeader = false;
    let aggregatesHeader = false;
    let functionsHeader = false;
    let advancedHeader = false;

    filteredTopics.forEach((topic) => {
      const idx = SQLPracticeDocs.topics.findIndex(t => t.id === topic.id);

      if (!query) {
        if (idx < 8 && !basicsHeader) {
          const h = document.createElement('div');
          h.className = 'docs-sidebar-header';
          h.textContent = 'SQL Basics';
          sidebar.appendChild(h);
          basicsHeader = true;
        } else if (idx >= 8 && idx < 16 && !managementHeader) {
          const h = document.createElement('div');
          h.className = 'docs-sidebar-header';
          h.textContent = 'SQL Operations';
          sidebar.appendChild(h);
          managementHeader = true;
        } else if (idx >= 16 && idx < 20 && !joinsHeader) {
          const h = document.createElement('div');
          h.className = 'docs-sidebar-header';
          h.textContent = 'SQL Joins';
          sidebar.appendChild(h);
          joinsHeader = true;
        } else if (idx >= 20 && idx < 26 && !aggregatesHeader) {
          const h = document.createElement('div');
          h.className = 'docs-sidebar-header';
          h.textContent = 'SQL Aggregation';
          sidebar.appendChild(h);
          aggregatesHeader = true;
        } else if (idx >= 26 && idx < 33 && !functionsHeader) {
          const h = document.createElement('div');
          h.className = 'docs-sidebar-header';
          h.textContent = 'SQL Functions';
          sidebar.appendChild(h);
          functionsHeader = true;
        } else if (idx >= 33 && !advancedHeader) {
          const h = document.createElement('div');
          h.className = 'docs-sidebar-header';
          h.textContent = 'SQL Advanced & Schema';
          sidebar.appendChild(h);
          advancedHeader = true;
        }
      }

      const item = document.createElement('div');
      item.className = 'docs-sidebar-item';
      item.setAttribute('data-id', topic.id);
      item.textContent = topic.title;

      if (state.activeDocTopicId === topic.id) {
        item.classList.add('active');
      }

      item.addEventListener('click', function() {
        document.querySelectorAll('.docs-sidebar-item').forEach(el => el.classList.remove('active'));
        this.classList.add('active');
        state.activeDocTopicId = topic.id;
        loadDocsContent(topic.id);
      });

      sidebar.appendChild(item);
    });

    // If activeDocTopicId is not in the filtered list, load the first filtered one
    const activeExists = filteredTopics.some(t => t.id === state.activeDocTopicId);
    if (!activeExists && filteredTopics.length > 0) {
      const firstItem = sidebar.querySelector('.docs-sidebar-item');
      if (firstItem) firstItem.click();
    } else if (activeExists) {
      const activeItem = sidebar.querySelector(`.docs-sidebar-item[data-id="${state.activeDocTopicId}"]`);
      if (activeItem) activeItem.classList.add('active');
    }
  }

  // Run the runnable SQL query on a seeded sandbox DB and render the result as an HTML table
  function runAndRenderDocQuery(query) {
    if (!state.SQL) {
      return `<div style="color: var(--text-muted); font-size: 0.8rem; padding: 10px;"><i class="fa-solid fa-spinner fa-spin"></i> Loading database engine...</div>`;
    }
    
    try {
      const db = loadPlaygroundDatabase();
      const res = db.exec(query);
      db.close();
      
      if (res.length === 0) {
        return `<div style="color: var(--color-success); font-size: 0.8rem; padding: 10px;"><i class="fa-solid fa-circle-check"></i> Command executed successfully (no rows returned).</div>`;
      }
      
      const columns = res[0].columns;
      const values = res[0].values;
      
      const headerRow = columns.map(c => `<th>${c}</th>`).join('');
      const bodyRows = values.map(row => {
        return `<tr>${row.map(val => `<td>${val === null ? 'NULL' : val}</td>`).join('')}</tr>`;
      }).join('');
      
      return `
        <table class="sample-table" style="width: 100%; font-size: 0.75rem; margin: 0;">
          <thead><tr>${headerRow}</tr></thead>
          <tbody>${bodyRows}</tbody>
        </table>
      `;
    } catch (e) {
      return `<div style="color: var(--color-error); font-size: 0.8rem; padding: 10px; font-family: monospace; background: rgba(239, 71, 111, 0.05); border: 1px solid rgba(239, 71, 111, 0.15); border-radius: 4px;"><i class="fa-solid fa-triangle-exclamation"></i> Error: ${e.message}</div>`;
    }
  }

  // Load Content for active Docs topic
  function loadDocsContent(topicId) {
    const contentPane = document.getElementById('docsContentPane');
    if (!contentPane) return;

    const doc = SQLPracticeDocs.content[topicId];
    if (!doc) {
      contentPane.innerHTML = "<p>Documentation not found.</p>";
      return;
    }

    const docsDialectSelect = document.getElementById('docsDialectSelect');
    const dialect = docsDialectSelect ? docsDialectSelect.value : 'sqlite';

    // Retrieve dialect-specific properties
    let syntaxStr = "";
    let exampleStr = "";
    let runnableStr = "";

    if (typeof doc.syntax === 'string') {
      syntaxStr = doc.syntax;
    } else if (doc.syntax && doc.syntax[dialect]) {
      syntaxStr = doc.syntax[dialect];
    } else if (doc.syntax) {
      syntaxStr = doc.syntax.sqlite || "";
    }

    if (typeof doc.example === 'string') {
      exampleStr = doc.example;
    } else if (doc.example && doc.example[dialect]) {
      exampleStr = doc.example[dialect];
    } else if (doc.example) {
      exampleStr = doc.example.sqlite || "";
    }

    if (typeof doc.runnable === 'string') {
      runnableStr = doc.runnable;
    } else if (doc.runnable && doc.runnable[dialect]) {
      runnableStr = doc.runnable[dialect];
    } else if (doc.runnable) {
      runnableStr = doc.runnable.sqlite || exampleStr;
    } else {
      runnableStr = exampleStr;
    }

    contentPane.innerHTML = `
      <h2>${doc.title}</h2>
      <p>${doc.desc}</p>
      
      ${doc.mockTables ? `
      <div class="docs-section-header">
        <i class="fa-solid fa-table"></i> Example Tables & Mock Data
      </div>
      <div class="w3-mock-tables" style="margin-bottom: 20px;">
        ${doc.mockTables}
      </div>
      ` : ''}
      
      <div class="docs-section-header">
        <i class="fa-solid fa-code"></i> Syntax (${dialect.toUpperCase()})
      </div>
      <div class="w3-example-code" style="color: var(--text-main); font-size: 0.8rem; padding: 12px; margin-bottom: 20px;">${highlightSQL(syntaxStr)}</div>
      
      <div class="w3-example-box" style="margin-bottom: 20px;">
        <div class="w3-example-title">Example Query (${dialect.toUpperCase()})</div>
        <div class="w3-example-code" style="margin-bottom: 15px;">${highlightSQL(exampleStr)}</div>
        
        <div class="docs-section-header" style="font-size: 0.85rem; margin-top: 15px; padding-top: 15px; border-top: 1px solid var(--border-color); margin-bottom: 8px;">
          <i class="fa-solid fa-table-list"></i> Query Output (Run Result)
        </div>
        <div class="doc-query-result-wrapper" style="overflow-y: auto;">
          ${runAndRenderDocQuery(runnableStr)}
        </div>
      </div>

      <div class="docs-section-header">
        <i class="fa-solid fa-circle-info"></i> Dialect Comparison & Details
      </div>
      <div class="dialect-comparison-details" style="margin-top: 10px;">
        ${doc.dialectNotes || ""}
      </div>
    `;
  }

  // Trigger Playground Mode with a specific query
  function triggerPlayground(query) {
    state.activePlayground = true;

    if (state.playgroundDb) {
      state.playgroundDb.close();
    }
    state.playgroundDb = loadPlaygroundDatabase();

    if (state.editorInstance) {
      state.editorInstance.setValue(query);
    }

    renderPlaygroundInfo();
    evaluateQuery(false);
  }

  // Load and seed sandbox playground database
  function loadPlaygroundDatabase() {
    const db = new state.SQL.Database();
    registerCustomFunctions(db);
    db.run(`
      CREATE TABLE customers (
        customer_id INTEGER PRIMARY KEY,
        customer_name VARCHAR(100),
        contact_name VARCHAR(100),
        country VARCHAR(50)
      );
    `);
    db.run(`
      CREATE TABLE orders (
        order_id INTEGER PRIMARY KEY,
        customer_id INTEGER,
        order_date DATE,
        total_amount DECIMAL(10, 2)
      );
    `);
    db.run(`
      CREATE TABLE products (
        product_id INTEGER PRIMARY KEY,
        product_name VARCHAR(100),
        price DECIMAL(10, 2),
        stock INTEGER
      );
    `);

    db.run(`
      INSERT INTO customers VALUES 
      (1, 'Alfreds Futterkiste', 'Maria Anders', 'Germany'),
      (2, 'Ana Trujillo Emparedados', 'Ana Trujillo', 'Mexico'),
      (3, 'Antonio Moreno Taquería', 'Antonio Moreno', 'Mexico'),
      (4, 'Around the Horn', 'Thomas Hardy', 'UK'),
      (5, 'Berglunds snabbköp', 'Christina Berglund', 'Sweden');
    `);
    db.run(`
      INSERT INTO orders VALUES 
      (10248, 1, '2026-07-04', 440.00),
      (10249, 3, '2026-07-05', 1863.40),
      (10250, 4, '2026-07-08', 155.00);
    `);
    db.run(`
      INSERT INTO products VALUES 
      (1, 'Chais', 18.00, 39),
      (2, 'Chang', 19.00, 17),
      (3, 'Aniseed Syrup', 10.00, 13);
    `);

    return db;
  }

  // Render Playground schemas and banner inside Description view
  function renderPlaygroundInfo() {
    document.querySelector('.pane-tab[data-tab="tab-description"]').click();
    
    el.problemId.textContent = "PLAYGROUND";
    el.problemTitle.textContent = "SQL Interactive Sandbox";
    el.problemDifficulty.textContent = "PLAYGROUND";
    el.problemDifficulty.className = "difficulty-badge diff-easy";
    el.problemDifficulty.style.backgroundColor = "rgba(4, 170, 109, 0.15)";
    el.problemDifficulty.style.color = "#04db8d";
    el.problemTopic.textContent = "SQL Playground Sandbox";
    
    el.problemDescription.innerHTML = `
      <div class="playground-banner">
        <span><i class="fa-solid fa-circle-play"></i> <strong>Playground Active</strong>: Querying W3Schools sandbox database.</span>
        <button class="playground-banner-btn" id="btnExitPlayground">Exit Playground</button>
      </div>
      <p style="color: var(--text-hint); font-size: 0.9rem;">
        You can write, edit, and run any SQL queries against the W3Schools database. Try selecting from <code>customers</code>, <code>orders</code>, or <code>products</code>.
      </p>
    `;

    document.getElementById('btnExitPlayground').addEventListener('click', exitPlayground);

    el.schemaContainer.innerHTML = `
      <div class="schema-card">
        <div class="schema-card-header">
          <span><i class="fa-solid fa-table"></i> customers</span>
        </div>
        <table class="schema-table">
          <thead>
            <tr><th>Column</th><th>Type</th><th>Constraint</th></tr>
          </thead>
          <tbody>
            <tr><td class="col-pk">customer_id <i class="fa-solid fa-key" style="font-size:0.7rem;"></i></td><td class="col-type">integer</td><td>Primary Key</td></tr>
            <tr><td>customer_name</td><td class="col-type">varchar</td><td></td></tr>
            <tr><td>contact_name</td><td class="col-type">varchar</td><td></td></tr>
            <tr><td>country</td><td class="col-type">varchar</td><td></td></tr>
          </tbody>
        </table>
      </div>

      <div class="schema-card">
        <div class="schema-card-header">
          <span><i class="fa-solid fa-table"></i> orders</span>
        </div>
        <table class="schema-table">
          <thead>
            <tr><th>Column</th><th>Type</th><th>Constraint</th></tr>
          </thead>
          <tbody>
            <tr><td class="col-pk">order_id <i class="fa-solid fa-key" style="font-size:0.7rem;"></i></td><td class="col-type">integer</td><td>Primary Key</td></tr>
            <tr><td>customer_id</td><td class="col-type">integer</td><td>Foreign Key</td></tr>
            <tr><td>order_date</td><td class="col-type">date</td><td></td></tr>
            <tr><td>total_amount</td><td class="col-type">decimal</td><td></td></tr>
          </tbody>
        </table>
      </div>

      <div class="schema-card">
        <div class="schema-card-header">
          <span><i class="fa-solid fa-table"></i> products</span>
        </div>
        <table class="schema-table">
          <thead>
            <tr><th>Column</th><th>Type</th><th>Constraint</th></tr>
          </thead>
          <tbody>
            <tr><td class="col-pk">product_id <i class="fa-solid fa-key" style="font-size:0.7rem;"></i></td><td class="col-type">integer</td><td>Primary Key</td></tr>
            <tr><td>product_name</td><td class="col-type">varchar</td><td></td></tr>
            <tr><td>price</td><td class="col-type">decimal</td><td></td></tr>
            <tr><td>stock</td><td class="col-type">integer</td><td></td></tr>
          </tbody>
        </table>
      </div>
    `;

    el.descriptionTestcases.innerHTML = "";
    
    const tables = ["customers", "orders", "products"];
    tables.forEach(tableName => {
      const res = state.playgroundDb.exec(`SELECT * FROM ${tableName} LIMIT 3`);
      if (res.length === 0) return;
      const columns = res[0].columns;
      const values = res[0].values;
      
      const wrapper = document.createElement('div');
      wrapper.className = "sample-data-container";
      wrapper.style.margin = "0";
      
      let headerRow = columns.map(c => `<th>${c}</th>`).join('');
      let bodyRows = values.map(row => {
        return `<tr>${row.map(val => `<td>${val === null ? 'NULL' : val}</td>`).join('')}</tr>`;
      }).join('');

      wrapper.innerHTML = `
        <div class="sample-data-title"><i class="fa-solid fa-table"></i> Playground Table: <strong>${tableName}</strong></div>
        <div class="sample-table-wrapper">
          <table class="sample-table">
            <thead><tr>${headerRow}</tr></thead>
            <tbody>${bodyRows}</tbody>
          </table>
        </div>
      `;
      el.descriptionTestcases.appendChild(wrapper);
    });

    el.testcaseWrapper.innerHTML = "";
    tables.forEach(tableName => {
      const res = state.playgroundDb.exec(`SELECT * FROM ${tableName}`);
      if (res.length === 0) return;
      const columns = res[0].columns;
      const values = res[0].values;
      
      const wrapper = document.createElement('div');
      wrapper.className = "sample-data-container";
      
      let headerRow = columns.map(c => `<th>${c}</th>`).join('');
      let bodyRows = values.map(row => {
        return `<tr>${row.map(val => `<td>${val === null ? 'NULL' : val}</td>`).join('')}</tr>`;
      }).join('');

      wrapper.innerHTML = `
        <div class="sample-data-title"><i class="fa-solid fa-table"></i> Playground Table: <strong>${tableName}</strong></div>
        <div class="sample-table-wrapper">
          <table class="sample-table">
            <thead><tr>${headerRow}</tr></thead>
            <tbody>${bodyRows}</tbody>
          </table>
        </div>
      `;
      el.testcaseWrapper.appendChild(wrapper);
    });
  }

  function exitPlayground() {
    state.activePlayground = false;
    if (state.playgroundDb) {
      state.playgroundDb.close();
      state.playgroundDb = null;
    }
    loadQuestion(state.activeQuestionId);
  }

  function executePlaygroundQuery(userCode) {
    if (!state.playgroundDb) {
      state.playgroundDb = loadPlaygroundDatabase();
    }
    
    let columns = [];
    let rows = [];
    let executionError = null;

    try {
      const res = state.playgroundDb.exec(userCode);
      if (res.length > 0) {
        columns = res[0].columns;
        rows = res[0].values;
      }
    } catch (e) {
      executionError = e.message;
    }

    if (executionError) {
      let html = `
        <div class="status-header-box">
          <span class="status-badge-result result-failed">
            <i class="fa-solid fa-triangle-exclamation"></i> Runtime Error
          </span>
          <span style="font-size: 0.85rem; color: var(--color-error); font-weight: 500;">${executionError}</span>
        </div>
        <div class="error-output-box">${executionError}</div>
      `;
      el.resultOutputContainer.innerHTML = html;
    } else {
      let headers = columns.map(c => `<th>${c}</th>`).join('');
      let body = rows.map(row => {
        return `<tr>${row.map(val => `<td>${val === null ? 'NULL' : val}</td>`).join('')}</tr>`;
      }).join('');

      let html = `
        <div class="status-header-box">
          <span class="status-badge-result result-accepted" style="background-color: rgba(4, 170, 109, 0.15); color: #04db8d;">
            <i class="fa-solid fa-circle-check"></i> Query Executed
          </span>
          <span style="font-size: 0.85rem; color: var(--text-muted);">Playground database response returned successfully.</span>
        </div>
        <div class="db-output-table-wrapper" style="max-height: 250px;">
          <table class="db-output-table">
            <thead><tr>${headers}</tr></thead>
            <tbody>${body}</tbody>
          </table>
        </div>
      `;
      el.resultOutputContainer.innerHTML = html;
    }
  }

  // Quiz Engine Rendering
  function renderQuizTab() {
    const wrapper = document.getElementById('quizQuestionsWrapper');
    const diffLabel = document.getElementById('quizDifficultyLabel');
    const scoreText = document.getElementById('quizScoreText');
    const btnSubmit = document.getElementById('btnSubmitQuiz');
    const btnReset = document.getElementById('btnResetQuiz');

    if (!wrapper) return;

    wrapper.innerHTML = "";
    scoreText.textContent = "";
    scoreText.style.opacity = "0";
    btnSubmit.style.display = "inline-flex";
    btnReset.style.display = "none";

    const difficulty = state.activeDifficulty;
    diffLabel.textContent = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);

    // Enforce locked state if user hasn't completed all 100 questions in current tier
    const completedCount = (state.completedQuestions[difficulty] || []).length;
    if (completedCount < 100) {
      btnSubmit.style.display = "none";
      btnReset.style.display = "none";
      
      wrapper.innerHTML = `
        <div class="quiz-locked-container" style="display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 50px 20px; text-align: center; background: rgba(0, 0, 0, 0.25); border-radius: 8px; border: 1px dashed var(--border-color); margin-top: 20px;">
          <div style="font-size: 3.5rem; margin-bottom: 20px; color: var(--color-error); filter: drop-shadow(0 2px 8px rgba(239, 71, 111, 0.3));">
            <i class="fa-solid fa-lock"></i>
          </div>
          <h3 style="font-size: 1.3rem; font-weight: 600; margin-bottom: 12px; color: var(--text-main);">Quiz Locked</h3>
          <p style="font-size: 0.9rem; color: var(--text-muted); max-width: 440px; margin-bottom: 25px; line-height: 1.6;">
            You must solve all <strong>100 database practice questions</strong> in the <strong>${difficulty.toUpperCase()}</strong> tier to unlock this level's conceptual quiz.
          </p>
          <div style="font-size: 0.9rem; font-weight: 700; color: var(--color-medium); background: var(--bg-main); padding: 10px 20px; border-radius: 20px; border: 1px solid var(--border-color); box-shadow: var(--shadow-sm);">
            Progress: ${completedCount} / 100 solved
          </div>
        </div>
      `;
      return;
    }

    const quizList = SQLPracticeQuestions.quizzes[difficulty] || [];
    if (quizList.length === 0) {
      wrapper.innerHTML = "<p>No quiz questions available for this difficulty level.</p>";
      return;
    }

    state.quizAnswers = {};
    state.quizSubmitted = false;

    // Check if user has previously completed this quiz
    let savedResult = null;
    if (state.activeUser) {
      const quizResultKey = `sql_practice_user_${state.activeUser}_quiz_${difficulty}`;
      const savedQuizStr = localStorage.getItem(quizResultKey);
      if (savedQuizStr) {
        try {
          savedResult = JSON.parse(savedQuizStr);
        } catch (e) {}
      }
    }

    quizList.forEach((qObj, qIdx) => {
      const card = document.createElement('div');
      card.className = 'quiz-q-card';
      card.setAttribute('data-index', qIdx);

      let optionsHTML = "";
      qObj.options.forEach((opt, optIdx) => {
        optionsHTML += `
          <label class="quiz-option-label" data-q="${qIdx}" data-opt="${optIdx}">
            <input type="radio" name="quiz-q-${qIdx}" value="${optIdx}">
            <span>${opt}</span>
          </label>
        `;
      });

      card.innerHTML = `
        <div class="quiz-q-text">${qIdx + 1}. ${qObj.q}</div>
        <div class="quiz-options-list">
          ${optionsHTML}
        </div>
        <div class="quiz-explanation-box">
          <strong>Explanation:</strong> ${qObj.explain}
        </div>
      `;

      card.querySelectorAll('.quiz-option-label').forEach(label => {
        label.addEventListener('click', function() {
          if (state.quizSubmitted) return;

          const qIndex = parseInt(this.getAttribute('data-q'));
          const optIndex = parseInt(this.getAttribute('data-opt'));

          card.querySelectorAll('.quiz-option-label').forEach(l => l.classList.remove('selected'));
          this.classList.add('selected');
          card.querySelector(`input[value="${optIndex}"]`).checked = true;

          state.quizAnswers[qIndex] = optIndex;
        });
      });

      wrapper.appendChild(card);
    });

    // If pre-completed, trigger grading simulation automatically
    if (savedResult) {
      quizList.forEach((qObj, qIdx) => {
        state.quizAnswers[qIdx] = qObj.answer;
        const card = wrapper.querySelector(`.quiz-q-card[data-index="${qIdx}"]`);
        if (card) {
          const correctLabel = card.querySelector(`.quiz-option-label[data-opt="${qObj.answer}"]`);
          if (correctLabel) {
            correctLabel.classList.add('selected');
            const radio = correctLabel.querySelector('input');
            if (radio) radio.checked = true;
          }
        }
      });
      submitQuiz(true);
    }
  }

  // Submit and grade the quiz
  function submitQuiz(bypassSave = false) {
    const difficulty = state.activeDifficulty;
    const quizList = SQLPracticeQuestions.quizzes[difficulty] || [];
    if (quizList.length === 0 || state.quizSubmitted) return;

    let answeredCount = Object.keys(state.quizAnswers).length;
    if (answeredCount < quizList.length) {
      alert(`Please answer all ${quizList.length} questions before submitting.`);
      return;
    }

    state.quizSubmitted = true;
    let score = 0;

    quizList.forEach((qObj, qIdx) => {
      const card = document.querySelector(`.quiz-q-card[data-index="${qIdx}"]`);
      if (!card) return;
      const userAnswer = state.quizAnswers[qIdx];
      const correctAnswer = qObj.answer;

      const isCorrect = userAnswer === correctAnswer;
      if (isCorrect) {
        score++;
        card.classList.add('quiz-correct');
      } else {
        card.classList.add('quiz-incorrect');
      }

      card.querySelectorAll('.quiz-option-label').forEach(label => {
        const optIdx = parseInt(label.getAttribute('data-opt'));
        if (optIdx === correctAnswer) {
          label.classList.add('correct');
        } else if (optIdx === userAnswer && !isCorrect) {
          label.classList.add('incorrect');
        }
      });
    });

    const scoreText = document.getElementById('quizScoreText');
    const btnSubmit = document.getElementById('btnSubmitQuiz');
    const btnReset = document.getElementById('btnResetQuiz');

    // Passing threshold is 70% (14 out of 20)
    const passThreshold = Math.ceil(quizList.length * 0.7);
    const passed = score >= passThreshold;

    scoreText.textContent = `Score: ${score} / ${quizList.length} (${passed ? 'Passed!' : 'Try Again!'})`;
    scoreText.style.color = passed ? 'var(--color-success)' : 'var(--color-error)';
    scoreText.style.opacity = "1";

    btnSubmit.style.display = "none";
    btnReset.style.display = "inline-flex";

    if (state.activeUser && !bypassSave) {
      const quizResultKey = `sql_practice_user_${state.activeUser}_quiz_${difficulty}`;
      localStorage.setItem(quizResultKey, JSON.stringify({ score: score, completed: true, timestamp: new Date().toLocaleString() }));
    }
  }

  // Backup active profile progress to a JSON file download
  function backupProgress() {
    if (!state.activeUser) {
      alert("Please log in first to backup progress.");
      return;
    }

    const username = state.activeUser;
    const completedKey = `sql_practice_user_${username}_completed`;
    const submissionsKey = `sql_practice_user_${username}_submissions`;

    const backupData = {
      version: 1,
      backupDate: new Date().toISOString(),
      username: username,
      completed: localStorage.getItem(completedKey) ? JSON.parse(localStorage.getItem(completedKey)) : {},
      submissions: localStorage.getItem(submissionsKey) ? JSON.parse(localStorage.getItem(submissionsKey)) : {},
      quizzes: {}
    };

    const difficulties = ['beginner', 'easy', 'medium', 'intermediate', 'hard', 'advanced'];
    difficulties.forEach(diff => {
      const quizKey = `sql_practice_user_${username}_quiz_${diff}`;
      const savedQuiz = localStorage.getItem(quizKey);
      if (savedQuiz) {
        backupData.quizzes[diff] = JSON.parse(savedQuiz);
      }
    });

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backupData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `sql_practice_backup_${username}_${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  }

  // Restore profile progress from a JSON file
  function restoreProgress(fileEvent) {
    if (!state.activeUser) {
      alert("Please login first before restoring progress.");
      return;
    }

    const file = fileEvent.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
      try {
        const data = JSON.parse(e.target.result);
        
        if (!data || typeof data !== 'object') {
          alert("Invalid backup file format.");
          return;
        }

        const username = state.activeUser;
        const completedKey = `sql_practice_user_${username}_completed`;
        const submissionsKey = `sql_practice_user_${username}_submissions`;

        // Restore completed questions (merge)
        if (data.completed) {
          const mergedCompleted = { beginner: [], easy: [], medium: [], intermediate: [], hard: [], advanced: [] };
          const currentCompleted = state.completedQuestions;
          
          const difficulties = ['beginner', 'easy', 'medium', 'intermediate', 'hard', 'advanced'];
          difficulties.forEach(diff => {
            const currentList = currentCompleted[diff] || [];
            const importList = data.completed[diff] || [];
            const mergedSet = new Set([...currentList, ...importList]);
            mergedCompleted[diff] = Array.from(mergedSet).sort((a,b) => a - b);
          });
          
          localStorage.setItem(completedKey, JSON.stringify(mergedCompleted));
        }

        // Restore submissions (merge)
        if (data.submissions) {
          const currentSubmissions = state.submissions || {};
          const importSubmissions = data.submissions || {};
          
          const mergedSubmissions = { ...currentSubmissions };
          for (const key in importSubmissions) {
            if (Array.isArray(importSubmissions[key])) {
              if (mergedSubmissions[key]) {
                const uniqueSubmissions = [...mergedSubmissions[key]];
                importSubmissions[key].forEach(sub => {
                  if (!uniqueSubmissions.some(s => s.code === sub.code && s.timestamp === sub.timestamp)) {
                    uniqueSubmissions.push(sub);
                  }
                });
                mergedSubmissions[key] = uniqueSubmissions;
              } else {
                mergedSubmissions[key] = importSubmissions[key];
              }
            }
          }
          localStorage.setItem(submissionsKey, JSON.stringify(mergedSubmissions));
        }

        // Restore quizzes
        if (data.quizzes) {
          for (const diff in data.quizzes) {
            const quizKey = `sql_practice_user_${username}_quiz_${diff}`;
            localStorage.setItem(quizKey, JSON.stringify(data.quizzes[diff]));
          }
        }

        alert("Progress restored successfully! Merged backup data with your current profile.");
        
        loadProgress();
        renderQuestionList();
        loadQuestion(state.activeQuestionId);

        if (document.getElementById('tab-quiz').classList.contains('active')) {
          renderQuizTab();
        }

      } catch (err) {
        console.error("Restore error:", err);
        alert("Failed to parse the backup file. Please ensure it is a valid SQL Practice backup JSON file.");
      }
    };
    reader.readAsText(file);
    fileEvent.target.value = '';
  }

  // Simulated Google Login
  function handleGoogleLogin() {
    const email = prompt("Enter your Gmail address to sign in via Google:");
    if (email === null) return; // cancelled
    
    const cleanEmail = email.trim();
    if (!cleanEmail) return;
    
    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/i;
    if (!gmailRegex.test(cleanEmail)) {
      alert("Please enter a valid Gmail address (e.g. username@gmail.com).");
      return;
    }
    
    const username = cleanEmail.split('@')[0];
    const displayName = `${username} (Google)`;
    
    loginAsUser(displayName);
  }

  // Client-side Custom SQL Tokenizer for Syntax Coloring
  function highlightSQL(code) {
    if (!code) return "";
    const tokens = [];
    let index = 0;
    
    const keywords = new Set([
      "SELECT", "FROM", "WHERE", "JOIN", "ON", "INNER", "LEFT", "RIGHT", "FULL", "OUTER", "CROSS",
      "GROUP", "BY", "ORDER", "HAVING", "LIMIT", "OFFSET", "FETCH", "FIRST", "ROWS", "ONLY", "ROW",
      "INSERT", "INTO", "VALUES", "UPDATE", "SET", "DELETE", "CREATE", "TABLE", "PRIMARY", "KEY",
      "FOREIGN", "CONFLICT", "DO", "NOTHING", "DUPLICATE", "REPLACE", "IGNORE", "UNION", "ALL",
      "AND", "OR", "IN", "NOT", "NULL", "IS", "LIKE", "ILIKE", "AS", "CASE", "WHEN", "THEN", "ELSE",
      "END", "WITH", "RECURSIVE", "OVER", "PARTITION", "DISTINCT", "EXCLUDED", "CAST"
    ]);

    const functions = new Set([
      "COUNT", "SUM", "AVG", "MIN", "MAX", "COALESCE", "STRFTIME", "DATE_FORMAT", "TO_CHAR", "NOW",
      "CURRENT_TIMESTAMP", "DATE_ADD", "DATE_SUB", "DATEDIFF", "AGE", "EXTRACT", "DATE_PART",
      "ROUND", "ABS", "CEIL", "CEILING", "FLOOR", "POWER", "SQRT", "MOD", "CONCAT", "SUBSTR",
      "SUBSTRING", "LENGTH", "LEN", "UPPER", "LOWER", "REPLACE", "TRIM", "INSTR", "POSITION",
      "ROW_NUMBER", "RANK", "DENSE_RANK", "LEAD", "LAG", "IFNULL", "ISNULL", "NULLIF"
    ]);

    function escapeHtml(text) {
      return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    while (index < code.length) {
      const char = code[index];

      // Comment
      if (char === '-' && code[index + 1] === '-') {
        let comment = "";
        while (index < code.length && code[index] !== '\n') {
          comment += code[index++];
        }
        tokens.push(`<span class="sql-comment">${escapeHtml(comment)}</span>`);
        continue;
      }

      // String (Single Quote)
      if (char === "'") {
        let str = "'";
        index++;
        while (index < code.length) {
          if (code[index] === "'" && code[index + 1] === "'") {
            str += "''";
            index += 2;
          } else if (code[index] === "'") {
            str += "'";
            index++;
            break;
          } else {
            str += code[index++];
          }
        }
        tokens.push(`<span class="sql-string">${escapeHtml(str)}</span>`);
        continue;
      }

      // Double Quoted Identifiers
      if (char === '"') {
        let str = '"';
        index++;
        while (index < code.length) {
          if (code[index] === '"') {
            str += '"';
            index++;
            break;
          } else {
            str += code[index++];
          }
        }
        tokens.push(`<span class="sql-identifier">${escapeHtml(str)}</span>`);
        continue;
      }

      // Word (Keyword / Function / Identifier)
      if (/[a-zA-Z_]/.test(char)) {
        let word = "";
        while (index < code.length && /[a-zA-Z0-9_]/.test(code[index])) {
          word += code[index++];
        }
        const upperWord = word.toUpperCase();
        if (keywords.has(upperWord)) {
          tokens.push(`<span class="sql-keyword">${escapeHtml(word)}</span>`);
        } else if (functions.has(upperWord)) {
          tokens.push(`<span class="sql-function">${escapeHtml(word)}</span>`);
        } else {
          tokens.push(escapeHtml(word));
        }
        continue;
      }

      // Numbers
      if (/[0-9]/.test(char)) {
        let num = "";
        while (index < code.length && /[0-9\.]/.test(code[index])) {
          num += code[index++];
        }
        tokens.push(`<span class="sql-number">${escapeHtml(num)}</span>`);
        continue;
      }

      // Other characters
      tokens.push(escapeHtml(char));
      index++;
    }

    return tokens.join('');
  }

  // Load app on DOM load
  window.addEventListener('DOMContentLoaded', init);

})();
