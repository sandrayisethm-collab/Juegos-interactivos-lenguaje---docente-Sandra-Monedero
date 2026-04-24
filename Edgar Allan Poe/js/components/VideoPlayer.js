export const VideoPlayer = (videoUrl) => {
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
