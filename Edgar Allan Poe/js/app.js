// Unified App Container for Local File Support (No Modules CORS bypass)

const poeData = {
    'corazon-delator': {
        title: 'El corazón delator',
        subtitle: 'Un descenso a la locura y la paranoia guiado por el latido incesante de la culpa.',
        summary: 'Un cuento clásico de terror psicológico donde un narrador anónimo, obsesionado con el "ojo de buitre" de un anciano con el que convive, planifica y ejecuta su asesinato. Su aparente crimen perfecto se desmorona cuando la culpa se manifiesta como el sonido del corazón de la víctima, latiendo bajo las tablas del suelo.',
        themes: ['Culpa', 'Locura', 'Paranoia', 'El Ojo y la Mirada'],
        videoUrl: 'https://www.youtube.com/embed/CwVtYmufx5g',
        timeline: [
            { time: 'Noche 1-7', event: 'La Observación', desc: 'El narrador espía al anciano mientras duerme, iluminando solo su "ojo de buitre".' },
            { time: 'Noche 8', event: 'El Asesinato', desc: 'El anciano despierta aterrorizado. El narrador lo asfixia bajo la cama.' },
            { time: 'Madrugada', event: 'El Ocultamiento', desc: 'Descuartiza el cadáver y lo esconde bajo las tablas del suelo, borrando toda evidencia.' },
            { time: 'Amanecer', event: 'La Policía', desc: 'Llegan los oficiales. El narrador los recibe con confianza, sentándose sobre el cadáver oculto.' },
            { time: 'Desenlace', event: 'La Confesión', desc: 'El sonido alucinatorio del corazón enloquece al narrador, forzándolo a confesar su crimen.' }
        ],
        quiz: [
            { id: 1, type: 'comprensión', q: '¿Qué característica física del anciano obsesiona al narrador?', options: ['Su voz', 'Su ojo de buitre', 'Su reloj de bolsillo', 'Su riqueza'], answer: 1, explanation: 'El narrador menciona explícitamente que no odia al anciano, sino a su "ojo pálido y azul".' },
            { id: 2, type: 'comprensión', q: '¿Cuántas noches el narrador abre la puerta del anciano antes de matarlo?', options: ['Tres', 'Siete', 'Ocho', 'Ninguna'], answer: 2, explanation: 'Espió durante siete noches, y en la octava ejecutó el asesinato.' },
            { id: 3, type: 'comprensión', q: '¿Dónde esconde el narrador el cuerpo?', options: ['En el jardín', 'En el sótano', 'Bajo las tablas del suelo', 'En la chimenea'], answer: 2, explanation: 'Lo escondió debajo de tres planchas de madera del suelo de la habitación.' },
            { id: 4, type: 'análisis', q: '¿Qué simboliza el latido del corazón al final del relato?', options: ['Un error de la víctima', 'El reloj de la policía', 'La consciencia y culpa del asesino', 'La vida eterna'], answer: 2, explanation: 'El latido representa la abrumadora culpa moral que finalmente destruye la fachada de cordura.' },
            { id: 5, type: 'análisis', q: 'El narrador intenta probar que no está loco. Esta técnica literaria se denomina:', options: ['Narrador omnisciente', 'Tercera persona limitada', 'Narrador poco fiable (unreliable narrator)', 'Flujo de consciencia'], answer: 2, explanation: 'Poe utiliza magistralmente un narrador cuya propia defensa de su cordura demuestra su locura.' },
            { id: 6, type: 'análisis', q: '¿Qué efecto logra Poe al detallar la lentitud con la que el narrador abre la puerta?', options: ['Aburrimiento', 'Crear máxima tensión y suspense', 'Mostrar inteligencia', 'Describir el entorno'], answer: 1, explanation: 'Avanzar el tiempo narrativo aumenta drásticamente la tensión psicológica (suspense).' },
            { id: 7, type: 'vocabulario', q: 'En el contexto del relato, "Sagacidad" se refiere a:', options: ['Debilidad', 'Perspicacia o inteligencia aguda', 'Enojo extremo', 'Tristeza'], answer: 1, explanation: 'El narrador se jacta de su "sagacidad" o inteligencia al planear el asesinato.' },
            { id: 8, type: 'vocabulario', q: '¿Qué significa sufrir de "hiperestesia"?', options: ['Ser sordo', 'Percibir estímulos sensoriales con intensidad enfermiza', 'No sentir dolor', 'Ver fantasmas'], answer: 1, explanation: 'Al inicio, afirma que la enfermedad había agudizado sus sentidos.' },
            { id: 9, type: 'reflexión', q: 'Si el anciano no le había hecho mal, ¿por qué lo asesina?', options: ['Por dinero', 'Por venganza', 'Por una obsesión irracional e impulso perverso', 'Defensa propia'], answer: 2, explanation: 'Motivado por una fijación obsesiva e irracional al ojo.' },
            { id: 10, type: 'reflexión', q: '¿El narrador se delató por miedo a la policía o por el terror de su mente?', options: ['Miedo a la policía', 'El terror incontrolable de su propia mente', 'Miedo al anciano', 'Miedo a los vecinos'], answer: 1, explanation: 'Los oficiales no sospechaban nada; fue su propia mente y paranoia.' }
        ]
    },
    'gato-negro': {
        title: 'El gato negro',
        subtitle: 'La degradación moral y el demonio de la perversidad.',
        summary: 'La historia de un hombre pacífico que, a causa del alcoholismo y la perversidad intrínseca, desciende a un abismo de crueldad y asesinato, siendo finalmente delatado por el mismísimo objeto de su odio: y el muro donde escondió su crimen.',
        themes: ['Alcoholismo', 'Violencia doméstica', 'Superstición', 'Culpa ineludible'],
        videoUrl: 'https://www.youtube.com/embed/JWuWhoQ_saE',
        timeline: [
            { time: 'Infancia', event: 'Amor animal', desc: 'El narrador y su esposa comparten un profundo amor por los animales, especialmente por Plutón, su gato negro.' },
            { time: 'Degradación', event: 'El Alcohol', desc: 'El narrador se vuelve irritable y abusivo. Una noche, arranca un ojo a Plutón y luego lo ahorca.' },
            { time: 'Incendio', event: 'La Marca del Castigo', desc: 'Su casa arde. En un muro queda grabada la silueta de un gato gigante ahorcado.' },
            { time: 'El Segundo Gato', event: 'El Doble', desc: 'Encuentra un gato casi idéntico a Plutón, con una mancha blanca que parece una horca.' },
            { time: 'El Final', event: 'El Emparedamiento', desc: 'Asesina a su esposa en un ataque de ira y la empareda. La policía es guiada al cadáver por el maullido del gato.' }
        ],
        quiz: [
            { id:1, type:'comprensión', q:'¿Cuál es el nombre del primer gato?', options:['Plutón', 'Apolo', 'Júpiter', 'Saturno'], answer:0, explanation:'Se llamaba Plutón, dios del inframundo.' },
            { id:2, type:'análisis', q:'¿Qué simboliza el segundo gato?', options:['La reencarnación', 'La culpa y el castigo inevitable de su conciencia', 'La buena suerte', 'La locura de su esposa'], answer:1, explanation:'La mancha en forma de horca representa el castigo inevitable y su propia conciencia castigadora.' }
        ]
    },
    'ligeia': {
        title: 'Ligeia',
        subtitle: 'El triunfo de la voluntad sobre la muerte.',
        summary: 'Una profunda reflexión sobre el amor, la muerte y el poder de la mente. El narrador, adicto al opio, relata su vida con la brillante e inescrutable Ligeia. Tras su muerte, se casa con Lady Rowena, quien también enferma, permitiendo un retorno espectral inaudito.',
        themes: ['La Voluntad Humana', 'Belleza Intelectual', 'Muerte y Resurrección', 'Ilusión y Realidad (Opio)'],
        videoUrl: 'https://www.youtube.com/embed/nENxERRckfw',
        timeline: [
            { time: 'El Pasado', event: 'El Encuentro', desc: 'El narrador conoce a Ligeia en una antigua ciudad junto al Rin. Es poseedora de una belleza extraña.' },
            { time: 'Enfermedad', event: 'La Muerte de Ligeia', desc: 'Ligeia enferma. Acaba recitando sobre el gusano conquistador.' },
            { time: 'Reubicación', event: 'Matrimonio sin amor', desc: 'El narrador, ahora adicto al opio, compra una abadía inglesa y se casa con Lady Rowena Trevanion.' },
            { time: 'Agonía', event: 'La Muerte de Rowena', desc: 'La habitación pentagonal se llena de sombras oscuras. Rowena agoniza y muere lentamente.' },
            { time: 'Resurrección', event: 'El Despertar', desc: 'El cadáver de Rowena se levanta en la madrugada abriendo unos enormes ojos oscuros de Ligeia.' }
        ],
        quiz: [
            { id:1, type:'comprensión', q:'¿De qué sustancia es adicto el narrador en "Ligeia"?', options:['Ajenjo', 'Láudano/Opio', 'Alcohol', 'Tabaco negro'], answer:1, explanation:'La fuerte adicción al opio pone en duda la veracidad literaria de la resurrección al final del relato.' },
            { id:2, type:'análisis', q:'¿Cuál es el verdadero antagonista temático de Ligeia mencionado reiterativamente?', options:['Lady Rowena', 'El Opio', 'La Muerte (El gusano conquistador)', 'La pobreza'], answer:2, explanation:'Ligeia lucha enconadamente contra la mortalidad humana.' }
        ]
    }
};

