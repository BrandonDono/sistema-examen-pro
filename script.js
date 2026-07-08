// =========================================================
//  SISTEMA INTELIGENTE DE EVALUACIÓN
//  SCRIPT COMPLETO - SIN TEMPORIZADOR
// =========================================================

"use strict";

// =========================================================
//                VARIABLES GLOBALES
// =========================================================

const LETTERS = ["A", "B", "C", "D"];
let score = 0;
let currentQuestion = 0;
let examFinished = false;
let selectedOption = null;
let userAnswers = [];
let currentExam = [];
let totalQuestions = 20;
let totalCorrect = 0;
let totalWrong = 0;

// =========================================================
//                REFERENCIAS HTML
// =========================================================

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const feedbackElement = document.getElementById("feedback");
const confirmButton = document.getElementById("confirm");
const nextButton = document.getElementById("next");
const progressBar = document.getElementById("progressBar");
const currentQuestionElement = document.getElementById("currentQuestion");
const totalQuestionsElement = document.getElementById("totalQuestions");
const scoreElement = document.getElementById("score");
const resultScreen = document.getElementById("results");
const restartButton = document.getElementById("restart");
const finalScoreElement = document.getElementById("finalScore");
const finalMessage = document.getElementById("finalMessage");
const reviewContainer = document.getElementById("review");
const loader = document.getElementById("loader");
const modal = document.getElementById("modal");
const modalText = document.getElementById("modalText");
const closeModal = document.getElementById("closeModal");
const difficultyElement = document.getElementById("difficulty");
const questionTypeElement = document.getElementById("questionType");
const caseContainer = document.getElementById("caseContainer");
const caseText = document.getElementById("caseText");

// =========================================================
//                BANCO DE PREGUNTAS
// =========================================================

