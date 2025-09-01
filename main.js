let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const navButtons = document.querySelectorAll(".nav-btn");
const slideCounter = document.getElementById("slide-counter");
const progressBar = document.getElementById("progress-bar");

// Calculator state
let calcDisplay = "0";
let calcPrevious = null;
let calcOperation = null;
let calcWaitingForOperand = false;

function showSlide(index) {
	// Hide all slides
	slides.forEach((slide) => {
		slide.classList.remove("active");
		slide.style.display = "none";
	});

	// Remove active class from all nav buttons
	navButtons.forEach((btn) => btn.classList.remove("active"));

	// Show current slide
	if (slides[index]) {
		slides[index].classList.add("active");
		slides[index].style.display = "block";
	}

	// Activate current nav button
	if (navButtons[index]) {
		navButtons[index].classList.add("active");
	}

	currentSlide = index;
	slideCounter.textContent = `${index + 1} / ${slides.length}`;
	progressBar.style.width = `${((index + 1) / slides.length) * 100}%`;
}

function saudar(nome) {
	return "Olá, " + nome + "!";
}

function testarSobrecarga(tipo) {
	const output = document.getElementById("sobrecarga-output");

	switch (tipo) {
		case "int":
			output.innerHTML = `
<pre><span class="text-accent-blue">Sobrecarga - Inteiros:</span>

<span class="text-accent-yellow">somar</span>(5, 3)
<span class="text-accent-green">Método usado:</span> <span class="text-accent-blue">public int</span> <span class="text-accent-yellow">somar</span><span class="text-gray-300">(int a, int b)</span>
<span class="text-accent-purple">Resultado:</span> ${5 + 3}</pre>
                    `;
			break;
		case "double":
			output.innerHTML = `
<pre><span class="text-accent-purple">Sobrecarga - Decimais:</span>

<span class="text-accent-yellow">somar</span>(5.5, 3.2)
<span class="text-accent-green">Método usado:</span> <span class="text-accent-blue">public double</span> <span class="text-accent-yellow">somar</span><span class="text-gray-300">(double a, double b)</span>
<span class="text-accent-purple">Resultado:</span> ${(5.5 + 3.2).toFixed(1)}</pre>
                    `;
			break;
		case "tres":
			output.innerHTML = `
<pre><span class="text-accent-green">Sobrecarga - Três Números:</span>

<span class="text-accent-yellow">somar</span>(2, 4, 6)
<span class="text-accent-green">Método usado:</span> <span class="text-accent-blue">public int</span> <span class="text-accent-yellow">somar</span><span class="text-gray-300">(int a, int b, int c)</span>
<span class="text-accent-purple">Resultado:</span> ${2 + 4 + 6}</pre>
                    `;
			break;
		case "array": {
			const arr = [1, 2, 3, 4, 5];
			const soma = arr.reduce((a, b) => a + b, 0);
			output.innerHTML = `
<pre><span class="text-accent-orange">Sobrecarga - Array:</span>

<span class="text-accent-yellow">somar</span>([1, 2, 3, 4, 5])
<span class="text-accent-green">Método usado:</span> <span class="text-accent-blue">public int</span> <span class="text-accent-yellow">somar</span><span class="text-gray-300">(int[] numeros)</span>
<span class="text-accent-purple">Resultado:</span> ${soma}</pre>
                    `;
			break;
		}
	}
}

// Calculator functions
function updateCalcDisplay() {
	document.getElementById("calc-display").textContent = calcDisplay;
}

function adicionarNumero(num) {
	if (calcWaitingForOperand) {
		calcDisplay = num;
		calcWaitingForOperand = false;
	} else {
		calcDisplay = calcDisplay === "0" ? num : calcDisplay + num;
	}
	updateCalcDisplay();
}

function calcularOperacao(nextOperation) {
	const inputValue = parseFloat(calcDisplay);

	if (nextOperation === "limpar") {
		calcDisplay = "0";
		calcPrevious = null;
		calcOperation = null;
		calcWaitingForOperand = false;
		updateCalcDisplay();
		return;
	}

	if (nextOperation === "porcentagem") {
		const result = inputValue / 100;
		calcDisplay = String(result);
		calcPrevious = null;
		calcOperation = null;
		calcWaitingForOperand = true;
		updateCalcDisplay();
		return;
	}

	if (nextOperation === "igual") {
		if (calcOperation && calcPrevious !== null) {
			const newValue = calculate(calcPrevious, inputValue, calcOperation);
			calcDisplay = String(newValue);
			calcPrevious = null;
			calcOperation = null;
			calcWaitingForOperand = true;
			updateCalcDisplay();
		}
		return;
	}

	if (calcPrevious === null) {
		calcPrevious = inputValue;
	} else if (calcOperation) {
		const currentValue = calcPrevious || 0;
		const newValue = calculate(currentValue, inputValue, calcOperation);
		calcDisplay = String(newValue);
		calcPrevious = newValue;
		updateCalcDisplay();
	}

	calcWaitingForOperand = true;
	calcOperation = nextOperation;
}

