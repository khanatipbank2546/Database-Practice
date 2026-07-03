/**
 * SQL Practice App Coordinator - English Version with Monaco Editor
 * Integrates SQL.js, coordinates UI states, evaluates code inputs.
 */

(function() {
  // Application State
  const state = {
    activeDifficulty: 'beginner',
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
    activeDocTopicId: 'intro',
    runResults: {}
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
    solutionsWrapper: document.getElementById('solutionsWrapper'),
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
    consoleResizer: document.getElementById('consoleResizer'),
    consoleHeader: document.getElementById('consoleHeader'),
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
    newUsername: document.getElementById('newUsername'),
    btnRegisterUser: document.getElementById('btnRegisterUser'),
    headerUserName: document.getElementById('headerUserName'),
    btnSwitchUser: document.getElementById('btnSwitchUser'),
    descriptionTestcases: document.getElementById('descriptionTestcases')
  };

  // Initialize App
  function init() {
    loadUserList();
    setupEventListeners();
    setupSplitResizer();
    setupConsoleResizer();
    initializeSqlJsEngine();
    initializeMonacoEditor();
    
    // Sync dropdown selectors with default state
    el.difficultySelect.value = state.activeDifficulty;
    el.dialectSelect.value = state.activeDialect;
    
    // Initialize W3Schools docs sidebar
    renderDocsSidebar();

    // Set initial layout symmetry on startup
    setTimeout(() => {
      const rightPaneHeight = el.rightPane.offsetHeight;
      if (rightPaneHeight > 0) {
        const targetHeight = Math.max(220, Math.floor(rightPaneHeight * 0.4));
        el.consoleContainer.style.height = `${targetHeight}px`;
        if (state.editorInstance) {
          state.editorInstance.layout();
        }
      }
    }, 100);
  }

  function initializeMonacoEditor() {
    const loader = (typeof amdRequire !== 'undefined') ? amdRequire : require;
    loader.config({ 
      paths: { vs: 'libs/monaco/vs' },
      preferScriptTags: true
    });
    loader(['vs/editor/editor.main'], function() {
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

      // Save user query code to localStorage on change
      state.editorInstance.onDidChangeModelContent(function() {
        if (state.activePlayground) {
          const userCode = state.editorInstance.getValue();
          const playgroundKey = `sql_query_${state.activeUser}_playground_${state.activePlayground}`;
          localStorage.setItem(playgroundKey, userCode);
          return;
        }
        if (state.activeUser && state.activeDifficulty && state.activeQuestionId) {
          const userCode = state.editorInstance.getValue();
          const queryKey = `sql_query_${state.activeUser}_${state.activeDifficulty}_${state.activeQuestionId}`;
          localStorage.setItem(queryKey, userCode);
        }
      });

      console.log("Monaco Editor initialized successfully.");

      // Check active user profile session after Monaco is ready
      const savedActiveUser = localStorage.getItem('sql_practice_active_user');
      if (savedActiveUser) {
        loginAsUserDirectly(savedActiveUser);
      } else {
        showLoginModal();
      }
    });
  }

  // Pure JS SHA-256 implementation (Runs successfully in insecure contexts, file://, and LAN IP addresses)
  function sha256(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    
    const mathPow = Math.pow;
    const maxWord = mathPow(2, 32);
    const lengthProperty = 'length';
    let i, j;
    let result = '';
    const words = [];
    const asciiLength = ascii[lengthProperty];
    
    const hash = sha256.h = sha256.h || [];
    const k = sha256.k = sha256.k || [];
    let primeCounter = k[lengthProperty];

    const isPrime = (n) => {
      for (let factor = 2; factor * factor <= n; factor++) {
        if (n % factor === 0) return false;
      }
      return true;
    };

    if (!primeCounter) {
      let candidate = 2;
      while (primeCounter < 64) {
        if (isPrime(candidate)) {
          const frac = mathPow(candidate, .5);
          hash[primeCounter] = (frac - Math.floor(frac)) * maxWord | 0;
          const cube = mathPow(candidate, 1 / 3);
          k[primeCounter] = (cube - Math.floor(cube)) * maxWord | 0;
          primeCounter++;
        }
        candidate++;
      }
    }
    
    const h = [...hash];
    const wordsLength = ((asciiLength + 8) >> 6) + 1;
    for (i = 0; i < wordsLength * 16; i++) {
      words[i] = 0;
    }
    for (i = 0; i < asciiLength; i++) {
      words[i >> 2] |= ascii.charCodeAt(i) << (24 - (i % 4) * 8);
    }
    words[asciiLength >> 2] |= 0x80 << (24 - (asciiLength % 4) * 8);
    words[wordsLength * 16 - 1] = asciiLength * 8;
    
    for (i = 0; i < words[lengthProperty]; i += 16) {
      const w = words.slice(i, i + 16);
      const hOld = [...h];
      
      for (j = 0; j < 64; j++) {
        if (j >= 16) {
          const w15 = w[j - 15];
          const s0 = rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3);
          const w2 = w[j - 2];
          const s1 = rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10);
          w[j] = (w[j - 16] + s0 + w[j - 7] + s1) | 0;
        }
        
        const s1 = rightRotate(h[4], 6) ^ rightRotate(h[4], 11) ^ rightRotate(h[4], 25);
        const ch = (h[4] & h[5]) ^ (~h[4] & h[6]);
        const temp1 = (h[7] + s1 + ch + k[j] + (w[j] || 0)) | 0;
        const s0 = rightRotate(h[0], 2) ^ rightRotate(h[0], 13) ^ rightRotate(h[0], 22);
        const maj = (h[0] & h[1]) ^ (h[0] & h[2]) ^ (h[1] & h[2]);
        const temp2 = (s0 + maj) | 0;
        
        h[7] = h[6];
        h[6] = h[5];
        h[5] = h[4];
        h[4] = (h[3] + temp1) | 0;
        h[3] = h[2];
        h[2] = h[1];
        h[1] = h[0];
        h[0] = (temp1 + temp2) | 0;
      }
      
      for (j = 0; j < 8; j++) {
        h[j] = (h[j] + hOld[j]) | 0;
      }
    }
    
    for (i = 0; i < 8; i++) {
      const val = h[i] >>> 0;
      result += val.toString(16).padStart(8, '0');
    }
    
    return result;
  }

  // Secure password hashing helper utilizing custom SHA-256
  async function hashPassword(password) {
    if (!password) return "";
    return sha256(password);
  }

  // Load User List from localStorage
  function loadUserList() {
    // Force a reset of old user list to start fresh with strict passwords (V3)
    if (localStorage.getItem('sql_practice_reset_v3') !== 'true') {
      localStorage.removeItem('sql_practice_users');
      localStorage.removeItem('sql_practice_active_user');
      localStorage.setItem('sql_practice_reset_v3', 'true');
    }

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
    document.getElementById('loginFormView').style.display = "flex";
    document.getElementById('registerFormView').style.display = "none";
    
    document.getElementById('loginUsername').value = "";
    document.getElementById('loginPassword').value = "";
    el.newUsername.value = "";
    document.getElementById('newPassword').value = "";

    // Auto focus the input field to prevent window focus loss issues in Electron
    setTimeout(() => {
      window.focus();
      const loginUser = document.getElementById('loginUsername');
      if (loginUser) loginUser.focus();
    }, 100);
  }

  // Direct login action (bypasses password checks, e.g. for restored sessions or post-auth)
  function loginAsUserDirectly(username) {
    username = username.trim();
    if (!username) return;
    
    state.activeUser = username;
    localStorage.setItem('sql_practice_active_user', username);
    
    el.headerUserName.textContent = username;
    el.loginOverlay.style.display = "none";
    
    // Load progress for current profile
    loadProgress();
    
    // Render list
    const targetId = getLowestUnsolvedQuestionId(state.activeDifficulty);
    state.activeQuestionId = targetId;
    renderQuestionList();
    loadQuestion(targetId);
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
      locateFile: filename => `libs/sqljs/${filename}`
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
    const btnLoginSubmit = document.getElementById('btnLoginSubmit');
    if (btnLoginSubmit) {
      btnLoginSubmit.addEventListener('click', async function() {
        const username = document.getElementById('loginUsername').value.trim();
        const enteredPassword = document.getElementById('loginPassword').value;
        if (!username) {
          alert("Please enter your username.");
          return;
        }
        if (!enteredPassword) {
          alert("Please enter your password.");
          return;
        }
        
        const userObj = state.userList.find(u => u.username.toLowerCase() === username.toLowerCase());
        if (!userObj) {
          alert("Username not found. Please register or check your spelling.");
          return;
        }
        
        const enteredHash = await hashPassword(enteredPassword);
        if (userObj.passwordHash !== enteredHash) {
          alert("Incorrect password. Please try again.");
          return;
        }
        
        loginAsUserDirectly(userObj.username);
      });
    }

    el.btnRegisterUser.addEventListener('click', async function() {
      const inputName = el.newUsername.value.trim();
      const cleanName = inputName.replace(/[^a-zA-Z0-9_]/g, ''); // alphanumeric and underscore
      const enteredPassword = document.getElementById('newPassword').value;
      
      if (!cleanName || cleanName.length < 2 || cleanName.length > 15) {
        alert("Please enter a username in English (A-Z, 0-9, or _) with length 2-15 characters.");
        return;
      }
      
      if (state.userList.some(u => u.username.toLowerCase() === cleanName.toLowerCase())) {
        alert("This username already exists. Please choose a different name or login as an existing user.");
        return;
      }
      
      if (!enteredPassword || enteredPassword.length < 4) {
        alert("Please enter a password with at least 4 characters.");
        return;
      }
      
      const pwdHash = await hashPassword(enteredPassword);
      
      state.userList.push({ username: cleanName, passwordHash: pwdHash });
      localStorage.setItem('sql_practice_users', JSON.stringify(state.userList));
      
      loginAsUserDirectly(cleanName);
    });

    // Form View Toggling Event Listeners
    const linkToCreateAccount = document.getElementById('linkToCreateAccount');
    if (linkToCreateAccount) {
      linkToCreateAccount.addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('loginFormView').style.display = "none";
        document.getElementById('registerFormView').style.display = "flex";
        setTimeout(() => {
          if (el.newUsername) el.newUsername.focus();
        }, 50);
      });
    }

    const linkToLogin = document.getElementById('linkToLogin');
    if (linkToLogin) {
      linkToLogin.addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('registerFormView').style.display = "none";
        document.getElementById('loginFormView').style.display = "flex";
        setTimeout(() => {
          const loginUser = document.getElementById('loginUsername');
          if (loginUser) loginUser.focus();
        }, 50);
      });
    }

    const btnForgotPassword = document.getElementById('btnForgotPassword');
    if (btnForgotPassword) {
      btnForgotPassword.addEventListener('click', function(e) {
        e.preventDefault();
        alert("เนื่องจากแอปพลิการทำงานนี้เป็นระบบออฟไลน์ 100% และบันทึกข้อมูลไว้บนบราวเซอร์ในเครื่องของคุณเท่านั้น\n\nหากลืมรหัสผ่าน กรุณาทำการล้างแคชบราวเซอร์ (Clear Local Storage) เพื่อลงทะเบียนเข้าใช้ใหม่ครับ");
      });
    }

    // Toggle password visibility
    const toggleLoginPassword = document.getElementById('toggleLoginPassword');
    if (toggleLoginPassword) {
      toggleLoginPassword.addEventListener('click', function() {
        const pwdInput = document.getElementById('loginPassword');
        const icon = this.querySelector('i');
        if (pwdInput.type === 'password') {
          pwdInput.type = 'text';
          icon.classList.remove('fa-eye');
          icon.classList.add('fa-eye-slash');
        } else {
          pwdInput.type = 'password';
          icon.classList.remove('fa-eye-slash');
          icon.classList.add('fa-eye');
        }
      });
    }

    const toggleNewPassword = document.getElementById('toggleNewPassword');
    if (toggleNewPassword) {
      toggleNewPassword.addEventListener('click', function() {
        const pwdInput = document.getElementById('newPassword');
        const icon = this.querySelector('i');
        if (pwdInput.type === 'password') {
          pwdInput.type = 'text';
          icon.classList.remove('fa-eye');
          icon.classList.add('fa-eye-slash');
        } else {
          pwdInput.type = 'password';
          icon.classList.remove('fa-eye-slash');
          icon.classList.add('fa-eye');
        }
      });
    }

    // Difficulty select change
    el.difficultySelect.addEventListener('change', function(e) {
      state.activeDifficulty = e.target.value;
      updateProgressBar();
      const targetId = getLowestUnsolvedQuestionId(state.activeDifficulty);
      state.activeQuestionId = targetId;
      renderQuestionList();
      loadQuestion(targetId);
      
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
      });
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
      
      const mainContent = document.querySelector('.main-content');
      const containerWidth = mainContent.offsetWidth;
      const containerLeft = mainContent.getBoundingClientRect().left;
      const leftPaneWidth = e.clientX - containerLeft - el.splitResizer.offsetWidth / 2;
      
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

  // Setup Resizable Bottom Console
  function setupConsoleResizer() {
    let isDraggingConsole = false;
    let startY = 0;
    let startHeight = 0;

    el.consoleResizer.addEventListener('mousedown', function(e) {
      isDraggingConsole = true;
      startY = e.clientY;
      startHeight = el.consoleContainer.offsetHeight;

      el.consoleContainer.classList.add('dragging');
      document.body.style.cursor = 'row-resize';
      document.body.style.userSelect = 'none';
    });

    document.addEventListener('mousemove', function(e) {
      if (!isDraggingConsole) return;
      
      const rightPaneHeight = el.rightPane.offsetHeight;
      const deltaY = e.clientY - startY;
      let consoleHeight = startHeight - deltaY;
      
      // Clamp height between 150px (to keep header and tabs visible) and rightPaneHeight - 100px
      const minHeight = 150;
      const maxHeight = rightPaneHeight - 100;
      if (consoleHeight < minHeight) consoleHeight = minHeight;
      if (consoleHeight > maxHeight) consoleHeight = maxHeight;

      el.consoleContainer.style.height = `${consoleHeight}px`;
      
      if (state.editorInstance) {
        state.editorInstance.layout();
      }
    });

    document.addEventListener('mouseup', function() {
      if (isDraggingConsole) {
        isDraggingConsole = false;
        el.consoleContainer.classList.remove('dragging');
        document.body.style.cursor = 'default';
        document.body.style.userSelect = 'auto';
      }
    });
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

  // Helper to find the lowest question ID that has not been solved in a difficulty
  function getLowestUnsolvedQuestionId(difficulty) {
    const completedList = state.completedQuestions[difficulty] || [];
    for (let i = 1; i <= 100; i++) {
      const q = SQLPracticeQuestions.getQuestion(difficulty, i);
      if (!q) {
        break; // Stop if there are no more questions
      }
      if (!completedList.includes(i)) {
        return i;
      }
    }
    return 1; // Default to 1 if all are completed or none exist
  }

  // Load question data
  function loadQuestion(id) {
    // Highlight the active question in the sidebar
    document.querySelectorAll('.question-item').forEach(qi => {
      qi.classList.toggle('active', parseInt(qi.getAttribute('data-id')) === id);
    });

    // Automatically exit playground mode when loading a standard question
    state.activePlayground = false;
    if (state.playgroundDb) {
      state.playgroundDb.close();
      state.playgroundDb = null;
    }

    state.activeQuestionId = id;
    state.hintsRevealed = 0;
    state.runResults = {};
    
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
    
    // Check if there is a saved query in localStorage
    let savedQuery = null;
    if (state.activeUser) {
      const queryKey = `sql_query_${state.activeUser}_${state.activeDifficulty}_${id}`;
      savedQuery = localStorage.getItem(queryKey);
    }

    // Set Monaco Editor content if it exists
    if (state.editorInstance) {
      state.editorInstance.setValue(savedQuery !== null ? savedQuery : templateSQL);
    }

    // Render database schemas
    renderSchemaView(q);

    // Hints & solutions resetting
    resetSolutionTabs();
    
    // Render testcase inputs
    renderTestcase();
    
    // Render submission history
    renderSubmissions();
    
    // Hide bottom console by default when a new question is loaded
    el.consoleContainer.style.display = 'none';
    el.consoleResizer.style.display = 'none';
    if (state.editorInstance) {
      setTimeout(() => {
        state.editorInstance.layout();
      }, 50);
    }
    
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

  // Helper to dynamically generate 10 testcases from the default inserts
  function generateTestcases(q) {
    const testcases = [];
    const defaultInserts = q.inserts || [];
    
    // 1. Default Data (Original)
    testcases.push({
      id: 1,
      name: "Default Dataset",
      inserts: defaultInserts
    });

    // 2. Empty dataset
    testcases.push({
      id: 2,
      name: "Empty Dataset (Edge Case)",
      inserts: []
    });

    // 3. Single Row
    testcases.push({
      id: 3,
      name: "Single Row Dataset",
      inserts: defaultInserts.slice(0, 1)
    });

    // 4. Expanded Dataset (Double Size)
    const doubleInserts = [...defaultInserts];
    defaultInserts.forEach(ins => {
      const match = ins.match(/(VALUES\s*\(\s*)(\d+)(.*)/i);
      if (match) {
        const originalId = parseInt(match[2]);
        const newId = originalId + 100;
        const newIns = ins.replace(/(VALUES\s*\(\s*)(\d+)(.*)/i, `$1${newId}$3`);
        doubleInserts.push(newIns);
      }
    });
    testcases.push({
      id: 4,
      name: "Expanded Dataset (Double Size)",
      inserts: doubleInserts
    });

    // 5. Capitalized Text Fields
    const scrambledInserts = defaultInserts.map(ins => {
      return ins.replace(/'([^']+)'/g, (m, p1) => "'" + p1.toUpperCase() + "'");
    });
    testcases.push({
      id: 5,
      name: "Capitalized Text Fields",
      inserts: scrambledInserts
    });

    // 6. Scaled Numeric Values (* 1.5)
    const adjustedInserts = defaultInserts.map(ins => {
      return ins.replace(/([0-9]+\.[0-9]+|[0-9]+)/g, (m) => {
        const num = parseFloat(m);
        if (num > 0 && num < 1000 && !ins.includes(`VALUES (${m}`) && !ins.match(new RegExp(`VALUES\\s*\\(\\s*${m}`))) {
          return (num * 1.5).toFixed(2);
        }
        return m;
      });
    });
    testcases.push({
      id: 6,
      name: "Scaled Numeric Values (* 1.5)",
      inserts: adjustedInserts
    });

    // 7. Shuffled Rows
    const shuffledInserts = [...defaultInserts];
    for (let i = shuffledInserts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledInserts[i], shuffledInserts[j]] = [shuffledInserts[j], shuffledInserts[i]];
    }
    testcases.push({
      id: 7,
      name: "Shuffled Rows",
      inserts: shuffledInserts
    });

    // 8. First Half of Rows
    testcases.push({
      id: 8,
      name: "First Half of Rows",
      inserts: defaultInserts.slice(0, Math.ceil(defaultInserts.length / 2))
    });

    // 9. Zero & NULL Edge Cases
    const nullifiedInserts = defaultInserts.map((ins, index) => {
      if (index % 2 === 0) {
        return ins.replace(/,\s*'[^']*'/g, ", NULL").replace(/,\s*\d+/g, ", 0");
      }
      return ins;
    });
    testcases.push({
      id: 9,
      name: "Zero & NULL Edge Cases",
      inserts: nullifiedInserts
    });

    // 10. Reversed Rows Order
    const reversedInserts = [...defaultInserts].reverse();
    testcases.push({
      id: 10,
      name: "Reversed Rows Order",
      inserts: reversedInserts
    });

    return testcases;
  }

  // Render inputs testcase
  function renderTestcase() {
    el.testcaseWrapper.innerHTML = "";
    
    if (!state.SQL) {
      el.testcaseWrapper.innerHTML = `<div class="console-empty-state"><p><i class="fa-solid fa-spinner fa-spin"></i> Loading database engine...</p></div>`;
      el.descriptionTestcases.innerHTML = `<div class="console-empty-state"><p><i class="fa-solid fa-spinner fa-spin"></i> Loading question databases...</p></div>`;
      return;
    }

    const q = SQLPracticeQuestions.getQuestion(state.activeDifficulty, state.activeQuestionId);
    if (!q) return;

    // Cache or generate 10 testcases
    const questionKey = `${state.activeDifficulty}_${state.activeQuestionId}`;
    if (!state.currentTestcases || state.currentTestcaseQuestionKey !== questionKey) {
      state.currentTestcases = generateTestcases(q);
      state.currentTestcaseQuestionKey = questionKey;
      state.activeTestcaseId = 1; // Default to first testcase
    }

    // 1. Render testcase selector tabs at the top of Testcase pane
    const tabsContainer = document.createElement('div');
    tabsContainer.className = "testcase-tabs-container";
    tabsContainer.style.display = "flex";
    tabsContainer.style.gap = "6px";
    tabsContainer.style.marginBottom = "12px";
    tabsContainer.style.borderBottom = "1px solid var(--border-color)";
    tabsContainer.style.paddingBottom = "8px";
    tabsContainer.style.overflowX = "auto";
    tabsContainer.style.scrollbarWidth = "none"; // Hide scrollbar for clean layout
    
    state.currentTestcases.forEach(tc => {
      const tab = document.createElement('button');
      tab.className = `testcase-tab-btn ${tc.id === state.activeTestcaseId ? 'active' : ''}`;
      tab.textContent = `Case ${tc.id}`;
      tab.style.padding = "5px 10px";
      tab.style.fontSize = "0.75rem";
      tab.style.fontWeight = "600";
      tab.style.borderRadius = "4px";
      tab.style.cursor = "pointer";
      tab.style.transition = "all 0.15s";

      const runRes = state.runResults && state.runResults[tc.id];
      if (runRes) {
        if (runRes.correct) {
          tab.style.border = "1px solid var(--color-success)";
          tab.style.background = tc.id === state.activeTestcaseId ? "rgba(46, 204, 113, 0.25)" : "rgba(46, 204, 113, 0.1)";
          tab.style.color = "var(--color-success)";
        } else {
          tab.style.border = "1px solid var(--color-error)";
          tab.style.background = tc.id === state.activeTestcaseId ? "rgba(231, 76, 60, 0.25)" : "rgba(231, 76, 60, 0.1)";
          tab.style.color = "var(--color-error)";
        }
      } else {
        tab.style.border = tc.id === state.activeTestcaseId ? "1px solid var(--color-medium)" : "1px solid var(--border-color)";
        tab.style.background = tc.id === state.activeTestcaseId ? "rgba(255, 161, 22, 0.15)" : "rgba(255,255,255,0.02)";
        tab.style.color = tc.id === state.activeTestcaseId ? "var(--color-medium)" : "var(--text-muted)";
      }
      
      tab.addEventListener('mouseenter', () => {
        if (tc.id !== state.activeTestcaseId) {
          if (runRes) {
            tab.style.background = runRes.correct ? "rgba(46, 204, 113, 0.2)" : "rgba(231, 76, 60, 0.2)";
          } else {
            tab.style.background = "rgba(255,255,255,0.08)";
          }
        }
      });
      tab.addEventListener('mouseleave', () => {
        if (tc.id !== state.activeTestcaseId) {
          if (runRes) {
            tab.style.background = runRes.correct ? "rgba(46, 204, 113, 0.1)" : "rgba(231, 76, 60, 0.1)";
          } else {
            tab.style.background = "rgba(255,255,255,0.02)";
          }
        }
      });
      
      tab.addEventListener('click', () => {
        state.activeTestcaseId = tc.id;
        renderTestcase();
      });
      tabsContainer.appendChild(tab);
    });

    el.testcaseWrapper.appendChild(tabsContainer);

    // 2. Render tables for the active testcase inside the console
    const activeTc = state.currentTestcases.find(tc => tc.id === state.activeTestcaseId);
    if (!activeTc) return;

    // Display Testcase Name
    const tcTitle = document.createElement('div');
    tcTitle.className = "testcase-info-header";
    tcTitle.style.fontSize = "0.82rem";
    tcTitle.style.color = "var(--text-hint)";
    tcTitle.style.marginBottom = "10px";
    tcTitle.style.fontWeight = "600";
    tcTitle.innerHTML = `<i class="fa-solid fa-flask" style="color: var(--color-medium); margin-right: 4px;"></i> Testcase ${activeTc.id}: <span style="color: var(--text-main); font-weight: normal;">${activeTc.name}</span>`;
    el.testcaseWrapper.appendChild(tcTitle);

    try {
      const tempDb = new state.SQL.Database();
      registerCustomFunctions(tempDb);
      q.schemas.forEach(sql => tempDb.run(sql));
      activeTc.inserts.forEach(sql => tempDb.run(sql));

      q.schemas.forEach(schemaSql => {
        const tableMatch = schemaSql.match(/CREATE TABLE (\w+)/i);
        if (!tableMatch) return;
        const tableName = tableMatch[1];

        const res = tempDb.exec(`SELECT * FROM ${tableName}`);
        const tableWrapper = document.createElement('div');
        tableWrapper.className = "sample-data-container";
        
        let headerRow = "";
        let bodyRows = "";

        if (res.length > 0) {
          const columns = res[0].columns;
          const values = res[0].values;
          headerRow = columns.map(c => `<th>${c}</th>`).join('');
          bodyRows = values.map(row => {
            return `<tr>${row.map(val => `<td>${val === null ? 'NULL' : val}</td>`).join('')}</tr>`;
          }).join('');
        } else {
          // Empty table fallback headers
          const columnsMatch = schemaSql.match(/\(([^)]+)\)/);
          let columns = [];
          if (columnsMatch) {
            columns = columnsMatch[1].split(',').map(c => c.trim().split(/\s+/)[0]);
          }
          headerRow = columns.map(c => `<th>${c}</th>`).join('');
          bodyRows = `<tr><td colspan="${columns.length}" style="text-align: center; color: var(--text-muted); font-style: italic; padding: 12px;">(Table is empty)</td></tr>`;
        }

        tableWrapper.innerHTML = `
          <div class="sample-data-title"><i class="fa-solid fa-table"></i> Sample Data: <strong>${tableName}</strong></div>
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
        el.testcaseWrapper.appendChild(tableWrapper);
      });

      // Render the run result comparison for the active testcase if it has run
      const activeTcResults = state.runResults && state.runResults[activeTc.id];
      if (activeTcResults) {
        const resultDivider = document.createElement('div');
        resultDivider.style.margin = "20px 0 15px 0";
        resultDivider.style.borderTop = "1px dashed var(--border-color)";
        el.testcaseWrapper.appendChild(resultDivider);

        const resultTitle = document.createElement('div');
        resultTitle.className = "schema-section-title";
        resultTitle.style.color = activeTcResults.correct ? "var(--color-success)" : "var(--color-error)";
        resultTitle.style.marginBottom = "15px";
        resultTitle.innerHTML = activeTcResults.correct 
          ? `<i class="fa-solid fa-circle-check"></i> Run Result: Correct`
          : `<i class="fa-solid fa-triangle-exclamation"></i> Run Result: ${activeTcResults.executionError ? 'Runtime Error' : 'Wrong Answer'}`;
        el.testcaseWrapper.appendChild(resultTitle);

        if (activeTcResults.executionError) {
          const errBox = document.createElement('div');
          errBox.className = "error-output-box";
          errBox.textContent = activeTcResults.executionError;
          el.testcaseWrapper.appendChild(errBox);
        } else {
          const comparisonGrid = document.createElement('div');
          comparisonGrid.className = "comparison-grid";
          
          let userHeaders = "";
          let userBody = "";
          if (activeTcResults.userColumns && Array.isArray(activeTcResults.userColumns)) {
            userHeaders = activeTcResults.userColumns.map(c => `<th>${c}</th>`).join('');
          }
          if (activeTcResults.userRows && Array.isArray(activeTcResults.userRows)) {
            userBody = activeTcResults.userRows.map(row => {
              return `<tr>${row.map(val => `<td>${val === null ? 'NULL' : val}</td>`).join('')}</tr>`;
            }).join('');
          }

          let expHeaders = "";
          let expBody = "";
          if (activeTcResults.expectedColumns && Array.isArray(activeTcResults.expectedColumns)) {
            expHeaders = activeTcResults.expectedColumns.map(c => `<th>${c}</th>`).join('');
          }
          if (activeTcResults.expectedRows && Array.isArray(activeTcResults.expectedRows)) {
            expBody = activeTcResults.expectedRows.map(row => {
              return `<tr>${row.map(val => `<td>${val === null ? 'NULL' : val}</td>`).join('')}</tr>`;
            }).join('');
          }

          comparisonGrid.innerHTML = `
            <div>
              <div class="comparison-column-title" style="color: ${activeTcResults.correct ? 'var(--color-success)' : 'var(--color-error)'}; font-size: 0.85rem; font-weight: 600; margin-bottom: 8px;">Your Output:</div>
              <div class="db-output-table-wrapper" style="max-height: 250px; overflow-y: auto; border: 1px solid var(--border-color); border-radius: 4px;">
                <table class="db-output-table" style="width: 100%; border-collapse: collapse; font-size: 0.8rem;">
                  <thead><tr style="background: rgba(255,255,255,0.02); text-align: left; border-bottom: 1px solid var(--border-color);">${userHeaders}</tr></thead>
                  <tbody>${userBody}</tbody>
                </table>
              </div>
            </div>
            <div>
              <div class="comparison-column-title" style="font-size: 0.85rem; font-weight: 600; margin-bottom: 8px;">Expected Output:</div>
              <div class="db-output-table-wrapper" style="max-height: 250px; overflow-y: auto; border: 1px solid var(--border-color); border-radius: 4px;">
                <table class="db-output-table" style="width: 100%; border-collapse: collapse; font-size: 0.8rem;">
                  <thead><tr style="background: rgba(255,255,255,0.02); text-align: left; border-bottom: 1px solid var(--border-color);">${expHeaders}</tr></thead>
                  <tbody>${expBody}</tbody>
                </table>
              </div>
            </div>
          `;
          el.testcaseWrapper.appendChild(comparisonGrid);

          if (activeTcResults.reason) {
            const reasonBox = document.createElement('div');
            reasonBox.style.marginTop = "10px";
            reasonBox.style.fontSize = "0.8rem";
            reasonBox.style.color = "var(--color-error)";
            reasonBox.style.fontWeight = "500";
            reasonBox.textContent = activeTcResults.reason;
            el.testcaseWrapper.appendChild(reasonBox);
          }
        }
      }

      // 3. Render Sample Data tables & Expected Output inside el.descriptionTestcases (Always show Case 1 for description)
      el.descriptionTestcases.innerHTML = "";
      {
        
        // Use default database (Case 1)
        const descDb = new state.SQL.Database();
        registerCustomFunctions(descDb);
        q.schemas.forEach(sql => descDb.run(sql));
        q.inserts.forEach(sql => descDb.run(sql));

        q.schemas.forEach(schemaSql => {
          const tableMatch = schemaSql.match(/CREATE TABLE (\w+)/i);
          if (!tableMatch) return;
          const tableName = tableMatch[1];

          const res = descDb.exec(`SELECT * FROM ${tableName}`);
          if (res.length === 0) return;

          const columns = res[0].columns;
          const values = res[0].values;

          const descTableWrapper = document.createElement('div');
          descTableWrapper.className = "sample-data-container";
          descTableWrapper.style.margin = "0";
          
          let headerRow = columns.map(c => `<th>${c}</th>`).join('');
          let bodyRows = values.map(row => {
            return `<tr>${row.map(val => `<td>${val === null ? 'NULL' : val}</td>`).join('')}</tr>`;
          }).join('');

          descTableWrapper.innerHTML = `
            <div class="sample-data-title"><i class="fa-solid fa-table"></i> Sample Data Table: <strong>${tableName}</strong></div>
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
          el.descriptionTestcases.appendChild(descTableWrapper);
        });

        // Expected Output Table
        try {
          const expectedRes = descDb.exec(q.expectedQuery);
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

        descDb.close();
      }

      tempDb.close();

    } catch (e) {
      console.error("Testcase rendering error", e);
      el.testcaseWrapper.innerHTML = `<div class="console-empty-state"><p>Failed to load sample data: ${e.message}</p></div>`;
    }
  }

  // Hints system triggers
  function resetSolutionTabs() {
    const completedList = state.completedQuestions[state.activeDifficulty] || [];
    const isCompleted = completedList.includes(state.activeQuestionId);

    if (isCompleted) {
      el.hintPlaceholder.style.display = "none";
      el.solutionBlock.style.display = "block";
      el.hintCountText.textContent = `3/3`;
      
      const q = SQLPracticeQuestions.getQuestion(state.activeDifficulty, state.activeQuestionId);
      if (q) {
        el.hintsContainer.innerHTML = "";
        
        // Append all hints
        q.hints.forEach((hintText, idx) => {
          const hintBox = document.createElement('div');
          hintBox.className = "hint-box";
          hintBox.innerHTML = `
            <div class="hint-box-header">
              <i class="fa-regular fa-lightbulb"></i> Hint #${idx + 1}
            </div>
            <div>${hintText}</div>
          `;
          el.hintsContainer.appendChild(hintBox);
        });

        // Append solution revealed banner
        const solMsg = document.createElement('div');
        solMsg.className = "hint-box";
        solMsg.style.borderColor = "var(--color-success)";
        solMsg.innerHTML = `
          <div class="hint-box-header" style="color: var(--color-success);">
            <i class="fa-solid fa-circle-check"></i> Solution Unlocked
          </div>
          <div>โจทย์ข้อนี้แก้เสร็จสิ้นแล้ว! แสดงเฉลยด้านล่างเพื่อให้ตรวจสอบความรู้ย้อนหลัง</div>
        `;
        el.hintsContainer.appendChild(solMsg);
      }
      
      state.hintsRevealed = 4; // Bypasses progressive checks to allow updateSolutionTab() execution
      updateSolutionTab();
    } else {
      el.hintPlaceholder.style.display = "flex";
      el.solutionBlock.style.display = "none";
      el.hintsContainer.innerHTML = "";
      el.hintCountText.textContent = `0/3`;
    }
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

    // Find if the user has solved this question successfully
    const key = `${state.activeDifficulty}-${state.activeQuestionId}`;
    const userSubs = state.submissions[key] || [];
    const acceptedSub = userSubs.slice().reverse().find(sub => sub.status === "Accepted");

    let userSolutionHTML = "";
    if (acceptedSub) {
      userSolutionHTML = `
        <div class="user-solution-section" style="margin-bottom: 25px;">
          <div class="schema-section-title" style="color: var(--color-success); border-bottom-color: rgba(46, 204, 113, 0.2); margin-bottom: 10px;">
            <i class="fa-solid fa-user-check"></i> เฉลยของคุณ (Your Accepted Solution)
          </div>
          <div class="solutions-wrapper">
            <pre class="solution-code-block" style="border-left: 4px solid var(--color-success); background: #1c241d; padding: 15px; border-radius: 6px; font-family: monospace; overflow-x: auto;">${highlightSQL(acceptedSub.code)}</pre>
          </div>
        </div>
      `;
    } else {
      userSolutionHTML = `
        <div class="user-solution-section" style="margin-bottom: 25px;">
          <div class="schema-section-title" style="color: var(--text-muted); border-bottom-color: rgba(255, 255, 255, 0.1); margin-bottom: 10px;">
            <i class="fa-solid fa-user-slash"></i> เฉลยของคุณ (Your Accepted Solution)
          </div>
          <div style="padding: 15px; background: var(--bg-panel); border: 1px dashed var(--border-color); border-radius: 6px; color: var(--text-muted); font-size: 0.85rem; display: flex; align-items: center; gap: 10px;">
            <i class="fa-solid fa-lock" style="font-size: 1.1rem;"></i>
            <span>ยังไม่ได้ส่งคำตอบที่ถูกต้องสำหรับข้อนี้ (Not solved yet - submit a correct answer to see your own code here!)</span>
          </div>
        </div>
      `;
    }

    const referenceSolutionsHTML = `
      <div class="reference-solutions-section">
        <div class="schema-section-title" style="margin-bottom: 15px;">
          <i class="fa-solid fa-circle-check"></i> วิธีคิดทั้งหมด (System Solutions)
        </div>
        <div class="solutions-wrapper" style="display: flex; flex-direction: column; gap: 20px;">
          
          <!-- SQLite -->
          <div class="dialect-solution-item">
            <div class="solution-dialect-title" style="display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: var(--text-main); font-weight: 600;">
              <span class="dialect-badge" style="background: rgba(52, 152, 219, 0.15); color: #3498db; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem;">SQLite</span>
              <span>SQLite Query:</span>
            </div>
            <pre class="solution-code-block" style="margin-top: 6px; background: var(--bg-main); padding: 12px; border-radius: 6px; font-family: monospace; overflow-x: auto; border: 1px solid var(--border-color);">${highlightSQL(q.solutions.sqlite)}</pre>
          </div>

          <!-- MySQL -->
          <div class="dialect-solution-item">
            <div class="solution-dialect-title" style="display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: var(--text-main); font-weight: 600;">
              <span class="dialect-badge" style="background: rgba(230, 126, 34, 0.15); color: #e67e22; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem;">MySQL</span>
              <span>MySQL Query:</span>
            </div>
            <pre class="solution-code-block" style="margin-top: 6px; background: var(--bg-main); padding: 12px; border-radius: 6px; font-family: monospace; overflow-x: auto; border: 1px solid var(--border-color);">${highlightSQL(q.solutions.mysql || q.solutions.sqlite)}</pre>
          </div>

          <!-- PostgreSQL -->
          <div class="dialect-solution-item">
            <div class="solution-dialect-title" style="display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: var(--text-main); font-weight: 600;">
              <span class="dialect-badge" style="background: rgba(155, 89, 182, 0.15); color: #9b59b6; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem;">PostgreSQL</span>
              <span>PostgreSQL Query:</span>
            </div>
            <pre class="solution-code-block" style="margin-top: 6px; background: var(--bg-main); padding: 12px; border-radius: 6px; font-family: monospace; overflow-x: auto; border: 1px solid var(--border-color);">${highlightSQL(q.solutions.postgresql || q.solutions.sqlite)}</pre>
          </div>

          <!-- Concept & Explanation -->
          <div class="solution-explanation-item" style="border-top: 1px solid var(--border-color); padding-top: 15px; margin-top: 5px;">
            <div class="solution-dialect-title" style="font-weight: 600; font-size: 0.9rem; margin-bottom: 8px; color: var(--text-main);">
              Concept & Explanation:
            </div>
            <div class="solution-explanation" style="line-height: 1.6; font-size: 0.85rem; color: var(--text-muted);">
              ${q.solutions.explanation.replace(/\n/g, '<br>')}
            </div>
          </div>

        </div>
      </div>
    `;

    el.solutionsWrapper.innerHTML = userSolutionHTML + referenceSolutionsHTML;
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

    if (state.activePlayground) {
      el.consoleContainer.style.display = 'flex';
      el.consoleResizer.style.display = 'block';
      if (state.editorInstance) {
        state.editorInstance.layout();
      }
      el.resultTabButton.click();
      el.resultOutputContainer.innerHTML = `<div class="console-empty-state"><i class="fa-solid fa-spinner fa-spin"></i> Running your query...</div>`;
      executePlaygroundQuery(userCode);
      return;
    }

    const q = SQLPracticeQuestions.getQuestion(state.activeDifficulty, state.activeQuestionId);
    if (!q) return;

    // Cache or generate 10 testcases
    const questionKey = `${state.activeDifficulty}_${state.activeQuestionId}`;
    if (!state.currentTestcases || state.currentTestcaseQuestionKey !== questionKey) {
      state.currentTestcases = generateTestcases(q);
      state.currentTestcaseQuestionKey = questionKey;
      state.activeTestcaseId = 1;
    }

    if (isSubmit) {
      el.resultTabButton.click();
      el.resultOutputContainer.innerHTML = `<div class="console-empty-state"><i class="fa-solid fa-spinner fa-spin"></i> Running your query...</div>`;

      let failedTestcase = null;
      let failedReason = null;
      let failedExecutionError = null;
      let failedUserColumns = [];
      let failedUserRows = [];
      let failedExpectedColumns = [];
      let failedExpectedRows = [];

      for (let i = 0; i < state.currentTestcases.length; i++) {
        const tc = state.currentTestcases[i];
        let db = null;
        try {
          db = new state.SQL.Database();
          registerCustomFunctions(db);
          q.schemas.forEach(sql => db.run(sql));
          tc.inserts.forEach(sql => db.run(sql));

          let expectedColumns = [];
          let expectedRows = [];
          const expectedRes = db.exec(q.expectedQuery);
          if (expectedRes.length > 0) {
            expectedColumns = expectedRes[0].columns;
            expectedRows = expectedRes[0].values;
          }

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

          if (executionError) {
            failedTestcase = tc;
            failedExecutionError = executionError;
            failedExpectedColumns = expectedColumns;
            failedExpectedRows = expectedRows;
            db.close();
            break;
          } else {
            const checkResult = compareResultSets(userColumns, userRows, expectedColumns, expectedRows);
            if (!checkResult.correct) {
              failedTestcase = tc;
              failedReason = checkResult.reason;
              failedUserColumns = userColumns;
              failedUserRows = userRows;
              failedExpectedColumns = expectedColumns;
              failedExpectedRows = expectedRows;
              db.close();
              break;
            }
          }
          db.close();
        } catch (err) {
          if (db) db.close();
          failedTestcase = tc;
          failedExecutionError = err.message;
          break;
        }
      }

      if (failedTestcase) {
        if (failedExecutionError) {
          renderResultUI("Wrong Answer", `Runtime Error on Testcase ${failedTestcase.id} (${failedTestcase.name}): ${failedExecutionError}`, null, null, failedExpectedColumns, failedExpectedRows, failedTestcase.id);
        } else {
          renderResultUI("Wrong Answer", `Wrong Answer on Testcase ${failedTestcase.id} (${failedTestcase.name}): ${failedReason}`, failedUserColumns, failedUserRows, failedExpectedColumns, failedExpectedRows, failedTestcase.id);
        }
        saveSubmissionRecord(userCode, "Wrong Answer", isSubmit);

        // Show console and switch to Testcase tab showing the failed testcase
        el.consoleContainer.style.display = 'flex';
        el.consoleResizer.style.display = 'block';
        if (state.editorInstance) {
          state.editorInstance.layout();
        }
        state.activeTestcaseId = failedTestcase.id;
        renderTestcase();
        const testcaseTab = document.querySelector('.console-tab[data-console-tab="panel-testcase"]');
        if (testcaseTab) {
          testcaseTab.click();
        }
      } else {
        // All 10 testcases passed successfully!
        renderResultUI("Accepted", "Passed all 10 testcases successfully!", null, null, [], []);
        saveSubmissionRecord(userCode, "Accepted", isSubmit);

        const completedList = state.completedQuestions[state.activeDifficulty];
        if (!completedList.includes(state.activeQuestionId)) {
          completedList.push(state.activeQuestionId);
          saveProgress();
          renderQuestionList();
        }
        
        // Show console and switch to Result tab
        el.consoleContainer.style.display = 'flex';
        el.consoleResizer.style.display = 'block';
        if (state.editorInstance) {
          state.editorInstance.layout();
        }
        const resultTab = document.querySelector('.console-tab[data-console-tab="panel-result"]');
        if (resultTab) {
          resultTab.click();
        }
        
        setTimeout(() => {
          el.successMessage.textContent = `Congratulations! Your solution for Question #${state.activeQuestionId} is correct and passed all 10 testcases.`;
          el.successOverlay.classList.add('active');
        }, 300);
      }

    } else {
      // Run Code against all 10 testcases in the background
      state.runResults = {};

      for (let i = 0; i < state.currentTestcases.length; i++) {
        const tc = state.currentTestcases[i];
        let db = null;
        try {
          db = new state.SQL.Database();
          registerCustomFunctions(db);
          q.schemas.forEach(sql => db.run(sql));
          tc.inserts.forEach(sql => db.run(sql));

          let expectedColumns = [];
          let expectedRows = [];
          const expectedRes = db.exec(q.expectedQuery);
          if (expectedRes.length > 0) {
            expectedColumns = expectedRes[0].columns;
            expectedRows = expectedRes[0].values;
          }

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

          if (executionError) {
            state.runResults[tc.id] = {
              correct: false,
              executionError: executionError,
              userColumns: [],
              userRows: [],
              expectedColumns: expectedColumns,
              expectedRows: expectedRows
            };
          } else {
            const checkResult = compareResultSets(userColumns, userRows, expectedColumns, expectedRows);
            state.runResults[tc.id] = {
              correct: checkResult.correct,
              reason: checkResult.correct ? null : checkResult.reason,
              userColumns: userColumns,
              userRows: userRows,
              expectedColumns: expectedColumns,
              expectedRows: expectedRows
            };
          }
          db.close();
        } catch (err) {
          if (db) db.close();
          state.runResults[tc.id] = {
            correct: false,
            executionError: err.message,
            userColumns: [],
            userRows: [],
            expectedColumns: [],
            expectedRows: []
          };
        }
      }

      // Check if any testcase failed
      let failedTestcaseId = null;
      for (let i = 0; i < state.currentTestcases.length; i++) {
        const tc = state.currentTestcases[i];
        if (state.runResults[tc.id] && !state.runResults[tc.id].correct) {
          failedTestcaseId = tc.id;
          break;
        }
      }

      // Show bottom console container and resizer
      el.consoleContainer.style.display = 'flex';
      el.consoleResizer.style.display = 'block';
      if (state.editorInstance) {
        state.editorInstance.layout();
      }

      if (failedTestcaseId !== null) {
        state.activeTestcaseId = failedTestcaseId;
        renderTestcase();
        const testcaseTab = document.querySelector('.console-tab[data-console-tab="panel-testcase"]');
        if (testcaseTab) {
          testcaseTab.click();
        }
      } else {
        // All testcases passed on Run Code
        renderResultUI("Accepted", "Passed all testcases successfully!", null, null, [], []);
        const resultTab = document.querySelector('.console-tab[data-console-tab="panel-result"]');
        if (resultTab) {
          resultTab.click();
        }
      }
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
  function renderResultUI(status, errorMsg, userCols, userRows, expCols, expRows, failedTestcaseId = null) {
    const isAccepted = status === "Accepted";
    
    let loadTestcaseBtn = "";
    if (failedTestcaseId !== null) {
      loadTestcaseBtn = `
        <button class="btn btn-secondary btn-sm" id="btnLoadFailedTestcase" style="margin-left: 15px; padding: 4px 8px; font-size: 0.75rem; background: var(--color-medium); border: none; color: white; border-radius: 4px; cursor: pointer;">
          <i class="fa-solid fa-cloud-arrow-down"></i> Load Case ${failedTestcaseId} to View
        </button>
      `;
    }

    let html = `
      <div class="status-header-box" style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 15px;">
        <div style="display: flex; align-items: center; gap: 10px;">
          <span class="status-badge-result ${isAccepted ? 'result-accepted' : 'result-failed'}">
            <i class="${isAccepted ? 'fa-solid fa-circle-check' : 'fa-solid fa-triangle-exclamation'}"></i> ${status}
          </span>
          ${errorMsg ? `<span style="font-size: 0.85rem; color: var(--color-error); font-weight: 500;">${errorMsg}</span>` : ''}
        </div>
        ${loadTestcaseBtn}
      </div>
    `;

    if (status === "Runtime Error") {
      html += `
        <div class="error-output-box">${errorMsg || "Syntax Error: Please check your query variables or table joins."}</div>
      `;
    } else {
      let userHeaders = "";
      let userBody = "";
      if (userCols && Array.isArray(userCols)) {
        userHeaders = userCols.map(c => `<th>${c}</th>`).join('');
      }
      if (userRows && Array.isArray(userRows)) {
        userBody = userRows.map(row => {
          return `<tr>${row.map(val => `<td>${val === null ? 'NULL' : val}</td>`).join('')}</tr>`;
        }).join('');
      }

      let expHeaders = "";
      let expBody = "";
      if (expCols && Array.isArray(expCols)) {
        expHeaders = expCols.map(c => `<th>${c}</th>`).join('');
      }
      if (expRows && Array.isArray(expRows)) {
        expBody = expRows.map(row => {
          return `<tr>${row.map(val => `<td>${val === null ? 'NULL' : val}</td>`).join('')}</tr>`;
        }).join('');
      }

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

    // If Accepted, append user & system solutions at the bottom of the Result panel
    if (isAccepted) {
      const q = SQLPracticeQuestions.getQuestion(state.activeDifficulty, state.activeQuestionId);
      if (q) {
        // Find if the user has solved this question successfully
        const key = `${state.activeDifficulty}-${state.activeQuestionId}`;
        const userSubs = state.submissions[key] || [];
        const acceptedSub = userSubs.slice().reverse().find(sub => sub.status === "Accepted");

        let userSolutionHTML = "";
        if (acceptedSub) {
          userSolutionHTML = `
            <div class="user-solution-section" style="margin-top: 25px; margin-bottom: 25px;">
              <div class="schema-section-title" style="color: var(--color-success); border-bottom-color: rgba(46, 204, 113, 0.2); margin-bottom: 10px;">
                <i class="fa-solid fa-user-check"></i> เฉลยของคุณ (Your Accepted Solution)
              </div>
              <div class="solutions-wrapper">
                <pre class="solution-code-block" style="border-left: 4px solid var(--color-success); background: #1c241d; padding: 15px; border-radius: 6px; font-family: monospace; overflow-x: auto;">${highlightSQL(acceptedSub.code)}</pre>
              </div>
            </div>
          `;
        }

        const referenceSolutionsHTML = `
          <div class="reference-solutions-section" style="margin-top: 25px;">
            <div class="schema-section-title" style="margin-bottom: 15px;">
              <i class="fa-solid fa-circle-check"></i> วิธีคิดทั้งหมด (System Solutions)
            </div>
            <div class="solutions-wrapper" style="display: flex; flex-direction: column; gap: 20px;">
              
              <!-- SQLite -->
              <div class="dialect-solution-item">
                <div class="solution-dialect-title" style="display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: var(--text-main); font-weight: 600;">
                  <span class="dialect-badge" style="background: rgba(52, 152, 219, 0.15); color: #3498db; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem;">SQLite</span>
                  <span>SQLite Query:</span>
                </div>
                <pre class="solution-code-block" style="margin-top: 6px; background: var(--bg-main); padding: 12px; border-radius: 6px; font-family: monospace; overflow-x: auto; border: 1px solid var(--border-color);">${highlightSQL(q.solutions.sqlite)}</pre>
              </div>

              <!-- MySQL -->
              <div class="dialect-solution-item">
                <div class="solution-dialect-title" style="display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: var(--text-main); font-weight: 600;">
                  <span class="dialect-badge" style="background: rgba(230, 126, 34, 0.15); color: #e67e22; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem;">MySQL</span>
                  <span>MySQL Query:</span>
                </div>
                <pre class="solution-code-block" style="margin-top: 6px; background: var(--bg-main); padding: 12px; border-radius: 6px; font-family: monospace; overflow-x: auto; border: 1px solid var(--border-color);">${highlightSQL(q.solutions.mysql || q.solutions.sqlite)}</pre>
              </div>

              <!-- PostgreSQL -->
              <div class="dialect-solution-item">
                <div class="solution-dialect-title" style="display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: var(--text-main); font-weight: 600;">
                  <span class="dialect-badge" style="background: rgba(155, 89, 182, 0.15); color: #9b59b6; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem;">PostgreSQL</span>
                  <span>PostgreSQL Query:</span>
                </div>
                <pre class="solution-code-block" style="margin-top: 6px; background: var(--bg-main); padding: 12px; border-radius: 6px; font-family: monospace; overflow-x: auto; border: 1px solid var(--border-color);">${highlightSQL(q.solutions.postgresql || q.solutions.sqlite)}</pre>
              </div>

              <!-- Concept & Explanation -->
              <div class="solution-explanation-item" style="border-top: 1px solid var(--border-color); padding-top: 15px; margin-top: 5px;">
                <div class="solution-dialect-title" style="font-weight: 600; font-size: 0.9rem; margin-bottom: 8px; color: var(--text-main);">
                  Concept & Explanation:
                </div>
                <div class="solution-explanation" style="line-height: 1.6; font-size: 0.85rem; color: var(--text-muted);">
                  ${q.solutions.explanation.replace(/\n/g, '<br>')}
                </div>
              </div>

            </div>
          </div>
        `;
        html += userSolutionHTML + referenceSolutionsHTML;
      }
    }

    el.resultOutputContainer.innerHTML = html;

    if (failedTestcaseId !== null) {
      const btn = document.getElementById('btnLoadFailedTestcase');
      if (btn) {
        btn.addEventListener('click', () => {
          state.activeTestcaseId = failedTestcaseId;
          const testcaseTab = document.querySelector('[data-console-tab="panel-testcase"]');
          if (testcaseTab) {
            testcaseTab.click();
          }
          renderTestcase();
        });
      }
    }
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
  async function handleGoogleLogin() {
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
    
    const userObj = state.userList.find(u => u.username === displayName);
    if (userObj) {
      const enteredPassword = prompt("Enter your password for " + displayName + ":");
      if (enteredPassword === null) return;
      
      const enteredHash = await hashPassword(enteredPassword);
      if (userObj.passwordHash !== enteredHash) {
        alert("Incorrect password.");
        return;
      }
      loginAsUserDirectly(displayName);
    } else {
      const setPassword = prompt("Please set a password for your new offline Google profile (min 4 characters):");
      if (setPassword === null) return;
      if (setPassword.length < 4) {
        alert("Password must be at least 4 characters.");
        return;
      }
      
      const pwdHash = await hashPassword(setPassword);
      state.userList.push({ username: displayName, passwordHash: pwdHash });
      localStorage.setItem('sql_practice_users', JSON.stringify(state.userList));
      loginAsUserDirectly(displayName);
    }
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