const QUESTION_BANK = [
    // --- Novación ---
    {
        type: "normal",
        difficulty: "Media",
        question: "Es la sustitución de una obligación por otra nueva, alterando sustancialmente la original.",
        options: ["Cesión", "Novación", "Compensación", "Confusión"],
        correct: 1,
        explanation: "Art. 7.XXX CCEM: la novación extingue la obligación original y crea una nueva."
    },
    {
        type: "inverted",
        difficulty: "Media",
        question: "¿Cuál es el efecto principal de la novación?",
        options: ["Solo modifica el plazo", "Cambia al deudor", "Extingue la obligación original y crea una nueva", "No extingue, solo suspende"],
        correct: 2,
        explanation: "La novación extingue la obligación primitiva y da nacimiento a una nueva."
    },

    // --- Dación en pago ---
    {
        type: "normal",
        difficulty: "Fácil",
        question: "Es cuando el deudor entrega un bien distinto al originalmente debido y el acreedor lo acepta como pago.",
        options: ["Compensación", "Novación", "Cesión", "Dación en pago"],
        correct: 3,
        explanation: "Art. 7.308 CCEM: la dación en pago extingue la obligación en el valor del bien entregado."
    },
    {
        type: "normal",
        difficulty: "Fácil",
        question: "¿Qué artículo del CCEM establece la dación en pago?",
        options: ["7.451", "7.308", "7.448", "7.187"],
        correct: 1,
        explanation: "Artículo 7.308 del Código Civil del Estado de México."
    },

    // --- Compensación ---
    {
        type: "normal",
        difficulty: "Media",
        question: "Es la extinción de obligaciones cuando dos personas son recíprocamente deudoras y acreedoras entre sí.",
        options: ["Confusión", "Novación", "Compensación", "Remisión"],
        correct: 2,
        explanation: "Compensación: extingue ambas deudas hasta el monto de la menor. Requisitos: dinero/bienes fungibles, líquidas, exigibles."
    },
    {
        type: "inverted",
        difficulty: "Media",
        question: "¿En qué casos NO procede la compensación?",
        options: ["Cuando las deudas son de dinero", "Cuando son exigibles", "Siempre procede", "En deudas derivadas de ciertos juicios o depósitos"],
        correct: 3,
        explanation: "No procede en deudas alimenticias, depósitos necesarios, etc."
    },

    // --- Confusión ---
    {
        type: "normal",
        difficulty: "Media",
        question: "Figura jurídica que ocurre cuando una misma persona adquiere de manera simultánea las calidades de acreedor y deudor en una misma obligación.",
        options: ["Compensación", "Novación", "Cesión", "Confusión"],
        correct: 3,
        explanation: "Art. 7.448 CCEM: si la causa que originó la confusión cesa, la obligación renace."
    },

    // --- Remisión de deuda ---
    {
        type: "normal",
        difficulty: "Fácil",
        question: "¿Qué artículo del CCEM establece la remisión (perdón) de la deuda?",
        options: ["7.448", "7.187", "7.451", "7.308"],
        correct: 2,
        explanation: "Artículo 7.451 CCEM: el perdón de la deuda principal extingue las accesorias."
    },
    {
        type: "inverted",
        difficulty: "Difícil",
        question: "Si el acreedor le perdona la responsabilidad a uno de varios fiadores solidarios, ¿qué ocurre con los demás?",
        options: ["Todos quedan liberados", "Los otros continúan obligados", "Solo se libera el fiador perdonado", "La deuda se extingue"],
        correct: 1,
        explanation: "La remisión parcial no libera a los demás codeudores solidarios."
    },

    // --- Prescripción ---
    {
        type: "normal",
        difficulty: "Media",
        question: "Medio jurídico para adquirir el dominio de una cosa o liberarse de una obligación por el transcurso del tiempo.",
        options: ["Caducidad", "Novación", "Compensación", "Prescripción"],
        correct: 3,
        explanation: "La prescripción extintiva libera de obligaciones. Plazo genérico: 10 años."
    },

    // --- Caducidad ---
    {
        type: "normal",
        difficulty: "Media",
        question: "Figura por la cual se pierde un derecho o acción por el transcurso del tiempo fijado por la ley.",
        options: ["Prescripción", "Remisión", "Caducidad", "Confusión"],
        correct: 2,
        explanation: "Art. 7.187 CCEM (caducidad en obligaciones condicionales). Es declarable de oficio y no se interrumpe."
    },

    // --- Cláusulas ---
    {
        type: "normal",
        difficulty: "Fácil",
        question: "¿Qué son las cláusulas esenciales en un contrato?",
        options: ["Las que la ley presume", "Las opcionales", "Las que dan existencia al contrato", "Las que fijan el precio"],
        correct: 2,
        explanation: "Art. 7.7 y 7.80 CCEM: si se modifica una cláusula esencial, el contrato puede cambiar o invalidarse."
    },
    {
        type: "inverted",
        difficulty: "Media",
        question: "¿Cuál es un ejemplo de cláusula natural en un contrato de depósito?",
        options: ["El precio del depósito", "La obligación de custodiar el bien", "La duración del contrato", "La cláusula penal"],
        correct: 1,
        explanation: "Las cláusulas naturales se presumen por la ley, como la custodia en el depósito."
    },

    // --- Cesión de derechos ---
    {
        type: "normal",
        difficulty: "Media",
        question: "Es la transferencia de derechos a un tercero, donde la obligación original no se modifica.",
        options: ["Subrogación", "Asunción de deuda", "Novación", "Cesión de derechos"],
        correct: 3,
        explanation: "Intervienen: cedente, cesionario y deudor. Requiere notificación al deudor."
    },

    // --- Subrogación ---
    {
        type: "normal",
        difficulty: "Difícil",
        question: "Figura jurídica mediante la cual una persona sustituye a otra en los derechos de un crédito y obligación.",
        options: ["Cesión", "Asunción", "Novación", "Subrogación"],
        correct: 3,
        explanation: "Subrogación legal (art. 7.303 CCEM) y convencional. Protege a quien paga la deuda."
    },

    // --- Asunción de deuda ---
    {
        type: "normal",
        difficulty: "Media",
        question: "Acto jurídico por el cual un tercero acepta hacerse cargo de una deuda ajena sustituyendo al deudor original.",
        options: ["Cesión", "Subrogación", "Asunción de deudas", "Novación"],
        correct: 2,
        explanation: "Requiere consentimiento del acreedor. Tipos: liberatoria (sustituye) y acumulativa (se añade)."
    },

    // --- Gestión de negocios ---
    {
        type: "normal",
        difficulty: "Media",
        question: "Fuente de obligaciones mediante la cual una persona interviene en los asuntos de otra sin autorización.",
        options: ["Mandato", "Cesión", "Subrogación", "Gestión de negocios"],
        correct: 3,
        explanation: "Características: actuación voluntaria, sin mandato, y debe buscar el beneficio del dueño."
    },

    // --- Casos prácticos ---
    {
        type: "case",
        difficulty: "Difícil",
        question: "CASO: Juan debe $50,000 a Pedro. Acuerdan que Juan le entregará un automóvil valorado en $50,000 y Pedro acepta. ¿Qué figura jurídica se presenta?",
        options: ["Novación", "Compensación", "Cesión", "Dación en pago"],
        correct: 3,
        explanation: "Art. 7.308 CCEM: dación en pago (entrega de bien diverso al debido, aceptado por el acreedor).",
        case: "Juan y Pedro acuerdan la entrega de un automóvil como pago de una deuda en dinero. El acreedor acepta el bien en lugar del pago original."
    },
    {
        type: "case",
        difficulty: "Media",
        question: "CASO: Ana debe $10,000 a Luis, y Luis debe $8,000 a Ana. Ambas deudas son líquidas, exigibles y en dinero. ¿Qué ocurre?",
        options: ["No procede compensación", "Se extinguen ambas", "Se suspenden", "Se compensan y se extingue la deuda menor ($8,000)"],
        correct: 3,
        explanation: "Compensación: extingue las deudas hasta el monto de la menor. Solo queda la diferencia de $2,000 a favor de Ana.",
        case: "Ana y Luis son recíprocamente acreedores y deudores. Ambas deudas son líquidas y exigibles en dinero."
    },
    {
        type: "case",
        difficulty: "Difícil",
        question: "CASO: Carlos era deudor de $20,000 de María. María fallece y Carlos es su único heredero. ¿Qué figura jurídica opera?",
        options: ["Novación", "Remisión", "Prescripción", "Confusión"],
        correct: 3,
        explanation: "Confusión (art. 7.448 CCEM): la misma persona reúne las calidades de acreedor y deudor, extinguiéndose la obligación.",
        case: "Carlos, deudor de María, hereda todos sus bienes. La misma persona es ahora acreedor y deudor."
    },
    {
        type: "case",
        difficulty: "Media",
        question: "CASO: El banco 'A' vende su cartera de créditos a un banco 'B'. El deudor no ha sido notificado aún. ¿Qué se requiere para que la cesión sea oponible al deudor?",
        options: ["Aceptación del deudor", "Registro público", "Ninguna", "Notificación al deudor"],
        correct: 3,
        explanation: "La cesión de derechos debe notificarse al deudor para que surta efectos en su contra.",
        case: "El banco A cede sus derechos creditorios al banco B. El deudor original no ha sido informado."
    }
];