function calculate(firstOperand, secondOperand, operation) {
	switch (operation) {
		case "somar":
			return firstOperand + secondOperand;
		case "subtrair":
			return firstOperand - secondOperand;
		case "multiplicar":
			return firstOperand * secondOperand;
		case "dividir":
			return firstOperand / secondOperand;
		default:
			return secondOperand;
	}
}

function testarUtilitario(tipo) {
	const output = document.getElementById("util-output");

	switch (tipo) {
		case "email": {
			const email = "usuario@exemplo.com";
			output.innerHTML = `
<pre><span class="text-accent-blue">Validação de Email:</span>

<span class="text-accent-green">Utilitarios</span>.<span class="text-accent-yellow">isEmailValido</span>("${email}")
<span class="text-accent-green">Resultado:</span> ${email.includes("@") && email.includes(".")}
<span class="text-accent-purple">Método estático usado</span></pre>
                    `;
			break;
		}
		case "cpf":
			output.innerHTML = `
<pre><span class="text-accent-green">Formatação de CPF:</span>

<span class="text-accent-green">Utilitarios</span>.<span class="text-accent-yellow">formatarCPF</span>("12345678901")
<span class="text-accent-green">Resultado:</span> 123.456.789-01
<span class="text-accent-purple">Método estático usado</span></pre>
                    `;
			break;
		case "telefone":
			output.innerHTML = `
<pre><span class="text-accent-orange">Formatação de Telefone:</span>

<span class="text-accent-green">Utilitarios</span>.<span class="text-accent-yellow">formatarTelefone</span>("11987654321")
<span class="text-accent-green">Resultado:</span> (11) 98765-4321
<span class="text-accent-purple">Método estático usado</span></pre>
                    `;
			break;
		case "temperatura": {
			const celsius = 25;
			const fahrenheit = (celsius * 9) / 5 + 32;
			output.innerHTML = `
<pre><span class="text-accent-blue">Conversão de Temperatura:</span>

<span class="text-accent-green">Utilitarios</span>.<span class="text-accent-yellow">celsiusParaFahrenheit</span>(${celsius})
<span class="text-accent-green">Resultado:</span> ${fahrenheit}°F
<span class="text-accent-purple">Método estático usado</span></pre>
                    `;
			break;
		}
		case "distancia":
			output.innerHTML = `
<pre><span class="text-accent-purple">Conversão de Distância:</span>

<span class="text-accent-green">Utilitarios</span>.<span class="text-accent-yellow">metrosParaKm</span>(1500)
<span class="text-accent-green">Resultado:</span> 1.5 km
<span class="text-accent-purple">Método estático usado</span></pre>
                    `;
			break;
		case "senha": {
			const senha = Math.random().toString(36).substring(2, 10);
			output.innerHTML = `
<pre><span class="text-accent-pink">Geração de Senha:</span>

<span class="text-accent-green">Utilitarios</span>.<span class="text-accent-yellow">gerarSenhaAleatoria</span>(8)
<span class="text-accent-green">Resultado:</span> ${senha}
<span class="text-accent-purple">Método estático usado</span></pre>
                    `;
			break;
		}
	}
}

