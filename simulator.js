// Simulador Arduino
class ArduinoSimulator {
    constructor() {
        this.running = false;
        this.pins = {};
        this.serialBuffer = [];
        this.variables = {};
        this.loopInterval = null;
        this.setupExecuted = false;
        this.loopCount = 0;
        this.maxLoops = 100; // Limite de loops para evitar travamento
        
        // Estado dos componentes
        this.components = {
            leds: { 2: false, 3: false, 4: false, 5: false, 13: false },
            buttons: { 6: false, 7: false },
            potentiometer: { A0: 512 },
            servo: { 9: 90 },
            lcd: { row0: '', row1: '' }
        };
        
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        // Potenciômetro
        const pot = document.getElementById('potA0');
        if (pot) {
            pot.addEventListener('input', (e) => {
                this.components.potentiometer.A0 = parseInt(e.target.value);
                document.getElementById('potA0Value').textContent = e.target.value;
            });
        }
        
        // Botões
        ['btn6', 'btn7'].forEach(id => {
            const btn = document.getElementById(id);
            if (btn) {
                const pin = parseInt(btn.dataset.pin);
                btn.addEventListener('mousedown', () => {
                    this.components.buttons[pin] = true;
                    btn.classList.add('pressed');
                });
                btn.addEventListener('mouseup', () => {
                    this.components.buttons[pin] = false;
                    btn.classList.remove('pressed');
                });
                btn.addEventListener('mouseleave', () => {
                    this.components.buttons[pin] = false;
                    btn.classList.remove('pressed');
                });
            }
        });
    }
    
    // Funções Arduino simuladas
    pinMode(pin, mode) {
        this.pins[pin] = { mode: mode, value: 0 };
    }
    
    digitalWrite(pin, value) {
        if (this.pins[pin]) {
            this.pins[pin].value = value;
        }
        // Atualizar LED visual
        const isHigh = value === 'HIGH' || value === 1 || value === true;
        this.components.leds[pin] = isHigh;
        this.updateLED(pin, isHigh);
    }
    
    digitalRead(pin) {
        if (this.components.buttons[pin] !== undefined) {
            return this.components.buttons[pin] ? 'HIGH' : 'LOW';
        }
        return this.pins[pin]?.value || 'LOW';
    }
    
    analogRead(pin) {
        const pinName = typeof pin === 'string' ? pin : `A${pin}`;
        return this.components.potentiometer[pinName] || 0;
    }
    
    analogWrite(pin, value) {
        // PWM simulation
        const brightness = Math.min(255, Math.max(0, value));
        this.components.leds[pin] = brightness > 0;
        this.updateLED(pin, brightness > 0, brightness / 255);
    }
    
    delay(ms) {
        // Em simulação, delay é ignorado mas podemos registrar
        return ms;
    }
    
    serialBegin(baud) {
        this.serialBaud = baud;
        this.log('console', `Serial inicializado a ${baud} baud`, 'info');
    }
    
    serialPrint(value, newline = false) {
        const text = String(value);
        this.serialBuffer.push(text + (newline ? '\n' : ''));
        this.updateSerialMonitor(text, newline);
    }
    
    serialPrintln(value) {
        this.serialPrint(value, true);
    }
    
    map(value, inMin, inMax, outMin, outMax) {
        return Math.round((value - inMin) * (outMax - outMin) / (inMax - inMin) + outMin);
    }
    
    // Atualizar componentes visuais
    updateLED(pin, state, intensity = 1) {
        const ledId = `led${pin}`;
        const led = document.getElementById(ledId);
        if (led) {
            const ledElement = led.classList.contains('led') ? led : led.querySelector('.led');
            if (ledElement) {
                if (state) {
                    ledElement.classList.add('on');
                    ledElement.style.opacity = intensity;
                } else {
                    ledElement.classList.remove('on');
                    ledElement.style.opacity = 1;
                }
            }
        }
    }
    
    updateServo(angle) {
        const arm = document.getElementById('servoArm');
        const display = document.getElementById('servoAngle');
        if (arm) {
            arm.style.transform = `translateX(-50%) rotate(${angle - 90}deg)`;
        }
        if (display) {
            display.textContent = `${angle}°`;
        }
    }
    