// =========================================================
//                FUNCIONES DE UTILIDAD
// =========================================================

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// =========================================================
//                MODAL
// =========================================================

function showModal(message) {
    modal.style.display = "flex";
    modalText.textContent = message;
}

function hideModal() {
    modal.style.display = "none";
}

if (closeModal) {
    closeModal.addEventListener("click", hideModal);
}

// =========================================================
//                LOADER
// =========================================================

function showLoader() {
    loader.style.display = "flex";
}

function hideLoader() {
    loader.style.display = "none";
}

// =========================================================
//                INICIALIZACIÓN DEL EXAMEN
// =========================================================

function initExam() {
    showLoader();

    setTimeout(() => {
        // Seleccionar preguntas
        let questions = shuffleArray([...QUESTION_BANK]);
        if (questions.length > totalQuestions) {
            questions = questions.slice(0, totalQuestions);
        }
        currentExam = questions;
        totalQuestions = currentExam.length;
        totalQuestionsElement.textContent = totalQuestions;

        // Resetear estado
        score = 0;
        totalCorrect = 0;
        totalWrong = 0;
        currentQuestion = 0;
        examFinished = false;
        userAnswers = [];
        scoreElement.textContent = "0";
        resultScreen.style.display = "none";

        // Mostrar primera pregunta
        renderQuestion();
        hideLoader();
    }, 500);
}

// =========================================================
//                RENDERIZAR PREGUNTA
// =========================================================