function mostrarSolucao(exercicio) {
	const solutions = {
		pessoa: `
<pre><span class="text-accent-green">Solução - Classe Pessoa:</span>

<span class="text-accent-blue">public class</span> <span class="text-accent-yellow">Pessoa</span> <span class="text-gray-300">{</span><br>
<span class="text-accent-green">&nbsp;&nbsp;&nbsp;&nbsp;private String nome;</span><br>
<span class="text-accent-green">&nbsp;&nbsp;&nbsp;&nbsp;private int idade;</span><br>
<span class="text-accent-green">&nbsp;&nbsp;&nbsp;&nbsp;private double altura, peso;</span><br><br>
<span class="text-gray-400">&nbsp;&nbsp;&nbsp;&nbsp;// Construtores sobrecarregados</span><br>
<span class="text-accent-blue">&nbsp;&nbsp;&nbsp;&nbsp;public</span> <span class="text-accent-yellow">Pessoa</span><span class="text-gray-300">(String nome, int idade) {</span><br>
<span class="text-accent-pink">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;this</span><span class="text-gray-300">(nome, idade, 0.0, 0.0);</span><br>
<span class="text-gray-300">&nbsp;&nbsp;&nbsp;&nbsp;}</span><br><br>
<span class="text-accent-blue">&nbsp;&nbsp;&nbsp;&nbsp;public double</span> <span class="text-accent-yellow">calcularIMC</span><span class="text-gray-300">() {</span><br>
<span class="text-accent-pink">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;return</span> <span class="text-gray-300">peso / (altura * altura);</span><br>
<span class="text-gray-300">&nbsp;&nbsp;&nbsp;&nbsp;}</span><br><br>
<span class="text-accent-blue">&nbsp;&nbsp;&nbsp;&nbsp;public boolean</span> <span class="text-accent-yellow">isMaiorIdade</span><span class="text-gray-300">() {</span><br>
<span class="text-accent-pink">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;return this</span><span class="text-gray-300">.idade >= 18;</span><br>
<span class="text-gray-300">&nbsp;&nbsp;&nbsp;&nbsp;}</span><br>
<span class="text-gray-300">}</span></pre>
                `,
		notas: `
<pre><span class="text-accent-blue">Solução - Sistema de Notas:</span>

<span class="text-accent-blue">public class</span> <span class="text-accent-yellow">SistemaNotas</span> <span class="text-gray-300">{</span><br>
<span class="text-accent-green">&nbsp;&nbsp;&nbsp;&nbsp;private String nomeAluno;</span><br>
<span class="text-accent-green">&nbsp;&nbsp;&nbsp;&nbsp;private double[] notas;</span><br><br>
<span class="text-accent-blue">&nbsp;&nbsp;&nbsp;&nbsp;public</span> <span class="text-accent-yellow">SistemaNotas</span><span class="text-gray-300">(String nome, double[] notas) {</span><br>
<span class="text-accent-pink">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;this</span><span class="text-gray-300">.nomeAluno = nome;</span><br>
<span class="text-accent-pink">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;this</span><span class="text-gray-300">.notas = notas.clone();</span><br>
<span class="text-gray-300">&nbsp;&nbsp;&nbsp;&nbsp;}</span><br><br>
<span class="text-accent-blue">&nbsp;&nbsp;&nbsp;&nbsp;public double</span> <span class="text-accent-yellow">calcularMedia</span><span class="text-gray-300">() {</span><br>
<span class="text-accent-blue">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;double</span> <span class="text-gray-300">soma = 0;</span><br>
<span class="text-accent-pink">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;for</span> <span class="text-gray-300">(double nota : notas) soma += nota;</span><br>
<span class="text-accent-pink">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;return</span> <span class="text-gray-300">soma / notas.length;</span><br>
<span class="text-gray-300">&nbsp;&nbsp;&nbsp;&nbsp;}</span><br><br>
<span class="text-accent-blue">&nbsp;&nbsp;&nbsp;&nbsp;public static double</span> <span class="text-accent-yellow">calcularMediaTurma</span><span class="text-gray-300">(SistemaNotas[] alunos) {</span><br>
<span class="text-gray-400">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;// Implementação da média da turma</span><br>
<span class="text-gray-300">&nbsp;&nbsp;&nbsp;&nbsp;}</span><br>
<span class="text-gray-300">}</span></pre>
                `,
		conversor: `
<pre><span class="text-accent-orange">Solução - Conversor de Unidades:</span>

<span class="text-accent-blue">public class</span> <span class="text-accent-yellow">ConversorUnidades</span> <span class="text-gray-300">{</span><br><br>
<span class="text-accent-blue">&nbsp;&nbsp;&nbsp;&nbsp;private</span> <span class="text-accent-yellow">ConversorUnidades</span><span class="text-gray-300">() {}</span> <span class="text-gray-400">// Impede instanciação</span><br><br>
<span class="text-accent-blue">&nbsp;&nbsp;&nbsp;&nbsp;public static double</span> <span class="text-accent-yellow">celsiusParaFahrenheit</span><span class="text-gray-300">(double celsius) {</span><br>
<span class="text-accent-pink">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;return</span> <span class="text-gray-300">(celsius * 9.0/5.0) + 32;</span><br>
<span class="text-gray-300">&nbsp;&nbsp;&nbsp;&nbsp;}</span><br><br>
<span class="text-accent-blue">&nbsp;&nbsp;&nbsp;&nbsp;public static double</span> <span class="text-accent-yellow">metrosParaKm</span><span class="text-gray-300">(double metros) {</span><br>
<span class="text-accent-pink">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;return</span> <span class="text-gray-300">metros / 1000.0;</span><br>
<span class="text-gray-300">&nbsp;&nbsp;&nbsp;&nbsp;}</span><br><br>
<span class="text-gray-400">&nbsp;&nbsp;&nbsp;&nbsp;// Sobrecarga para diferentes tipos</span><br>
<span class="text-accent-blue">&nbsp;&nbsp;&nbsp;&nbsp;public static double</span> <span class="text-accent-yellow">converter</span><span class="text-gray-300">(String de, String para, double valor) {</span><br>
<span class="text-gray-400">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;// Implementação genérica</span><br>
<span class="text-gray-300">&nbsp;&nbsp;&nbsp;&nbsp;}</span><br>
<span class="text-gray-300">}</span></pre>
                `,
	};

	// Show solution in a modal-like display
	const output = document.getElementById("quiz-output");
	output.innerHTML = solutions[exercicio];
}

