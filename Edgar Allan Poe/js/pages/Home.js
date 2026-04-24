import { Navigation } from '../components/Navigation.js';

export const Home = () => {
    return `
        ${Navigation()}
        <main class="container" style="padding-top: 4rem; text-align: center;">
            <h1 class="animate-fade-in" style="font-size: 4rem; margin-bottom: 1rem; color: var(--blood-red);">Narrativas Extraordinarias</h1>
            <p class="animate-fade-in text-secondary" style="font-size: 1.25rem; max-width: 800px; margin: 0 auto 3rem auto; animation-delay: 0.2s;">
                Adéntrate en el descenso a la locura, la obsesión y la muerte. 
                Explora el análisis literario profundo y la psique fragmentada de los personajes más célebres de Edgar Allan Poe.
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
