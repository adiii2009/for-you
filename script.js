document.addEventListener("DOMContentLoaded", () => {
    const triggerBtn = document.getElementById('trigger-btn');
    const screenOne = document.getElementById('screen-one');
    const screenTwo = document.getElementById('screen-two');
    const background = document.getElementById('hearts-bg');

    // Watch for the click on the heart
    triggerBtn.addEventListener('click', () => {
        // Fade out screen one
        screenOne.style.opacity = '0';
        screenOne.style.transform = 'scale(0.95)';

        setTimeout(() => {
            screenOne.classList.add('hide-element');
            screenTwo.classList.remove('hide-element');
            
            // Short delay to allow the layout engine to catch up
            setTimeout(() => {
                screenTwo.classList.add('reveal');
                // Start pumping up the background animations
                startLoveEffects();
            }, 50);
        }, 500);
    });

    function startLoveEffects() {
        // Spawns a mix of hearts and sparkles continuously
        setInterval(() => createLoveParticle('💖'), 300);
        setInterval(() => createLoveParticle('✨'), 600);
        setInterval(() => createLoveParticle('🌸'), 800);
    }

    function createLoveParticle(symbol) {
        const particle = document.createElement('span');
        particle.className = 'drifting-heart';
        particle.innerText = symbol;

        // Spread randomly across screen width
        particle.style.left = Math.random() * 95 + 'vw';

        // Mix up the speeds and sizes so it feels natural
        const speed = Math.random() * 3 + 4; // Between 4s and 7s
        particle.style.animationDuration = speed + 's';
        particle.style.fontSize = (Math.random() * 0.8 + 1.2) + 'rem';

        background.appendChild(particle);

        // Delete elements once they float off screen to keep it running smoothly
        setTimeout(() => {
            particle.remove();
        }, speed * 1000);
    }
});