// --- COMPONENTS ---

const Navigation = () => {
    return `
        <header>
            <div class="container" style="display: flex; justify-content: space-between; align-items: center;">
                <h2 class="font-serif-italic" style="margin: 0; font-size: 1.5rem;">
                    <a href="/" data-link style="color: var(--text-primary); text-decoration:none;">Edgar Allan Poe</a>
                </h2>
                <nav style="display: flex; gap: 2rem;">
                    <a href="/story/corazon-delator" data-link style="text-decoration:none; color:var(--text-secondary);">El Corazón Delator</a>
                    <a href="/story/gato-negro" data-link style="text-decoration:none; color:var(--text-secondary);">El Gato Negro</a>
                    <a href="/story/ligeia" data-link style="text-decoration:none; color:var(--text-secondary);">Ligeia</a>
                </nav>
            </div>
        </header>
    `;
};

const Timeline = (timelineData) => {
    if (!timelineData || timelineData.length === 0) return '';
    
    let timelineHtml = `<div class="timeline-container" style="position: relative; padding: 2rem 0;">
        <div class="timeline-line" style="position: absolute; left: 50%; transform: translateX(-50%); width: 2px; height: 100%; background: var(--glass-border);"></div>`;
    
    timelineData.forEach((item, index) => {
        const isLeft = index % 2 === 0;
        
        timelineHtml += `
            <div class="timeline-item animate-fade-in" style="display: flex; justify-content: ${isLeft ? 'flex-start' : 'flex-end'}; margin-bottom: 2rem; width: 100%; position: relative; animation-delay: ${index * 0.2}s;">
                <div class="timeline-dot" style="position: absolute; left: 50%; top: 20px; transform: translate(-50%, -50%); width: 16px; height: 16px; border-radius: 50%; background: var(--blood-red); z-index: 2; border: 2px solid var(--bg-base); box-shadow: 0 0 10px var(--blood-red-glow);"></div>
                <div class="timeline-content gothic-card" style="width: 45%; padding: 1.5rem; ${isLeft ? 'text-align: right;' : 'text-align: left;'}">
                    <span class="text-blood font-serif-italic" style="font-size: 0.9rem; display: block; margin-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 1px;">${item.time}</span>
                    <h4 class="text-gold" style="font-size: 1.3rem; margin-bottom: 1rem;">${item.event}</h4>
                    <p class="text-secondary" style="font-size: 0.95rem;">${item.desc}</p>
                </div>
            </div>
        `;
    });
    
    timelineHtml += `</div>`;
    return timelineHtml;
};

