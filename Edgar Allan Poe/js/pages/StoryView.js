import { Navigation } from '../components/Navigation.js';
import { Timeline } from '../components/Timeline.js';
import { VideoPlayer } from '../components/VideoPlayer.js';
import { Quiz, initQuiz } from '../components/Quiz.js';
import { poeData } from '../data/poeData.js';

export const StoryView = (storyId) => {
    const data = poeData[storyId];
    
    if (!data) return `<div class="container" style="padding: 4rem; text-align: center;"><h1>Relato no encontrado</h1></div>`;

    // Listen for the render event to initialize interactive javascript components
    document.addEventListener('app:render', () => {
        initQuiz(storyId);
    }, { once: true });

    return `
        ${Navigation()}
        <main class="container" style="padding-top: 4rem; padding-bottom: 4rem;">
            
            <!-- Hero Section -->
            <header class="animate-fade-in" style="text-align: center; margin-bottom: 4rem;">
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
            </header>

            <!-- Video Player Component -->
            ${VideoPlayer(data.videoUrl)}

            <!-- Timeline Component -->
            <section style="margin: 4rem 0;">
                <h3 class="text-gold" style="text-align: center; font-size: 2rem; margin-bottom: 3rem;">Estructura Narrativa</h3>
                ${Timeline(data.timeline)}
            </section>

            <!-- Quiz Component -->
            <section style="margin: 4rem 0;">
                ${Quiz(data.quiz, storyId)}
            </section>

        </main>
    `;
};
