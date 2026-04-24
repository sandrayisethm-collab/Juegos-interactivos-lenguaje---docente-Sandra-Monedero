// Quiz State Management
let currentQuizzes = {};

export const Quiz = (quizData, storyId) => {
    if (!quizData || quizData.length === 0) return '';
    
    // Initialize state
    currentQuizzes[storyId] = {
        data: quizData,
        currentIndex: 0,
        score: 0,
        answered: false
    };

    return `
        <div class="gothic-card quiz-module" style="margin-top: 4rem;">
            <h3 class="text-gold" style="text-align: center; margin-bottom: 2rem;">Cuestionario de Análisis Literario</h3>
            <div id="quiz-root-${storyId}" class="quiz-root" data-story="${storyId}">
                <!-- Rendered by initQuiz -->
            </div>
        </div>
    `;
};

export const initQuiz = (storyId) => {
    const root = document.getElementById(`quiz-root-${storyId}`);
    if (!root) return;
    
    const state = currentQuizzes[storyId];
    renderQuizStep(root, state, storyId);
};

const renderQuizStep = (root, state, storyId) => {
    if (state.currentIndex >= state.data.length) {
        // Show Final Score
        root.innerHTML = `
            <div class="animate-fade-in" style="text-align: center;">
                <h4 class="text-blood" style="font-size: 2rem; margin-bottom: 1rem;">Evaluación Completada</h4>
                <p class="text-primary" style="font-size: 1.5rem; margin-bottom: 2rem;">Puntuación Final: ${state.score} / ${state.data.length}</p>
                <div class="progress-bar" style="width: 100%; height: 10px; background: var(--bg-base); border-radius: 5px; overflow: hidden; margin-bottom: 2rem;">
                    <div style="width: ${(state.score / state.data.length) * 100}%; height: 100%; background: var(--blood-red); transition: width 1s ease;"></div>
                </div>
                <button class="btn-gothic restart-quiz-btn">Reintentar</button>
            </div>
        `;
        
        root.querySelector('.restart-quiz-btn').addEventListener('click', () => {
            state.currentIndex = 0;
            state.score = 0;
            state.answered = false;
            renderQuizStep(root, state, storyId);
        });
        return;
    }

    const q = state.data[state.currentIndex];
    const progressPct = ((state.currentIndex) / state.data.length) * 100;

    let html = `
        <div class="animate-fade-in">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                <span class="text-secondary font-serif-italic">Pregunta ${state.currentIndex + 1} de ${state.data.length}</span>
                <span class="text-secondary" style="font-size: 0.8rem; text-transform: uppercase;">Modo: ${q.type}</span>
            </div>
            
            <div class="progress-bar" style="width: 100%; height: 4px; background: var(--bg-base); margin-bottom: 2rem;">
                <div style="width: ${progressPct}%; height: 100%; background: var(--gold-accent); transition: width 0.3s ease;"></div>
            </div>

            <h4 style="font-size: 1.25rem; margin-bottom: 2rem;">${q.q}</h4>
            
            <div class="options-container" style="display: flex; flex-direction: column; gap: 1rem;">
                ${q.options.map((opt, i) => `
                    <button class="quiz-option-btn" data-index="${i}" 
                        style="padding: 1rem; background: var(--bg-surface-elevated); border: 1px solid var(--glass-border); color: var(--text-primary); text-align: left; cursor: pointer; border-radius: 4px; transition: all 0.2s; font-family: var(--font-body); font-size: 1rem;">
                        ${opt}
                    </button>
                `).join('')}
            </div>

            <div class="feedback-container" style="display: none; margin-top: 2rem; padding: 1rem; border-left: 4px solid; background: var(--bg-surface-elevated);">
                <p class="feedback-text text-primary" style="margin-bottom: 1rem;"></p>
                <p class="explanation-text text-secondary" style="font-size: 0.95rem;">${q.explanation}</p>
                <button class="btn-gothic next-q-btn" style="margin-top: 1.5rem; display: block; width: 100%;">Siguiente Pregunta</button>
            </div>
        </div>
    `;

    root.innerHTML = html;

    const options = root.querySelectorAll('.quiz-option-btn');
    const feedback = root.querySelector('.feedback-container');
    const feedbackText = root.querySelector('.feedback-text');
    const nextBtn = root.querySelector('.next-q-btn');

    options.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (state.answered) return;
            state.answered = true;
            
            const selectedIdx = parseInt(e.target.dataset.index);
            const isCorrect = selectedIdx === q.answer;

            if (isCorrect) state.score += 1;

            options.forEach((optBtn, idx) => {
                optBtn.style.pointerEvents = 'none';
                if (idx === q.answer) {
                    optBtn.style.borderColor = '#4CAF50';
                    optBtn.style.color = '#4CAF50';
                } else if (idx === selectedIdx && !isCorrect) {
                    optBtn.style.borderColor = 'var(--blood-red)';
                    optBtn.style.color = 'var(--blood-red)';
                } else {
                    optBtn.style.opacity = '0.5';
                }
            });

            feedback.style.display = 'block';
            feedback.style.borderColor = isCorrect ? '#4CAF50' : 'var(--blood-red)';
            feedbackText.textContent = isCorrect ? '¡Respuesta Correcta!' : 'Respuesta Incorrecta';
            feedbackText.style.color = isCorrect ? '#4CAF50' : 'var(--blood-red)';
        });
    });

    nextBtn.addEventListener('click', () => {
        state.currentIndex += 1;
        state.answered = false;
        renderQuizStep(root, state, storyId);
    });
};
