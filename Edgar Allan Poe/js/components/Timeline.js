export const Timeline = (timelineData) => {
    if (!timelineData || timelineData.length === 0) return '';
    
    // Generate HTML for the timeline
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