const VideoPlayer = (videoUrl) => {
    if (!videoUrl) return '';
    return `
        <div class="video-container gothic-card animate-fade-in" style="margin: 3rem 0; padding: 1rem; border-color: var(--crimson);">
            <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%; border-radius: 4px;">
                <iframe 
                    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;"
                    src="${videoUrl}" 
                    title="YouTube video player" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                </iframe>
            </div>
            <p class="text-secondary font-serif-italic" style="text-align: center; margin-top: 1rem; font-size: 0.9rem;">
                Análisis Literario Recomendado
            </p>
        </div>
    `;
};

let currentQuizzes = {};
const Quiz = (quizData, storyId) => {
    if (!quizData || quizData.length === 0) return '';
    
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
            </div>
        </div>
    `;
};

const initQuiz = (storyId) => {
    const root = document.getElementById(`quiz-root-${storyId}`);
    if (!root) return;
    
    const state = currentQuizzes[storyId];
    renderQuizStep(root, state, storyId);
};

const renderQuizStep = (root, state, storyId) => {
    if (state.currentIndex >= state.data.length) {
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
                <p class="feedback-text text-primary" style="margin-bottom: 1rem; font-weight:bold;"></p>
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

// --- PAGES ---

const Home = () => {
    return `
        ${Navigation()}
        <main class="container" style="padding-top: 4rem; text-align: center;">
            <h1 class="animate-fade-in" style="font-size: 4rem; margin-bottom: 1rem; color: var(--blood-red);">Narrativas Extraordinarias</h1>
            <p class="animate-fade-in text-secondary" style="font-size: 1.25rem; max-width: 800px; margin: 0 auto 3rem auto; animation-delay: 0.2s;">
                Adéntrate en el descenso a la locura, la obsesión y la muerte. 
                Explora el análisis literario profundo y la psique fragmentada de los personajes de Edgar Allan Poe.
            </p>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-top: 3rem;" class="animate-fade-in" style="animation-delay: 0.4s;">
                <a href="/story/corazon-delator" data-link class="gothic-card" style="display: block; text-decoration: none; color: inherit;">
                    <h3 class="text-gold" style="font-size: 1.8rem;">El corazón delator</h3>
                    <p class="text-secondary" style="margin-top: 1rem;">La culpa, la paranoia y el incesante latido que desvela un crimen perfecto pero atormentado.</p>
                    <span class="btn-gothic" style="margin-top: 2rem; width: 100%;">Explorar</span>
                </a>
                <a href="/story/gato-negro" data-link class="gothic-card" style="display: block; text-decoration: none; color: inherit;">
                    <h3 class="text-gold" style="font-size: 1.8rem;">El gato negro</h3>
                    <p class="text-secondary" style="margin-top: 1rem;">El demonio de la perversidad y el alcoholismo devorando la moralidad hasta el punto sin retorno.</p>
                    <span class="btn-gothic" style="margin-top: 2rem; width: 100%;">Explorar</span>
                </a>
                <a href="/story/ligeia" data-link class="gothic-card" style="display: block; text-decoration: none; color: inherit;">
                    <h3 class="text-gold" style="font-size: 1.8rem;">Ligeia</h3>
                    <p class="text-secondary" style="margin-top: 1rem;">El triunfo de la voluntad sobre la muerte y la deificación de la belleza intelectual y oscura.</p>
                    <span class="btn-gothic" style="margin-top: 2rem; width: 100%;">Explorar</span>
                </a>
            </div>
        </main>
    `;
};

const StoryView = (storyId) => {
    const data = poeData[storyId];
    if (!data) return `<div class="container" style="padding: 4rem; text-align: center;"><h1>Relato no encontrado</h1></div>`;

    document.addEventListener('app:render', () => {
        initQuiz(storyId);
    }, { once: true });

    return `
        ${Navigation()}
        <main class="container" style="padding-top: 4rem; padding-bottom: 4rem;">
            <section class="animate-fade-in" style="text-align: center; margin-bottom: 4rem;">
                <h1 class="text-blood" style="font-size: 3.5rem; margin-bottom: 0.5rem;">${data.title}</h1>
                <h2 class="text-gold font-serif-italic" style="font-size: 1.5rem; font-weight: 400; margin-bottom: 2rem;">${data.subtitle}</h2>
                <div class="gothic-card" style="max-width: 800px; margin: 0 auto; text-align: left;">
                    <h3 class="font-serif-italic text-secondary" style="font-size: 1.2rem; margin-bottom: 1rem;">Análisis Literario</h3>
                    <p style="font-size: 1.1rem; line-height: 1.8;">${data.summary}</p>
                    <div style="margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid var(--glass-border);">
                        <strong class="text-gold" style="margin-right: 1rem;">Temas Clave:</strong>
                        ${data.themes.map(t => `<span style="background: var(--bg-base); padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.85rem; margin-right: 0.5rem; display: inline-block; margin-bottom: 0.5rem; border: 1px solid #333;">${t}</span>`).join('')}
                    </div>
                </div>
            </section>
            ${VideoPlayer(data.videoUrl)}
            <section style="margin: 4rem 0;">
                <h3 class="text-gold" style="text-align: center; font-size: 2rem; margin-bottom: 3rem;">Estructura Narrativa</h3>
                ${Timeline(data.timeline)}
            </section>
            <section style="margin: 4rem 0;">
                ${Quiz(data.quiz, storyId)}
            </section>
        </main>
    `;
};

// --- ROUTER & CORE ---

const routes = {
    '/': Home,
    '/story/corazon-delator': () => StoryView('corazon-delator'),
    '/story/gato-negro': () => StoryView('gato-negro'),
    '/story/ligeia': () => StoryView('ligeia')
};

const appDiv = document.getElementById('app');

const navigateTo = (url) => {
    // Determine the route path or query param for compatibility.
    // If running in file:// without server, history API requires query params/hashes, or we manually parse.
    // Since we are mocking paths, we'll store it as a hash trick if it's file://
    if (window.location.protocol === 'file:') {
        // Fallback for file:// 
        const routeId = url.replace('/story/', '');
        window.location.hash = url;
    } else {
        history.pushState(null, null, url);
        router();
    }
};

const router = async () => {
    let path = location.pathname;
    
    // Hash routing fallback for local files
    if (window.location.protocol === 'file:') {
       path = location.hash.replace('#', '') || '/';
    }

    let matchComponent = routes[path];
    if (!matchComponent) {
        matchComponent = Home;
    }

    if (appDiv.innerHTML !== '') {
        appDiv.classList.add('fade-out');
        await new Promise(resolve => setTimeout(resolve, 300));
    }

    appDiv.innerHTML = matchComponent();
    
    appDiv.classList.remove('fade-out');
    appDiv.classList.add('animate-fade-in');
    
    attachLinkListeners();
    document.dispatchEvent(new Event('app:render'));
};

const attachLinkListeners = () => {
    const links = document.querySelectorAll('[data-link]');
    links.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            navigateTo(e.target.closest('a').getAttribute('href'));
        });
    });
};

window.addEventListener("popstate", router);
window.addEventListener("hashchange", router); // Fallback

document.addEventListener("DOMContentLoaded", () => {
    document.body.addEventListener('click', e => {
        const link = e.target.closest('[data-link]');
        if(link) {
            e.preventDefault();
            navigateTo(link.getAttribute('href'));
        }
    });

    router();
});