    updateLCD(row, text) {
        const rowElement = document.getElementById(`lcdRow${row}`);
        if (rowElement) {
            // Pad to 16 chars
            const paddedText = text.padEnd(16, '_').substring(0, 16);
            rowElement.textContent = paddedText;
        }
    }
    
    updateSerialMonitor(text, newline) {
        const output = document.getElementById('serialOutput');
        if (output) {
            const line = document.createElement('div');
            line.className = 'line output';
            line.textContent = text;
            output.appendChild(line);
            output.scrollTop = output.scrollHeight;
        }
    }
    
    log(target, message, type = 'info') {
        const output = document.getElementById(target === 'console' ? 'consoleOutput' : 'serialOutput');
        if (output) {
            const line = document.createElement('div');
            line.className = type;
            line.textContent = message;
            output.appendChild(line);
            output.scrollTop = output.scrollHeight;
        }
    }
    
    clearOutputs() {
        document.getElementById('serialOutput').innerHTML = '';
        document.getElementById('consoleOutput').innerHTML = '';
    }
    
    reset() {
        this.running = false;
        this.setupExecuted = false;
        this.loopCount = 0;
        this.serialBuffer = [];
        this.pins = {};
        this.variables = {};
        
        if (this.loopInterval) {
            clearInterval(this.loopInterval);
            this.loopInterval = null;
        }
        
        // Reset all LEDs
        Object.keys(this.components.leds).forEach(pin => {
            this.components.leds[pin] = false;
            this.updateLED(pin, false);
        });
        
        // Reset servo
        this.updateServo(90);
        
        // Reset LCD
        this.updateLCD(0, '');
        this.updateLCD(1, '');
        
        this.clearOutputs();
        this.updateStatus(false);
    }
    
    updateStatus(running) {
        const status = document.getElementById('simStatus');
        if (status) {
            status.textContent = running ? '▶️ Executando' : '⏸️ Parado';
            status.className = 'sim-status' + (running ? ' running' : '');
        }
    }
    
    // Parser e executor do código
    parseCode(code) {
        // Limpar código
        let cleanCode = code
            .replace(/\/\/.*$/gm, '') // Remove comentários de linha
            .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comentários de bloco
            .trim();
        
        // Extrair funções setup e loop
        const setupMatch = cleanCode.match(/void\s+setup\s*\(\s*\)\s*\{([\s\S]*?)\}(?=\s*void|\s*$)/);
        const loopMatch = cleanCode.match(/void\s+loop\s*\(\s*\)\s*\{([\s\S]*?)\}(?=\s*void|\s*$)/);
        
        // Extrair variáveis globais e funções customizadas
        const globalCode = cleanCode
            .replace(/void\s+setup\s*\(\s*\)\s*\{[\s\S]*?\}/, '')
            .replace(/void\s+loop\s*\(\s*\)\s*\{[\s\S]*?\}/, '')
            .trim();
        
        return {
            global: globalCode,
            setup: setupMatch ? setupMatch[1].trim() : '',
            loop: loopMatch ? loopMatch[1].trim() : ''
        };
    }
    
