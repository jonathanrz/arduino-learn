// Estado da aplicação
const appState = {
    currentLesson: null,
    progress: JSON.parse(localStorage.getItem('arduinoLearnProgress')) || {},
    mode: 'lessons' // 'lessons' ou 'sandbox'
};

// Elementos DOM
const dom = {
    // Painéis
    lessonsPanel: document.getElementById('lessonsPanel'),
    lessonsList: document.getElementById('lessonsList'),
    
    // IDE
    codeEditor: document.getElementById('codeEditor'),
    lineNumbers: document.getElementById('lineNumbers'),
    ideTitle: document.getElementById('ideTitle'),
    
    // Botões IDE
    verifyBtn: document.getElementById('verifyBtn'),
    uploadBtn: document.getElementById('uploadBtn'),
    resetBtn: document.getElementById('resetBtn'),
    
    // Lição
    lessonTitle: document.getElementById('lessonTitle'),
    lessonDescription: document.getElementById('lessonDescription'),
    lessonObjectives: document.getElementById('lessonObjectives'),
    lessonInfo: document.getElementById('lessonInfo'),
    
    // Navegação
    prevLesson: document.getElementById('prevLesson'),
    nextLesson: document.getElementById('nextLesson'),
    checkSolution: document.getElementById('checkSolution'),
    
    // Tabs
    tabBtns: document.querySelectorAll('.tab-btn'),
    
    // Progress
    progressFill: document.getElementById('progressFill'),
    progressText: document.getElementById('progressText'),
    
    // Nav
    lessonsBtn: document.getElementById('lessonsBtn'),
    sandboxBtn: document.getElementById('sandboxBtn'),
    
    // Serial
    serialInput: document.getElementById('serialInput'),
    serialSendBtn: document.getElementById('serialSendBtn')
};

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    renderLessonsList();
    updateProgress();
    setupEventListeners();
    updateLineNumbers();
    
    // Carregar primeira lição não completada ou a primeira
    const firstIncomplete = LESSONS.find(l => !appState.progress[l.id]);
    if (firstIncomplete) {
        loadLesson(firstIncomplete.id);
    } else {
        loadLesson(1);
    }
});

// Renderizar lista de lições
function renderLessonsList() {
    dom.lessonsList.innerHTML = '';
    
    const modules = getLessonsByModule();
    
    Object.keys(modules).forEach(moduleName => {
        // Header do módulo
        const header = document.createElement('div');
        header.className = 'module-header';
        header.textContent = moduleName;
        dom.lessonsList.appendChild(header);
        
        // Lições do módulo
        modules[moduleName].forEach(lesson => {
            const item = document.createElement('div');
            item.className = 'lesson-item';
            item.dataset.id = lesson.id;
            
            if (appState.progress[lesson.id]) {
                item.classList.add('completed');
            }
            
            if (appState.currentLesson && appState.currentLesson.id === lesson.id) {
                item.classList.add('active');
            }
            
            item.innerHTML = `
                <span class="status">${appState.progress[lesson.id] ? '✅' : '📝'}</span>
                <div class="info">
                    <div class="title">${lesson.id}. ${lesson.title}</div>
                    <div class="category">${lesson.module}</div>
                </div>
            `;
            
            item.addEventListener('click', () => loadLesson(lesson.id));
            dom.lessonsList.appendChild(item);
        });
    });
}

// Carregar lição
function loadLesson(id) {
    const lesson = LESSONS.find(l => l.id === id);
    if (!lesson) return;
    
    appState.currentLesson = lesson;
    
    // Atualizar código
    dom.codeEditor.value = lesson.starterCode;
    dom.ideTitle.textContent = `lição_${id}.ino`;
    updateLineNumbers();
    
    // Atualizar info da lição
    dom.lessonTitle.textContent = `${lesson.id}. ${lesson.title}`;
    dom.lessonDescription.textContent = lesson.description;
    
    // Objetivos
    if (lesson.objectives && lesson.objectives.length) {
        dom.lessonObjectives.innerHTML = `
            <h5>🎯 Objetivos:</h5>
            <ul>
                ${lesson.objectives.map(obj => `<li>${obj}</li>`).join('')}
            </ul>
        `;
    } else {
        dom.lessonObjectives.innerHTML = '';
    }
    
    // Navegação
    dom.prevLesson.disabled = id <= 1;
    dom.nextLesson.disabled = id >= LESSONS.length;
    
    // Atualizar lista visual
    document.querySelectorAll('.lesson-item').forEach(item => {
        item.classList.remove('active');
        if (parseInt(item.dataset.id) === id) {
            item.classList.add('active');
        }
    });
    
    // Reset simulador
    simulator.reset();
}

