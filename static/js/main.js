// Main application logic
document.addEventListener('DOMContentLoaded', function() {
    // Remove loading screen after everything is loaded
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 2000);

    // Initialize smooth scrolling and navigation
    initializeNavigation();
    
    // Initialize scroll animations
    initializeScrollAnimations();
    
    // Initialize intersection observer for section changes
    initializeIntersectionObserver();
});

// Navigation functionality
function initializeNavigation() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            scrollToSection(targetId);
            
            // Close mobile menu if open
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
}

// Smooth scrolling function
function scrollToSection(targetId) {
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
        const offsetTop = targetSection.offsetTop - 70; // Account for navbar height
        
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Initialize scroll animations
function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll('.timeline-item, .skill-card, .project-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(50px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Initialize intersection observer for active navigation
function initializeIntersectionObserver() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-70px 0px -70px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                
                // Update active navigation link
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href').substring(1) === sectionId) {
                        link.classList.add('active');
                    }
                });

                // Change 3D scene based on section
                if (window.threeScene) {
                    threeScene.changeSceneForSection(sectionId);
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });
}

// Modal functionality
function openResumeModal() {
    const modal = document.getElementById('resume-modal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function openEditModal(section, item = null, index = null) {
    const modal = document.getElementById('edit-modal');
    const title = document.getElementById('edit-modal-title');
    const container = document.getElementById('edit-form-container');
    
    title.textContent = `Edit ${section.charAt(0).toUpperCase() + section.slice(1)}`;
    
    // Generate form based on section
    let formHTML = '';
    
    switch (section) {
        case 'about':
            const about = portfolioManager.data.about;
            formHTML = `
                <form id="edit-about-form">
                    <div class="form-group">
                        <label for="about-name-input">Name</label>
                        <input type="text" id="about-name-input" value="${about.name}" required>
                    </div>
                    <div class="form-group">
                        <label for="about-title-input">Title</label>
                        <input type="text" id="about-title-input" value="${about.title}" required>
                    </div>
                    <div class="form-group">
                        <label for="about-description-input">Description</label>
                        <textarea id="about-description-input" required>${about.description}</textarea>
                    </div>
                    <div class="form-group">
                        <label for="about-email-input">Email</label>
                        <input type="email" id="about-email-input" value="${about.email}" required>
                    </div>
                    <div class="form-group">
                        <label for="about-phone-input">Phone</label>
                        <input type="text" id="about-phone-input" value="${about.phone}" required>
                    </div>
                    <div class="form-group">
                        <label for="about-location-input">Location</label>
                        <input type="text" id="about-location-input" value="${about.location}" required>
                    </div>
                    <button type="submit" class="btn btn-primary">
                        <i class="fas fa-save"></i> Save Changes
                    </button>
                </form>
            `;
            break;
            
        case 'experience':
            const exp = item || { position: '', company: '', duration: '', description: '' };
            formHTML = `
                <form id="edit-experience-form">
                    <div class="form-group">
                        <label for="exp-position-input">Position</label>
                        <input type="text" id="exp-position-input" value="${exp.position}" required>
                    </div>
                    <div class="form-group">
                        <label for="exp-company-input">Company</label>
                        <input type="text" id="exp-company-input" value="${exp.company}" required>
                    </div>
                    <div class="form-group">
                        <label for="exp-duration-input">Duration</label>
                        <input type="text" id="exp-duration-input" value="${exp.duration}" placeholder="e.g., Jan 2020 - Present" required>
                    </div>
                    <div class="form-group">
                        <label for="exp-description-input">Description</label>
                        <textarea id="exp-description-input" required>${exp.description}</textarea>
                    </div>
                    <button type="submit" class="btn btn-primary">
                        <i class="fas fa-save"></i> ${item ? 'Update' : 'Add'} Experience
                    </button>
                </form>
            `;
            break;
            
        case 'skills':
            const skill = item || { name: '', description: '', level: 50, icon: 'code' };
            formHTML = `
                <form id="edit-skills-form">
                    <div class="form-group">
                        <label for="skill-name-input">Skill Name</label>
                        <input type="text" id="skill-name-input" value="${skill.name}" required>
                    </div>
                    <div class="form-group">
                        <label for="skill-description-input">Description</label>
                        <textarea id="skill-description-input" required>${skill.description}</textarea>
                    </div>
                    <div class="form-group">
                        <label for="skill-level-input">Proficiency Level (%)</label>
                        <input type="number" id="skill-level-input" value="${skill.level}" min="0" max="100" required>
                    </div>
                    <div class="form-group">
                        <label for="skill-icon-input">FontAwesome Icon (without fa-)</label>
                        <input type="text" id="skill-icon-input" value="${skill.icon}" placeholder="e.g., code, database, paint-brush" required>
                    </div>
                    <button type="submit" class="btn btn-primary">
                        <i class="fas fa-save"></i> ${item ? 'Update' : 'Add'} Skill
                    </button>
                </form>
            `;
            break;
            
        case 'projects':
            const project = item || { 
                name: '', 
                description: '', 
                technologies: [], 
                liveUrl: '', 
                githubUrl: '', 
                color: '#667eea' 
            };
            const techString = Array.isArray(project.technologies) ? project.technologies.join(', ') : '';
            formHTML = `
                <form id="edit-projects-form">
                    <div class="form-group">
                        <label for="project-name-input">Project Name</label>
                        <input type="text" id="project-name-input" value="${project.name}" required>
                    </div>
                    <div class="form-group">
                        <label for="project-description-input">Description</label>
                        <textarea id="project-description-input" required>${project.description}</textarea>
                    </div>
                    <div class="form-group">
                        <label for="project-technologies-input">Technologies (comma separated)</label>
                        <input type="text" id="project-technologies-input" value="${techString}" placeholder="e.g., React, Node.js, MongoDB" required>
                    </div>
                    <div class="form-group">
                        <label for="project-live-input">Live URL (optional)</label>
                        <input type="url" id="project-live-input" value="${project.liveUrl}">
                    </div>
                    <div class="form-group">
                        <label for="project-github-input">GitHub URL (optional)</label>
                        <input type="url" id="project-github-input" value="${project.githubUrl}">
                    </div>
                    <div class="form-group">
                        <label for="project-color-input">Theme Color</label>
                        <input type="color" id="project-color-input" value="${project.color}">
                    </div>
                    <button type="submit" class="btn btn-primary">
                        <i class="fas fa-save"></i> ${item ? 'Update' : 'Add'} Project
                    </button>
                </form>
            `;
            break;
    }
    
    container.innerHTML = formHTML;
    
    // Setup form submission
    setupEditFormSubmission(section, index);
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function setupEditFormSubmission(section, index) {
    const form = document.querySelector(`#edit-${section}-form`);
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        let updatedData;
        
        switch (section) {
            case 'about':
                updatedData = {
                    name: document.getElementById('about-name-input').value,
                    title: document.getElementById('about-title-input').value,
                    description: document.getElementById('about-description-input').value,
                    email: document.getElementById('about-email-input').value,
                    phone: document.getElementById('about-phone-input').value,
                    location: document.getElementById('about-location-input').value
                };
                break;
                
            case 'experience':
                const newExp = {
                    position: document.getElementById('exp-position-input').value,
                    company: document.getElementById('exp-company-input').value,
                    duration: document.getElementById('exp-duration-input').value,
                    description: document.getElementById('exp-description-input').value
                };
                
                if (index !== null) {
                    portfolioManager.data.experience[index] = newExp;
                } else {
                    portfolioManager.data.experience.push(newExp);
                }
                updatedData = portfolioManager.data.experience;
                break;
                
            case 'skills':
                const newSkill = {
                    name: document.getElementById('skill-name-input').value,
                    description: document.getElementById('skill-description-input').value,
                    level: parseInt(document.getElementById('skill-level-input').value),
                    icon: document.getElementById('skill-icon-input').value
                };
                
                if (index !== null) {
                    portfolioManager.data.skills[index] = newSkill;
                } else {
                    portfolioManager.data.skills.push(newSkill);
                }
                updatedData = portfolioManager.data.skills;
                break;
                
            case 'projects':
                const technologies = document.getElementById('project-technologies-input').value
                    .split(',').map(tech => tech.trim()).filter(tech => tech);
                
                const newProject = {
                    name: document.getElementById('project-name-input').value,
                    description: document.getElementById('project-description-input').value,
                    technologies: technologies,
                    liveUrl: document.getElementById('project-live-input').value,
                    githubUrl: document.getElementById('project-github-input').value,
                    color: document.getElementById('project-color-input').value
                };
                
                if (index !== null) {
                    portfolioManager.data.projects[index] = newProject;
                } else {
                    portfolioManager.data.projects.push(newProject);
                }
                updatedData = portfolioManager.data.projects;
                break;
        }
        
        const success = await portfolioManager.updateSection(section, updatedData);
        if (success) {
            closeModal('edit-modal');
        }
    });
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Reset form if it's the resume modal
    if (modalId === 'resume-modal') {
        document.getElementById('resume-form').reset();
        document.getElementById('file-info').classList.add('hidden');
        document.getElementById('upload-btn').disabled = true;
    }
}

// Close modals when clicking outside
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const activeModal = document.querySelector('.modal.active');
        if (activeModal) {
            activeModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
});

// Utility functions for dynamic skill progress animation
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetWidth = entry.target.style.width;
                entry.target.style.width = '0%';
                setTimeout(() => {
                    entry.target.style.width = targetWidth;
                }, 100);
                observer.unobserve(entry.target);
            }
        });
    });
    
    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}

// Initialize skill bar animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(animateSkillBars, 1000);
});