    executeCode(code) {
        const sim = this;
        
        // Criar contexto de execução
        const context = {
            // Constantes
            HIGH: 'HIGH',
            LOW: 'LOW',
            INPUT: 'INPUT',
            OUTPUT: 'OUTPUT',
            A0: 'A0',
            A1: 'A1',
            A2: 'A2',
            
            // Funções Arduino
            pinMode: (pin, mode) => sim.pinMode(pin, mode),
            digitalWrite: (pin, value) => sim.digitalWrite(pin, value),
            digitalRead: (pin) => sim.digitalRead(pin),
            analogRead: (pin) => sim.analogRead(pin),
            analogWrite: (pin, value) => sim.analogWrite(pin, value),
            delay: (ms) => sim.delay(ms),
            map: (v, i1, i2, o1, o2) => sim.map(v, i1, i2, o1, o2),
            
            // Serial
            Serial: {
                begin: (baud) => sim.serialBegin(baud),
                print: (val) => sim.serialPrint(val),
                println: (val) => sim.serialPrintln(val)
            }
        };
        
        // Converter código Arduino para JavaScript
        let jsCode = code
            // Tipos
            .replace(/\bint\s+/g, 'let ')
            .replace(/\bfloat\s+/g, 'let ')
            .replace(/\blong\s+/g, 'let ')
            .replace(/\bbool\s+/g, 'let ')
            .replace(/\bboolean\s+/g, 'let ')
            .replace(/\bchar\s+/g, 'let ')
            .replace(/\bString\s+/g, 'let ')
            .replace(/\bconst\s+int\s+/g, 'const ')
            .replace(/\bconst\s+float\s+/g, 'const ')
            // Serial
            .replace(/Serial\.begin/g, 'Serial.begin')
            .replace(/Serial\.print\(/g, 'Serial.print(')
            .replace(/Serial\.println\(/g, 'Serial.println(');
        
        return { code: jsCode, context };
    }
    
    run(code) {
        this.reset();
        this.running = true;
        this.updateStatus(true);
        
        try {
            const parsed = this.parseCode(code);
            const { context } = this.executeCode(code);
            
            // Criar função para executar código com contexto
            const executeWithContext = (codeStr) => {
                const keys = Object.keys(context);
                const values = Object.values(context);
                
                // Converter código Arduino para JS
                let jsCode = codeStr
                    .replace(/\bint\s+/g, 'let ')
                    .replace(/\bfloat\s+/g, 'let ')
                    .replace(/\blong\s+/g, 'let ')
                    .replace(/\bbool\s+/g, 'let ')
                    .replace(/\bboolean\s+/g, 'let ')
                    .replace(/\bchar\s+/g, 'let ')
                    .replace(/\bString\s+/g, 'let ')
                    .replace(/\bconst\s+int\s+/g, 'const ')
                    .replace(/\bconst\s+float\s+/g, 'const ')
                    .replace(/\bvoid\s+/g, 'function ');
                
                const fn = new Function(...keys, jsCode);
                return fn(...values);
            };
            
            // Executar código global (constantes, funções)
            if (parsed.global) {
                try {
                    executeWithContext(parsed.global);
                } catch (e) {
                    // Ignorar erros em código global (funções personalizadas)
                }
            }
            
            // Executar setup
            if (parsed.setup) {
                executeWithContext(parsed.setup);
                this.log('console', '✓ setup() executado', 'success');
            }
            
            // Executar loop (limitado)
            if (parsed.loop) {
                this.loopCount = 0;
                this.loopInterval = setInterval(() => {
                    if (!this.running || this.loopCount >= this.maxLoops) {
                        this.stop();
                        return;
                    }
                    
                    try {
                        executeWithContext(parsed.loop);
                        this.loopCount++;
                    } catch (e) {
                        this.log('console', `Erro no loop: ${e.message}`, 'error');
                        this.stop();
                    }
                }, 100);
            }
            
            this.log('console', '▶ Simulação iniciada', 'success');
            
        } catch (error) {
            this.log('console', `Erro: ${error.message}`, 'error');
            this.running = false;
            this.updateStatus(false);
        }
    }
    
    verify(code) {
        this.clearOutputs();
        
        try {
            const parsed = this.parseCode(code);
            
            if (!code.includes('void setup()')) {
                this.log('console', '⚠ Falta função setup()', 'error');
                return false;
            }
            
            if (!code.includes('void loop()')) {
                this.log('console', '⚠ Falta função loop()', 'error');
                return false;
            }
            
            // Verificação básica de sintaxe
            const openBraces = (code.match(/\{/g) || []).length;
            const closeBraces = (code.match(/\}/g) || []).length;
            
            if (openBraces !== closeBraces) {
                this.log('console', '⚠ Chaves desbalanceadas { }', 'error');
                return false;
            }
            
            const openParens = (code.match(/\(/g) || []).length;
            const closeParens = (code.match(/\)/g) || []).length;
            
            if (openParens !== closeParens) {
                this.log('console', '⚠ Parênteses desbalanceados ( )', 'error');
                return false;
            }
            
            this.log('console', '✓ Compilação bem-sucedida!', 'success');
            return true;
            
        } catch (error) {
            this.log('console', `Erro de compilação: ${error.message}`, 'error');
            return false;
        }
    }
    
    stop() {
        this.running = false;
        if (this.loopInterval) {
            clearInterval(this.loopInterval);
            this.loopInterval = null;
        }
        this.updateStatus(false);
        this.log('console', '⏹ Simulação parada', 'info');
    }
    
    getSerialOutput() {
        return this.serialBuffer.join('');
    }
}

// Instância global do simulador
const simulator = new ArduinoSimulator();