function renderQuestion() {
    if (currentQuestion >= currentExam.length) {
        finishExam();
        return;
    }

    const q = currentExam[currentQuestion];
    if (!q) return;

    // Resetear estado
    selectedOption = null;
    confirmButton.disabled = true;
    nextButton.disabled = true;
    feedbackElement.style.display = "none";
    feedbackElement.innerHTML = "";

    // Actualizar contador
    currentQuestionElement.textContent = currentQuestion + 1;

    // Mostrar tipo y dificultad
    const typeMap = {
        "normal": "📘 Normal",
        "inverted": "🔄 Invertida",
        "case": "📋 Caso"
    };
    questionTypeElement.textContent = typeMap[q.type] || "Normal";

    const diffMap = {
        "Fácil": "🟢 Fácil",
        "Media": "🟡 Media",
        "Difícil": "🔴 Difícil"
    };
    difficultyElement.textContent = diffMap[q.difficulty] || "Media";

    // Mostrar caso si existe
    if (q.type === "case" && q.case) {
        caseContainer.style.display = "block";
        caseText.textContent = q.case;
    } else {
        caseContainer.style.display = "none";
    }

    // Mostrar pregunta
    questionElement.textContent = q.question;

    // Generar opciones
    optionsElement.innerHTML = "";
    const shuffledOptions = q.options.map((text, idx) => ({
        text: text,
        originalIndex: idx
    }));

    // Mezclar opciones
    shuffleArray(shuffledOptions);

    shuffledOptions.forEach((item, idx) => {
        const div = document.createElement("div");
        div.className = "option";
        div.dataset.index = idx;
        div.dataset.originalIndex = item.originalIndex;

        const letterSpan = document.createElement("span");
        letterSpan.className = "letter";
        letterSpan.textContent = LETTERS[idx];

        const textSpan = document.createElement("span");
        textSpan.className = "text";
        textSpan.textContent = item.text;

        div.appendChild(letterSpan);
        div.appendChild(textSpan);

        div.addEventListener("click", () => selectOption(idx));

        optionsElement.appendChild(div);
    });

    // Actualizar progreso
    const progress = ((currentQuestion) / currentExam.length) * 100;
    progressBar.style.width = progress + "%";

    // Resetear estilos de opciones
    document.querySelectorAll(".option").forEach(el => {
        el.classList.remove("selected", "correct", "wrong", "disabled");
    });

    confirmButton.disabled = true;
    nextButton.disabled = true;
}

// =========================================================
//                SELECCIONAR OPCIÓN
// =========================================================

function selectOption(index) {
    if (examFinished) return;

    const options = document.querySelectorAll(".option");
    options.forEach(el => el.classList.remove("selected"));

    if (options[index]) {
        options[index].classList.add("selected");
        selectedOption = index;
        confirmButton.disabled = false;
    }
}

// =========================================================
//                CONFIRMAR RESPUESTA
// =========================================================

function confirmAnswer() {
    if (examFinished || selectedOption === null) return;

    const q = currentExam[currentQuestion];
    const options = document.querySelectorAll(".option");
    const selectedEl = options[selectedOption];

    // Obtener índice original de la opción seleccionada
    const selectedOriginalIndex = parseInt(selectedEl.dataset.originalIndex);
    const isCorrect = (selectedOriginalIndex === q.correct);

    // Guardar respuesta
    userAnswers.push({
        question: q.question,
        selected: selectedOriginalIndex,
        correct: q.correct,
        isCorrect: isCorrect,
        explanation: q.explanation,
        type: q.type
    });

    if (isCorrect) {
        score++;
        totalCorrect++;
        scoreElement.textContent = score;
    } else {
        totalWrong++;
    }

    // Mostrar feedback
    feedbackElement.style.display = "block";
    feedbackElement.innerHTML = `
        <strong>${isCorrect ? "✅ Correcto" : "❌ Incorrecto"}</strong><br>
        ${q.explanation}
        ${q.type === "inverted" ? "<br><small>(Pregunta invertida)</small>" : ""}
    `;

    // Marcar opciones
    options.forEach(el => {
        el.classList.add("disabled");
        const origIdx = parseInt(el.dataset.originalIndex);
        if (origIdx === q.correct) {
            el.classList.add("correct");
        } else if (origIdx === selectedOriginalIndex && !isCorrect) {
            el.classList.add("wrong");
        }
    });

    // Deshabilitar botones
    confirmButton.disabled = true;
    nextButton.disabled = false;

    // Actualizar progreso
    const progress = ((currentQuestion + 1) / currentExam.length) * 100;
    progressBar.style.width = progress + "%";
}

// =========================================================
//                SIGUIENTE PREGUNTA
// =========================================================

