// Curso estruturado de C++ para Arduino
const LESSONS = [
    // === MÓDULO 1: Fundamentos ===
    {
        id: 1,
        module: "Fundamentos",
        title: "Estrutura Básica",
        description: "Todo programa Arduino tem duas funções principais: setup() e loop(). O setup() executa uma vez no início, e o loop() repete infinitamente.",
        objectives: [
            "Entender a estrutura básica de um sketch",
            "Conhecer setup() e loop()",
            "Escrever seu primeiro programa"
        ],
        starterCode: `// Meu primeiro programa Arduino

void setup() {
  // Código que executa uma vez
  
}

void loop() {
  // Código que repete sempre
  
}`,
        solution: `void setup() {

}

void loop() {

}`,
        hint: "O programa básico só precisa ter setup() e loop() definidos.",
        validator: (code) => {
            return code.includes('void setup()') && code.includes('void loop()');
        }
    },
    {
        id: 2,
        module: "Fundamentos",
        title: "Comentários",
        description: "Comentários ajudam a documentar seu código. Use // para comentários de uma linha e /* */ para múltiplas linhas.",
        objectives: [
            "Usar comentários de linha única //",
            "Usar comentários de múltiplas linhas /* */",
            "Documentar seu código"
        ],
        starterCode: `void setup() {
  // TODO: Adicione um comentário aqui explicando o que o setup faz
  
}

void loop() {
  /* TODO: Adicione um comentário
     de múltiplas linhas aqui */
  
}`,
        solution: `// comentário`,
        hint: "Comentários começam com // ou são envolvidos por /* */",
        validator: (code) => {
            return (code.includes('//') && code.split('//').length > 2) || code.includes('/*');
        }
    },
    {
        id: 3,
        module: "Fundamentos",
        title: "Serial.begin()",
        description: "O Serial Monitor permite comunicação entre Arduino e computador. Primeiro, inicialize com Serial.begin(9600) no setup().",
        objectives: [
            "Inicializar comunicação serial",
            "Entender baud rate (9600)",
            "Preparar para enviar dados"
        ],
        starterCode: `void setup() {
  // Inicialize a comunicação serial a 9600 baud
  
}

void loop() {
  
}`,
        solution: `Serial.begin(9600)`,
        hint: "Use Serial.begin(9600); dentro do setup()",
        validator: (code) => {
            return code.includes('Serial.begin(') && code.includes('9600');
        }
    },
    {
        id: 4,
        module: "Fundamentos",
        title: "Serial.println()",
        description: "Para enviar texto ao Serial Monitor, use Serial.println(). Execute e veja a saída no painel Serial Monitor!",
        objectives: [
            "Enviar texto para o Serial Monitor",
            "Diferença entre print() e println()",
            "Ver output no simulador"
        ],
        starterCode: `void setup() {
  Serial.begin(9600);
  // Imprima "Olá Arduino!" no Serial Monitor
  
}

void loop() {
  
}`,
        solution: `Serial.println("Olá Arduino!")`,
        expectedOutput: "Olá Arduino!",
        hint: "Use Serial.println(\"Olá Arduino!\"); - não esqueça das aspas!",
        validator: (code) => {
            return code.includes('Serial.println(') && code.includes('"');
        }
    },

    // === MÓDULO 2: Variáveis ===
    {
        id: 5,
        module: "Variáveis",
        title: "Tipos de Variáveis",
        description: "Variáveis guardam dados. Em C++, você precisa declarar o tipo: int (números inteiros), float (decimais), char (caracteres), bool (true/false).",
        objectives: [
            "Declarar variáveis int",
            "Entender tipos de dados",
            "Usar variáveis em Serial.println()"
        ],
        starterCode: `void setup() {
  Serial.begin(9600);
  
  // Declare uma variável int chamada 'idade' com valor 25
  
  
  // Imprima o valor da variável
  Serial.println(idade);
}

void loop() {
  
}`,
        solution: `int idade = 25`,
        expectedOutput: "25",
        hint: "Sintaxe: int nomeVariavel = valor;",
        validator: (code) => {
            return code.includes('int ') && code.includes('idade') && code.includes('= 25');
        }
    },
    {
        id: 6,
        module: "Variáveis",
        title: "Operações Matemáticas",
        description: "C++ suporta operações: + (soma), - (subtração), * (multiplicação), / (divisão), % (resto).",
        objectives: [
            "Realizar operações com variáveis",
            "Armazenar resultados",
            "Imprimir cálculos"
        ],
        starterCode: `void setup() {
  Serial.begin(9600);
  
  int a = 10;
  int b = 3;
  
  // Calcule a soma de a + b e guarde em 'soma'
  
  
  Serial.println(soma);
}

void loop() {
  
}`,
        solution: `int soma = a + b`,
        expectedOutput: "13",
        hint: "Declare: int soma = a + b;",
        validator: (code) => {
            return code.includes('soma') && code.includes('a + b');
        }
    },
    {
        id: 7,
        module: "Variáveis",
        title: "Constantes",
        description: "Use 'const' para valores que não mudam. É uma boa prática para pinos e configurações fixas.",
        objectives: [
            "Declarar constantes com const",
            "Entender quando usar constantes",
            "Boas práticas de programação"
        ],
        starterCode: `// Declare uma constante para o pino do LED (pino 13)


void setup() {
  Serial.begin(9600);
  Serial.println(LED_PIN);
}

void loop() {
  
}`,
        solution: `const int LED_PIN = 13`,
        expectedOutput: "13",
        hint: "Sintaxe: const int NOME = valor;",
        validator: (code) => {
            return code.includes('const int') && code.includes('13');
        }
    },

    // === MÓDULO 3: Controle Digital ===
    {
        id: 8,
        module: "Controle Digital",
        title: "pinMode()",
        description: "Antes de usar um pino, configure-o como INPUT ou OUTPUT usando pinMode(pino, modo).",
        objectives: [
            "Configurar pinos como OUTPUT",
            "Entender INPUT e OUTPUT",
            "Preparar para controlar LEDs"
        ],
        starterCode: `const int LED = 13;

void setup() {
  // Configure o pino LED como saída (OUTPUT)
  
}

void loop() {
  
}`,
        solution: `pinMode(LED, OUTPUT)`,
        hint: "Use pinMode(LED, OUTPUT);",
        validator: (code) => {
            return code.includes('pinMode(') && code.includes('OUTPUT');
        }
    },
    {
        id: 9,
        module: "Controle Digital",
        title: "digitalWrite()",
        description: "Para ligar ou desligar um pino digital, use digitalWrite(pino, HIGH) ou digitalWrite(pino, LOW). HIGH = 5V, LOW = 0V.",
        objectives: [
            "Ligar um LED com HIGH",
            "Desligar com LOW",
            "Ver o LED acender no simulador"
        ],
        starterCode: `const int LED = 13;

void setup() {
  pinMode(LED, OUTPUT);
  
  // Ligue o LED (HIGH)
  
}

void loop() {
  
}`,
        solution: `digitalWrite(LED, HIGH)`,
        expectedLed: { pin: 13, state: true },
        hint: "Use digitalWrite(LED, HIGH);",
        validator: (code) => {
            return code.includes('digitalWrite(') && code.includes('HIGH');
        }
    },
    {
        id: 10,
        module: "Controle Digital",
        title: "Blink - Piscar LED",
        description: "O clássico exemplo Blink! Use delay(ms) para pausar a execução. 1000ms = 1 segundo.",
        objectives: [
            "Usar delay() para temporização",
            "Criar efeito de piscar",
            "Entender o loop infinito"
        ],
        starterCode: `const int LED = 13;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  digitalWrite(LED, HIGH);  // Liga
  delay(1000);              // Espera 1 segundo
  
  // Desligue o LED e espere mais 1 segundo
  
  
}`,
        solution: `digitalWrite(LED, LOW)`,
        hint: "Adicione digitalWrite(LED, LOW); e delay(1000);",
        validator: (code) => {
            return code.includes('digitalWrite') && code.includes('LOW') && 
                   code.split('delay').length >= 3;
        }
    },

    // === MÓDULO 4: Condicionais ===
    {
        id: 11,
        module: "Condicionais",
        title: "if Statement",
        description: "Use 'if' para executar código apenas quando uma condição for verdadeira.",
        objectives: [
            "Sintaxe do if",
            "Condições booleanas",
            "Controle de fluxo"
        ],
        starterCode: `void setup() {
  Serial.begin(9600);
  
  int temperatura = 30;
  
  // Se temperatura for maior que 25, imprima "Quente!"
  
  
}

void loop() {
  
}`,
        solution: `if (temperatura > 25)`,
        expectedOutput: "Quente!",
        hint: "Sintaxe: if (condição) { código }",
        validator: (code) => {
            return code.includes('if') && code.includes('temperatura') && code.includes('25');
        }
    },
    {
        id: 12,
        module: "Condicionais",
        title: "if-else",
        description: "Use 'else' para executar código alternativo quando a condição do 'if' for falsa.",
        objectives: [
            "Usar else para alternativas",
            "Comparadores: >, <, ==, !=",
            "Decisões binárias"
        ],
        starterCode: `void setup() {
  Serial.begin(9600);
  
  int nota = 6;
  
  if (nota >= 7) {
    Serial.println("Aprovado!");
  }
  // Adicione um else para imprimir "Reprovado!"
  
  
}

void loop() {
  
}`,
        solution: `else`,
        expectedOutput: "Reprovado!",
        hint: "Adicione: else { Serial.println(\"Reprovado!\"); }",
        validator: (code) => {
            return code.includes('else') && code.includes('Reprovado');
        }
    },
    {
        id: 13,
        module: "Condicionais",
        title: "digitalRead()",
        description: "Use digitalRead(pino) para ler o estado de um botão. Retorna HIGH ou LOW. Clique no botão D6 no simulador!",
        objectives: [
            "Ler entrada digital",
            "Reagir a botões",
            "Entrada + Saída combinadas"
        ],
        starterCode: `const int BOTAO = 6;
const int LED = 13;

void setup() {
  pinMode(BOTAO, INPUT);
  pinMode(LED, OUTPUT);
}

void loop() {
  // Leia o estado do botão
  int estado = digitalRead(BOTAO);
  
  // Se o botão estiver pressionado (HIGH), ligue o LED
  
  
}`,
        solution: `if (estado == HIGH)`,
        hint: "if (estado == HIGH) { digitalWrite(LED, HIGH); }",
        validator: (code) => {
            return code.includes('digitalRead(') && code.includes('if') && code.includes('HIGH');
        },
        interactive: true
    },

    // === MÓDULO 5: Loops ===
    {
        id: 14,
        module: "Loops",
        title: "for Loop",
        description: "O loop 'for' repete código um número específico de vezes. Sintaxe: for(início; condição; incremento)",
        objectives: [
            "Sintaxe do for",
            "Contadores",
            "Repetição controlada"
        ],
        starterCode: `void setup() {
  Serial.begin(9600);
  
  // Imprima os números de 1 a 5 usando for
  
  
}

void loop() {
  
}`,
        solution: `for (int i = 1; i <= 5; i++)`,
        expectedOutput: "1\n2\n3\n4\n5",
        hint: "for (int i = 1; i <= 5; i++) { Serial.println(i); }",
        validator: (code) => {
            return code.includes('for') && code.includes('int i') && code.includes('i++');
        }
    },
    {
        id: 15,
        module: "Loops",
        title: "while Loop",
        description: "O loop 'while' repete enquanto uma condição for verdadeira.",
        objectives: [
            "Sintaxe do while",
            "Condições de parada",
            "Evitar loops infinitos"
        ],
        starterCode: `void setup() {
  Serial.begin(9600);
  
  int contador = 0;
  
  // Use while para contar até 3
  while (contador < 3) {
    Serial.println(contador);
    // Incremente o contador
    
  }
}

void loop() {
  
}`,
        solution: `contador++`,
        expectedOutput: "0\n1\n2",
        hint: "Adicione contador++; ou contador = contador + 1;",
        validator: (code) => {
            return code.includes('while') && (code.includes('contador++') || code.includes('contador +=') || code.includes('contador = contador + 1'));
        }
    },

    // === MÓDULO 6: Analógico ===
    {
        id: 16,
        module: "Analógico",
        title: "analogRead()",
        description: "analogRead() lê valores de 0-1023 de pinos analógicos (A0-A5). Use o potenciômetro no simulador!",
        objectives: [
            "Ler valores analógicos",
            "Faixa 0-1023",
            "Usar potenciômetro"
        ],
        starterCode: `void setup() {
  Serial.begin(9600);
}

void loop() {
  // Leia o valor do potenciômetro em A0
  int valor = analogRead(A0);
  
  Serial.println(valor);
  delay(100);
}`,
        solution: `analogRead(A0)`,
        hint: "Use analogRead(A0) e mova o potenciômetro!",
        validator: (code) => {
            return code.includes('analogRead(') && code.includes('A0');
        },
        interactive: true
    },
    {
        id: 17,
        module: "Analógico",
        title: "analogWrite() - PWM",
        description: "analogWrite() cria saída PWM (0-255) para controlar brilho de LEDs ou velocidade de motores. Só funciona em pinos PWM (~).",
        objectives: [
            "Usar PWM",
            "Faixa 0-255",
            "Controlar intensidade"
        ],
        starterCode: `const int LED = 5;  // Pino PWM

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  // Aumente o brilho gradualmente
  for (int brilho = 0; brilho <= 255; brilho += 5) {
    // Escreva o valor PWM no LED
    
    delay(30);
  }
}`,
        solution: `analogWrite(LED, brilho)`,
        hint: "Use analogWrite(LED, brilho);",
        validator: (code) => {
            return code.includes('analogWrite(') && code.includes('brilho');
        }
    },
    {
        id: 18,
        module: "Analógico",
        title: "map()",
        description: "map() converte um valor de uma faixa para outra. Útil para converter analogRead (0-1023) para analogWrite (0-255).",
        objectives: [
            "Converter faixas de valores",
            "Sintaxe do map()",
            "Aplicações práticas"
        ],
        starterCode: `void setup() {
  Serial.begin(9600);
}

void loop() {
  int leitura = analogRead(A0);  // 0-1023
  
  // Converta para faixa 0-255 usando map()
  int pwm = map(leitura, 0, 1023, 0, 255);
  
  Serial.println(pwm);
  delay(100);
}`,
        solution: `map(leitura, 0, 1023, 0, 255)`,
        hint: "map(valor, minOrigem, maxOrigem, minDestino, maxDestino)",
        validator: (code) => {
            return code.includes('map(') && code.includes('0, 1023') && code.includes('0, 255');
        },
        interactive: true
    },

    // === MÓDULO 7: Funções ===
    {
        id: 19,
        module: "Funções",
        title: "Criar Funções",
        description: "Funções organizam código em blocos reutilizáveis. Defina com: tipo nomeFuncao() { código }",
        objectives: [
            "Criar funções próprias",
            "Organizar código",
            "Reutilização"
        ],
        starterCode: `// Crie uma função que pisca o LED 3 vezes
void piscar3x() {
  for (int i = 0; i < 3; i++) {
    digitalWrite(13, HIGH);
    delay(200);
    digitalWrite(13, LOW);
    delay(200);
  }
}

void setup() {
  pinMode(13, OUTPUT);
  // Chame a função piscar3x aqui
  
}

void loop() {
  
}`,
        solution: `piscar3x()`,
        hint: "Chame a função: piscar3x();",
        validator: (code) => {
            return code.includes('void piscar3x()') && code.match(/piscar3x\(\);/);
        }
    },
    {
        id: 20,
        module: "Funções",
        title: "Funções com Parâmetros",
        description: "Funções podem receber parâmetros para serem mais flexíveis.",
        objectives: [
            "Passar parâmetros",
            "Funções flexíveis",
            "Retornar valores"
        ],
        starterCode: `// Função que pisca um LED N vezes
void piscar(int pino, int vezes) {
  for (int i = 0; i < vezes; i++) {
    digitalWrite(pino, HIGH);
    delay(200);
    digitalWrite(pino, LOW);
    delay(200);
  }
}

void setup() {
  pinMode(13, OUTPUT);
  pinMode(2, OUTPUT);
  
  // Pisque o LED 13 duas vezes
  piscar(13, 2);
  
  // Pisque o LED 2 cinco vezes
  
}

void loop() {
  
}`,
        solution: `piscar(2, 5)`,
        hint: "Chame: piscar(2, 5);",
        validator: (code) => {
            return code.includes('piscar(2, 5)') || code.includes('piscar(2,5)');
        }
    }
];

// Agrupar lições por módulo
function getLessonsByModule() {
    const modules = {};
    LESSONS.forEach(lesson => {
        if (!modules[lesson.module]) {
            modules[lesson.module] = [];
        }
        modules[lesson.module].push(lesson);
    });
    return modules;
}
