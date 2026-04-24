export const Navigation = () => {
    return `
        <header>
            <div class="container" style="display: flex; justify-content: space-between; align-items: center;">
                <h2 class="font-serif-italic" style="margin: 0; font-size: 1.5rem;">
                    <a href="/" data-link style="color: var(--text-primary);">Edgar Allan Poe</a>
                </h2>
                <nav style="display: flex; gap: 2rem;">
                    <a href="/story/corazon-delator" data-link>El Corazón Delator</a>
                    <a href="/story/gato-negro" data-link>El Gato Negro</a>
                    <a href="/story/ligeia" data-link>Ligeia</a>
                </nav>
            </div>
        </header>
    `;
};
