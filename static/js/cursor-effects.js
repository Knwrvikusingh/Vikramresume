// Custom Cursor Effects
class CursorEffects {
    constructor() {
        this.cursor = document.querySelector('.cursor');
        this.cursorFollower = document.querySelector('.cursor-follower');
        this.isTouch = window.matchMedia('(hover: none)').matches;
        
        if (!this.isTouch) {
            this.init();
        }
    }

    init() {
        this.setupCursorTracking();
        this.setupHoverEffects();
        this.setupClickEffects();
    }

    setupCursorTracking() {
        let mouseX = 0;
        let mouseY = 0;
        let followerX = 0;
        let followerY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Update cursor position immediately
            this.cursor.style.left = mouseX + 'px';
            this.cursor.style.top = mouseY + 'px';
        });

        // Smooth follower animation
        const animateFollower = () => {
            const dx = mouseX - followerX;
            const dy = mouseY - followerY;
            
            followerX += dx * 0.1;
            followerY += dy * 0.1;
            
            this.cursorFollower.style.left = followerX + 'px';
            this.cursorFollower.style.top = followerY + 'px';
            
            requestAnimationFrame(animateFollower);
        };
        
        animateFollower();
    }

    setupHoverEffects() {
        // Elements that trigger cursor effects
        const hoverElements = document.querySelectorAll('a, button, .btn, .skill-card, .project-card, .nav-link');
        
        hoverElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                this.cursor.classList.add('hover');
                this.cursorFollower.classList.add('hover');
            });
            
            element.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('hover');
                this.cursorFollower.classList.remove('hover');
            });
        });

        // Special effects for different elements
        const skillCards = document.querySelectorAll('.skill-card');
        skillCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.cursor.style.background = 'var(--neon-green)';
                this.cursor.style.boxShadow = '0 0 30px var(--neon-green)';
            });
            
            card.addEventListener('mouseleave', () => {
                this.cursor.style.background = 'var(--neon-cyan)';
                this.cursor.style.boxShadow = '0 0 20px var(--neon-cyan)';
            });
        });

        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.cursor.style.background = 'var(--neon-pink)';
                this.cursor.style.boxShadow = '0 0 30px var(--neon-pink)';
            });
            
            card.addEventListener('mouseleave', () => {
                this.cursor.style.background = 'var(--neon-cyan)';
                this.cursor.style.boxShadow = '0 0 20px var(--neon-cyan)';
            });
        });
    }

    setupClickEffects() {
        document.addEventListener('click', (e) => {
            this.createParticleBurst(e.clientX, e.clientY);
        });
    }

    createParticleBurst(x, y) {
        const colors = ['var(--neon-cyan)', 'var(--neon-pink)', 'var(--neon-green)'];
        const particleCount = 12;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.width = '4px';
            particle.style.height = '4px';
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '10000';
            particle.style.boxShadow = `0 0 10px ${colors[Math.floor(Math.random() * colors.length)]}`;
            
            document.body.appendChild(particle);

            const angle = (i / particleCount) * Math.PI * 2;
            const velocity = 50 + Math.random() * 100;
            const gravity = 0.5;
            
            let vx = Math.cos(angle) * velocity;
            let vy = Math.sin(angle) * velocity;
            let life = 100;

            const animateParticle = () => {
                vy += gravity;
                x += vx * 0.02;
                y += vy * 0.02;
                life--;

                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
                particle.style.opacity = life / 100;
                particle.style.transform = `scale(${life / 100})`;

                if (life > 0) {
                    requestAnimationFrame(animateParticle);
                } else {
                    document.body.removeChild(particle);
                }
            };

            requestAnimationFrame(animateParticle);
        }
    }
}

// Initialize cursor effects when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CursorEffects();
});