function nextQuestion() {
    if (examFinished) return;

    currentQuestion++;

    if (currentQuestion >= currentExam.length) {
        finishExam();
    } else {
        renderQuestion();
    }
}

// =========================================================
//                FINALIZAR EXAMEN
// =========================================================

function finishExam() {
    examFinished = true;

    // Mostrar resultados
    resultScreen.style.display = "flex";
    finalScoreElement.textContent = score;

    const total = currentExam.length;
    const percentage = Math.round((score / total) * 100);
    let message = "";

    if (percentage >= 90) {
        message = "🏆 ¡Excelente! Dominas la materia. Has demostrado un conocimiento sobresaliente.";
    } else if (percentage >= 70) {
        message = "👏 ¡Muy bien! Tienes un buen dominio de los conceptos, sigue así.";
    } else if (percentage >= 50) {
        message = "📚 ¡Buen intento! Te sugerimos repasar las figuras extintivas y modificativas.";
    } else {
        message = "🔁 Te recomendamos estudiar nuevamente los documentos oficiales y practicar más.";
    }

    finalMessage.textContent = message;

    // Mostrar revisión de respuestas
    reviewContainer.innerHTML = "";
    userAnswers.forEach((ans, idx) => {
        const div = document.createElement("div");
        div.className = `review-item ${ans.isCorrect ? "correct" : "wrong"}`;

        const title = document.createElement("div");
        title.className = "review-title";
        title.textContent = `${idx + 1}. ${ans.question.substring(0, 80)}${ans.question.length > 80 ? "..." : ""}`;

        const answer = document.createElement("div");
        answer.className = "review-answer";
        const userOption = currentExam[idx].options[ans.selected] || "No respondida";
        const correctOption = currentExam[idx].options[ans.correct] || "N/A";
        answer.innerHTML = `
            <span style="color:${ans.isCorrect ? "#22c55e" : "#ef4444"}">
                ${ans.isCorrect ? "✅" : "❌"} 
                Tu respuesta: ${userOption}
            </span>
            ${!ans.isCorrect ? `<br><span style="color:#38bdf8">Correcta: ${correctOption}</span>` : ""}
        `;

        div.appendChild(title);
        div.appendChild(answer);
        reviewContainer.appendChild(div);
    });

    // Ocultar preguntas
    document.querySelector(".card").style.display = "none";
    document.querySelector(".stats").style.display = "none";
    document.querySelector(".progress-container").style.display = "none";
    document.querySelector(".info").style.display = "none";
    caseContainer.style.display = "none";
}

// =========================================================
//                REINICIAR EXAMEN
// =========================================================

function restartExam() {
    // Mostrar elementos ocultos
    document.querySelector(".card").style.display = "block";
    document.querySelector(".stats").style.display = "grid";
    document.querySelector(".progress-container").style.display = "block";
    document.querySelector(".info").style.display = "flex";
    resultScreen.style.display = "none";

    // Reiniciar
    initExam();
}

// =========================================================
//                CONFIGURACIÓN
// =========================================================

const CONFIG = {
    totalQuestions: 20,
    shuffleQuestions: true,
    shuffleAnswers: true,
    showFeedback: true,
    showExplanation: true,
    showReview: true
};

// =========================================================
//                EVENT LISTENERS
// =========================================================

confirmButton.addEventListener("click", confirmAnswer);
nextButton.addEventListener("click", nextQuestion);
restartButton.addEventListener("click", restartExam);

// Teclado
document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        if (!confirmButton.disabled) {
            confirmButton.click();
        } else if (!nextButton.disabled) {
            nextButton.click();
        }
    }
    if (e.key >= "1" && e.key <= "4" && !examFinished) {
        const idx = parseInt(e.key) - 1;
        const options = document.querySelectorAll(".option");
        if (options[idx] && !options[idx].classList.contains("disabled")) {
            options[idx].click();
        }
    }
    if (e.key === "ArrowRight" && !nextButton.disabled) {
        nextButton.click();
    }
});

// =========================================================
//                INICIAR EXAMEN
// =========================================================

// Ocultar loader inicial
hideLoader();

// Iniciar cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
    initExam();
});

console.log("📚 Sistema Inteligente de Evaluación cargado correctamente.");
console.log(`📝 Banco de preguntas: ${QUESTION_BANK.length} reactivos disponibles.`);