// Setup event listeners
function setupEventListeners() {
    // Editor
    dom.codeEditor.addEventListener('input', updateLineNumbers);
    dom.codeEditor.addEventListener('keydown', handleTab);
    dom.codeEditor.addEventListener('scroll', syncScroll);
    
    // Botões IDE
    dom.verifyBtn.addEventListener('click', verifyCode);
    dom.uploadBtn.addEventListener('click', runCode);
    dom.resetBtn.addEventListener('click', resetCode);
    
    // Navegação lições
    dom.prevLesson.addEventListener('click', () => {
        if (appState.currentLesson && appState.currentLesson.id > 1) {
            loadLesson(appState.currentLesson.id - 1);
        }
    });
    
    dom.nextLesson.addEventListener('click', () => {
        if (appState.currentLesson && appState.currentLesson.id < LESSONS.length) {
            loadLesson(appState.currentLesson.id + 1);
        }
    });
    
    dom.checkSolution.addEventListener('click', checkSolution);
    
    // Tabs
    dom.tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            
            // Atualizar tabs
            dom.tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Atualizar conteúdo
            document.querySelectorAll('.output-content').forEach(c => c.classList.remove('active'));
            document.getElementById(tab === 'serial' ? 'serialMonitor' : 'consolePanel').classList.add('active');
        });
    });
    
    // Nav principal
    dom.lessonsBtn.addEventListener('click', () => {
        appState.mode = 'lessons';
        dom.lessonsBtn.classList.add('active');
        dom.sandboxBtn.classList.remove('active');
        dom.lessonsPanel.style.display = 'flex';
        dom.lessonInfo.style.display = 'block';
    });
    
    dom.sandboxBtn.addEventListener('click', () => {
        appState.mode = 'sandbox';
        dom.sandboxBtn.classList.add('active');
        dom.lessonsBtn.classList.remove('active');
        dom.lessonsPanel.style.display = 'none';
        dom.lessonInfo.style.display = 'none';
        
        // Código sandbox
        dom.codeEditor.value = `// Modo Sandbox - Experimente livremente!

void setup() {
  Serial.begin(9600);
  pinMode(13, OUTPUT);
  pinMode(2, OUTPUT);
  pinMode(3, OUTPUT);
  pinMode(4, OUTPUT);
  pinMode(5, OUTPUT);
}

void loop() {
  // Seu código aqui
  digitalWrite(13, HIGH);
  delay(500);
  digitalWrite(13, LOW);
  delay(500);
}`;
        updateLineNumbers();
        dom.ideTitle.textContent = 'sandbox.ino';
    });
    
    // Serial input
    dom.serialSendBtn.addEventListener('click', sendSerialInput);
    dom.serialInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendSerialInput();
    });
}

// Funções do editor
function updateLineNumbers() {
    const lines = dom.codeEditor.value.split('\n').length;
    dom.lineNumbers.innerHTML = Array.from({ length: lines }, (_, i) => i + 1).join('\n');
}

function syncScroll() {
    dom.lineNumbers.scrollTop = dom.codeEditor.scrollTop;
}

function handleTab(e) {
    if (e.key === 'Tab') {
        e.preventDefault();
        const start = dom.codeEditor.selectionStart;
        const end = dom.codeEditor.selectionEnd;
        const value = dom.codeEditor.value;
        
        dom.codeEditor.value = value.substring(0, start) + '  ' + value.substring(end);
        dom.codeEditor.selectionStart = dom.codeEditor.selectionEnd = start + 2;
        updateLineNumbers();
    }
}

// Funções IDE
function verifyCode() {
    const code = dom.codeEditor.value;
    simulator.verify(code);
}

function runCode() {
    const code = dom.codeEditor.value;
    if (simulator.verify(code)) {
        simulator.run(code);
    }
}

function resetCode() {
    if (appState.currentLesson) {
        dom.codeEditor.value = appState.currentLesson.starterCode;
        updateLineNumbers();
    }
    simulator.reset();
}

// Verificar solução
function checkSolution() {
    const lesson = appState.currentLesson;
    if (!lesson) return;
    
    const code = dom.codeEditor.value;
    
    // Usar validador customizado se existir
    if (lesson.validator) {
        if (lesson.validator(code)) {
            markLessonComplete(lesson.id);
            showSuccess();
        } else {
            showHint(lesson.hint);
        }
    }
}

function markLessonComplete(id) {
    appState.progress[id] = true;
    localStorage.setItem('arduinoLearnProgress', JSON.stringify(appState.progress));
    updateProgress();
    renderLessonsList();
}

function updateProgress() {
    const total = LESSONS.length;
    const completed = Object.keys(appState.progress).length;
    const percentage = (completed / total) * 100;
    
    dom.progressFill.style.setProperty('--progress', `${percentage}%`);
    dom.progressText.textContent = `${completed}/${total}`;
}

function showSuccess() {
    const lesson = appState.currentLesson;
    
    // Criar modal de sucesso
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    `;
    
    modal.innerHTML = `
        <div style="
            background: #252526;
            padding: 40px;
            border-radius: 16px;
            text-align: center;
            max-width: 400px;
            border: 2px solid #00979d;
        ">
            <div style="font-size: 4rem; margin-bottom: 20px;">🎉</div>
            <h2 style="color: #4ec9b0; margin-bottom: 10px;">Parabéns!</h2>
            <p style="color: #d4d4d4; margin-bottom: 20px;">
                Você completou a lição "${lesson.title}"!
            </p>
            <button id="continueBtn" style="
                padding: 12px 30px;
                background: #00979d;
                border: none;
                border-radius: 8px;
                color: white;
                font-size: 1rem;
                cursor: pointer;
            ">
                ${lesson.id < LESSONS.length ? 'Próxima Lição →' : 'Concluir'}
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    modal.querySelector('#continueBtn').addEventListener('click', () => {
        modal.remove();
        if (lesson.id < LESSONS.length) {
            loadLesson(lesson.id + 1);
        }
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

function showHint(hint) {
    if (!hint) return;
    
    simulator.log('console', `💡 Dica: ${hint}`, 'info');
    
    // Ativar tab de console
    dom.tabBtns.forEach(b => b.classList.remove('active'));
    document.querySelector('[data-tab="console"]').classList.add('active');
    document.querySelectorAll('.output-content').forEach(c => c.classList.remove('active'));
    document.getElementById('consolePanel').classList.add('active');
}

function sendSerialInput() {
    const value = dom.serialInput.value.trim();
    if (value) {
        const output = document.getElementById('serialOutput');
        const line = document.createElement('div');
        line.className = 'line input';
        line.textContent = `> ${value}`;
        output.appendChild(line);
        output.scrollTop = output.scrollHeight;
        dom.serialInput.value = '';
    }
}
