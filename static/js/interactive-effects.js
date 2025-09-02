// Interactive 3D Effects and Enhancements
class InteractiveEffects {
    constructor() {
        this.particles = [];
        this.mouseTrail = [];
        this.glitchElements = [];
        
        this.init();
        this.setupInteractions();
    }

    init() {
        this.createMouseTrail();
        this.createClickEffects();
        this.setupCardInteractions();
        this.initializeGlitchEffect();
        this.createHoverParticles();
    }

    createMouseTrail() {
        document.addEventListener('mousemove', (e) => {
            // Create particle at mouse position
            const particle = document.createElement('div');
            particle.className = 'mouse-particle';
            particle.style.cssText = `
                position: fixed;
                left: ${e.clientX}px;
                top: ${e.clientY}px;
                width: 4px;
                height: 4px;
                background: var(--neon-cyan);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                box-shadow: 0 0 10px var(--neon-cyan);
                animation: fadeParticle 1s ease-out forwards;
            `;
            
            document.body.appendChild(particle);
            
            // Remove particle after animation
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 1000);
        });

        // Add CSS for particle animation
        if (!document.querySelector('#particle-styles')) {
            const style = document.createElement('style');
            style.id = 'particle-styles';
            style.textContent = `
                @keyframes fadeParticle {
                    0% {
                        opacity: 1;
                        transform: scale(1);
                    }
                    100% {
                        opacity: 0;
                        transform: scale(0);
                    }
                }
                
                .mouse-particle {
                    transition: all 0.3s ease;
                }
            `;
            document.head.appendChild(style);
        }
    }

    createClickEffects() {
        document.addEventListener('click', (e) => {
            // Create ripple effect
            const ripple = document.createElement('div');
            ripple.className = 'click-ripple';
            ripple.style.cssText = `
                position: fixed;
                left: ${e.clientX - 25}px;
                top: ${e.clientY - 25}px;
                width: 50px;
                height: 50px;
                border: 2px solid var(--neon-pink);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9998;
                animation: rippleEffect 0.6s ease-out forwards;
            `;
            
            document.body.appendChild(ripple);
            
            // Create burst particles
            for (let i = 0; i < 8; i++) {
                setTimeout(() => {
                    const burstParticle = document.createElement('div');
                    const angle = (i / 8) * Math.PI * 2;
                    const distance = 100;
                    const endX = e.clientX + Math.cos(angle) * distance;
                    const endY = e.clientY + Math.sin(angle) * distance;
                    
                    burstParticle.style.cssText = `
                        position: fixed;
                        left: ${e.clientX}px;
                        top: ${e.clientY}px;
                        width: 3px;
                        height: 3px;
                        background: var(--neon-pink);
                        border-radius: 50%;
                        pointer-events: none;
                        z-index: 9997;
                        transition: all 0.5s ease-out;
                    `;
                    
                    document.body.appendChild(burstParticle);
                    
                    // Animate particle
                    requestAnimationFrame(() => {
                        burstParticle.style.left = endX + 'px';
                        burstParticle.style.top = endY + 'px';
                        burstParticle.style.opacity = '0';
                        burstParticle.style.transform = 'scale(0)';
                    });
                    
                    setTimeout(() => {
                        if (burstParticle.parentNode) {
                            burstParticle.parentNode.removeChild(burstParticle);
                        }
                    }, 500);
                }, i * 50);
            }
            
            setTimeout(() => {
                if (ripple.parentNode) {
                    ripple.parentNode.removeChild(ripple);
                }
            }, 600);
        });

        // Add ripple effect styles
        if (!document.querySelector('#ripple-styles')) {
            const style = document.createElement('style');
            style.id = 'ripple-styles';
            style.textContent = `
                @keyframes rippleEffect {
                    0% {
                        transform: scale(0);
                        opacity: 1;
                    }
                    100% {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    setupCardInteractions() {
        const cards = document.querySelectorAll('.skill-card, .project-card, .profile-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                // Add glow effect
                e.target.style.boxShadow = 'var(--shadow-neon)';
                e.target.style.transform = 'translateY(-10px) rotateX(5deg) rotateY(5deg)';
                
                // Create floating particles around card
                this.createCardParticles(e.target);
            });
            
            card.addEventListener('mouseleave', (e) => {
                e.target.style.boxShadow = 'var(--shadow-main)';
                e.target.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
            });
            
            card.addEventListener('mousemove', (e) => {
                const rect = e.target.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                e.target.style.transform = `translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });
        });
    }

    createCardParticles(element) {
        const rect = element.getBoundingClientRect();
        
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.style.cssText = `
                    position: fixed;
                    left: ${rect.left + Math.random() * rect.width}px;
                    top: ${rect.top + Math.random() * rect.height}px;
                    width: 2px;
                    height: 2px;
                    background: var(--neon-green);
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 9996;
                    animation: floatUp 2s ease-out forwards;
                `;
                
                document.body.appendChild(particle);
                
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, 2000);
            }, i * 200);
        }

        // Add float animation if not exists
        if (!document.querySelector('#float-styles')) {
            const style = document.createElement('style');
            style.id = 'float-styles';
            style.textContent = `
                @keyframes floatUp {
                    0% {
                        opacity: 1;
                        transform: translateY(0);
                    }
                    100% {
                        opacity: 0;
                        transform: translateY(-100px);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    initializeGlitchEffect() {
        const glitchElements = document.querySelectorAll('.hero-title .name-highlight');
        
        glitchElements.forEach(element => {
            // Random glitch effect
            setInterval(() => {
                if (Math.random() < 0.1) { // 10% chance every interval
                    element.classList.add('glitch');
                    setTimeout(() => {
                        element.classList.remove('glitch');
                    }, 300);
                }
            }, 3000);
        });
    }

    createHoverParticles() {
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', (e) => {
                const rect = e.target.getBoundingClientRect();
                
                // Create energy particles
                for (let i = 0; i < 10; i++) {
                    setTimeout(() => {
                        const particle = document.createElement('div');
                        const side = Math.floor(Math.random() * 4);
                        let startX, startY;
                        
                        switch(side) {
                            case 0: // top
                                startX = rect.left + Math.random() * rect.width;
                                startY = rect.top;
                                break;
                            case 1: // right
                                startX = rect.right;
                                startY = rect.top + Math.random() * rect.height;
                                break;
                            case 2: // bottom
                                startX = rect.left + Math.random() * rect.width;
                                startY = rect.bottom;
                                break;
                            case 3: // left
                                startX = rect.left;
                                startY = rect.top + Math.random() * rect.height;
                                break;
                        }
                        
                        particle.style.cssText = `
                            position: fixed;
                            left: ${startX}px;
                            top: ${startY}px;
                            width: 2px;
                            height: 2px;
                            background: var(--primary-color);
                            border-radius: 50%;
                            pointer-events: none;
                            z-index: 9995;
                            box-shadow: 0 0 5px var(--primary-color);
                            animation: energyParticle 1s ease-out forwards;
                        `;
                        
                        document.body.appendChild(particle);
                        
                        setTimeout(() => {
                            if (particle.parentNode) {
                                particle.parentNode.removeChild(particle);
                            }
                        }, 1000);
                    }, i * 50);
                }
            });
        });

        // Add energy particle animation
        if (!document.querySelector('#energy-styles')) {
            const style = document.createElement('style');
            style.id = 'energy-styles';
            style.textContent = `
                @keyframes energyParticle {
                    0% {
                        opacity: 1;
                        transform: scale(1);
                    }
                    50% {
                        opacity: 1;
                        transform: scale(1.5);
                    }
                    100% {
                        opacity: 0;
                        transform: scale(0);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Data stream effect for sections
    createDataStream(section) {
        const container = section.querySelector('.container');
        if (!container) return;
        
        const stream = document.createElement('div');
        stream.className = 'data-stream-line';
        stream.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 2px;
            background: linear-gradient(90deg, transparent, var(--neon-cyan), transparent);
            animation: streamFlow 3s ease-in-out infinite;
        `;
        
        container.style.position = 'relative';
        container.appendChild(stream);

        // Add stream animation
        if (!document.querySelector('#stream-styles')) {
            const style = document.createElement('style');
            style.id = 'stream-styles';
            style.textContent = `
                @keyframes streamFlow {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Initialize section-specific effects
    initializeSectionEffects() {
        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            // Add data stream to each section
            this.createDataStream(section);
            
            // Add intersection observer for entrance effects
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('section-active');
                        this.triggerSectionEffects(entry.target);
                    }
                });
            }, { threshold: 0.3 });
            
            observer.observe(section);
        });

        // Add section active styles
        if (!document.querySelector('#section-styles')) {
            const style = document.createElement('style');
            style.id = 'section-styles';
            style.textContent = `
                .section-active {
                    animation: sectionGlow 2s ease-in-out;
                }
                
                @keyframes sectionGlow {
                    0%, 100% { filter: brightness(1); }
                    50% { filter: brightness(1.1); }
                }
            `;
            document.head.appendChild(style);
        }
    }

    triggerSectionEffects(section) {
        const sectionId = section.id;
        
        // Create sparkle effects
        const rect = section.getBoundingClientRect();
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.style.cssText = `
                    position: fixed;
                    left: ${rect.left + Math.random() * rect.width}px;
                    top: ${rect.top + Math.random() * rect.height}px;
                    width: 4px;
                    height: 4px;
                    background: var(--neon-cyan);
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 9994;
                    animation: sparkle 2s ease-out forwards;
                `;
                
                document.body.appendChild(sparkle);
                
                setTimeout(() => {
                    if (sparkle.parentNode) {
                        sparkle.parentNode.removeChild(sparkle);
                    }
                }, 2000);
            }, i * 100);
        }

        // Add sparkle animation
        if (!document.querySelector('#sparkle-styles')) {
            const style = document.createElement('style');
            style.id = 'sparkle-styles';
            style.textContent = `
                @keyframes sparkle {
                    0%, 100% {
                        opacity: 0;
                        transform: scale(0);
                    }
                    50% {
                        opacity: 1;
                        transform: scale(1);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
}

// Initialize interactive effects when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const effects = new InteractiveEffects();
    
    // Initialize section effects after a short delay
    setTimeout(() => {
        effects.initializeSectionEffects();
    }, 1000);
});