let quizIndex = 0;
const quizQuestions = [
	{
		question:
			"Qual a principal diferença entre método de instância e estático?",
		options: [
			"Acesso ao estado do objeto",
			"Tipo de retorno",
			"Nome do método",
			"Número de parâmetros",
		],
		correct: 0,
		explanation:
			"Métodos de instância acessam o estado do objeto, enquanto estáticos são independentes do estado.",
	},
	{
		question: "Para que serve a palavra-chave 'this'?",
		options: [
			"Criar objetos",
			"Referenciar o objeto atual",
			"Definir métodos",
			"Importar classes",
		],
		correct: 1,
		explanation:
			"A palavra 'this' é uma referência ao objeto atual, usada para disambiguação e chamadas de construtores.",
	},
	{
		question: "O que define a sobrecarga de métodos?",
		options: [
			"Mesmo nome, mesmo parâmetro",
			"Nomes diferentes",
			"Mesmo nome, parâmetros diferentes",
			"Tipos de retorno diferentes",
		],
		correct: 2,
		explanation:
			"Sobrecarga é definida pelo mesmo nome do método com parâmetros diferentes (tipo, quantidade ou ordem).",
	},
];

function iniciarQuiz() {
	if (quizIndex < quizQuestions.length) {
		const q = quizQuestions[quizIndex];
		const output = document.getElementById("quiz-output");

		let optionsHtml = "";
		q.options.forEach((option, index) => {
			optionsHtml += `
                        <button onclick="responderQuiz(${index})" class="block w-[50%] text-left p-3 mb-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors duration-300">
                            ${String.fromCharCode(65 + index)}) ${option}
                        </button>
                    `;
		});

		output.innerHTML = `
<pre><span class="text-accent-purple">Pergunta ${quizIndex + 1} de ${quizQuestions.length}:</span>

${q.question}
</pre><br>
<div class="mt-4">
${optionsHtml}
</div>
                `;
	} else {
		finalizarQuiz();
	}
}

function responderQuiz(resposta) {
	const q = quizQuestions[quizIndex];
	const output = document.getElementById("quiz-output");
	const isCorrect = resposta === q.correct;

	output.innerHTML = `
<pre><span class="text-accent-purple">Pergunta ${quizIndex + 1}:</span> ${q.question}

<span class="${isCorrect ? "text-accent-green" : "text-accent-pink"}">
${isCorrect ? "✅ Correto!" : "❌ Incorreto!"}
</span>

<span class="text-accent-blue">Resposta correta:</span> ${q.options[q.correct]}

<span class="text-accent-yellow">Explicação:</span> ${q.explanation}

<button onclick="proximaQuestao()" class="mt-4 bg-accent-purple text-white px-4 py-2 rounded-lg hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300">${quizIndex < quizQuestions.length - 1 ? "Próxima Pergunta" : "Finalizar Quiz"}
</button></pre>
            `;
}

function proximaQuestao() {
	quizIndex++;
	iniciarQuiz();
}

function finalizarQuiz() {
	const output = document.getElementById("quiz-output");
	output.innerHTML = `
<pre><span class="text-accent-green">🎉 Quiz Concluído!</span>

Parabéns! Você revisou todos os conceitos importantes sobre métodos em Java.

<div class="mt-4 p-4 bg-gradient-to-r from-pastel-green/30 to-pastel-blue/30 rounded-lg">
<span class="text-accent-blue">📚 Conceitos revisados:</span>
• Tipos de métodos (instância vs estáticos)
• Palavra-chave 'this'
• Sobrecarga de métodos
</div>

<button onclick="reiniciarQuiz()" class="mt-4 bg-gradient-to-r from-accent-green to-accent-blue text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300">🔄 Reiniciar Quiz
</button></pre>
            `;
}

function reiniciarQuiz() {
	quizIndex = 0;
	iniciarQuiz();
}

// Keyboard navigation
document.addEventListener("keydown", (e) => {
	if (e.key === "ArrowRight" && currentSlide < slides.length - 1) {
		showSlide(currentSlide + 1);
	} else if (e.key === "ArrowLeft" && currentSlide > 0) {
		showSlide(currentSlide - 1);
	}
});

// Initialize
updateCalcDisplay();

// Initialize first slide
document.addEventListener("DOMContentLoaded", () => {
	showSlide(0);
});

// If DOM is already loaded
if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", () => {
		showSlide(0);
	});
} else {
	showSlide(0);
}
