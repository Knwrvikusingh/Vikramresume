// Portfolio Data Management
class PortfolioManager {
    constructor() {
        this.data = null;
        this.currentEditSection = null;
        this.isAdmin = false;
        this.init();
    }

    async init() {
        await this.checkAuthStatus();
        await this.loadPortfolioData();
        this.renderAllSections();
        this.setupEventListeners();
    }

    async checkAuthStatus() {
        try {
            const response = await fetch('/api/check-auth');
            const result = await response.json();
            this.isAdmin = result.is_admin;
        } catch (error) {
            console.error('Error checking auth status:', error);
            this.isAdmin = false;
        }
    }

    async loadPortfolioData() {
        try {
            const response = await fetch('/api/portfolio');
            this.data = await response.json();
        } catch (error) {
            console.error('Error loading portfolio data:', error);
            // Fallback data
            this.data = {
                about: {
                    name: "Kunwar Vikram Singh",
                    title: "Full Stack Developer",
                    description: "Passionate developer with expertise in modern web technologies and 3D graphics.",
                    email: "your.email@example.com",
                    phone: "+1234567890",
                    location: "Your City, Country"
                },
                experience: [],
                skills: [],
                projects: [],
                resume_file: null
            };
        }
    }

    renderAllSections() {
        this.renderAboutSection();
        this.renderExperienceSection();
        this.renderSkillsSection();
        this.renderProjectsSection();
    }

    renderAboutSection() {
        const about = this.data.about;
        document.getElementById('about-name').textContent = about.name;
        document.getElementById('about-title').textContent = about.title;
        document.getElementById('about-description').textContent = about.description;
        document.getElementById('about-email').textContent = about.email;
        document.getElementById('about-phone').textContent = about.phone;
        document.getElementById('about-location').textContent = about.location;
    }

    renderExperienceSection() {
        const timeline = document.getElementById('experience-timeline');
        timeline.innerHTML = '';

        this.data.experience.forEach((exp, index) => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            timelineItem.style.animationDelay = `${index * 0.1}s`;

            timelineItem.innerHTML = `
                <div class="timeline-content">
                    <h3>${exp.position}</h3>
                    <div class="company">${exp.company}</div>
                    <div class="duration">${exp.duration}</div>
                    <p>${exp.description}</p>
                    <button class="btn btn-secondary" onclick="editExperienceItem(${index})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn btn-secondary" onclick="deleteExperienceItem(${index})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
                <div class="timeline-dot"></div>
            `;

            timeline.appendChild(timelineItem);
        });

        if (this.data.experience.length === 0) {
            timeline.innerHTML = `
                <div class="timeline-item">
                    <div class="timeline-content">
                        <h3>No experience added yet</h3>
                        <p>Click "Add Experience" to add your work experience.</p>
                    </div>
                    <div class="timeline-dot"></div>
                </div>
            `;
        }
    }

    renderSkillsSection() {
        const skillsGrid = document.getElementById('skills-grid');
        skillsGrid.innerHTML = '';

        this.data.skills.forEach((skill, index) => {
            const skillCard = document.createElement('div');
            skillCard.className = 'skill-card';
            skillCard.style.animationDelay = `${index * 0.1}s`;

            skillCard.innerHTML = `
                <i class="fas fa-${skill.icon}"></i>
                <h3>${skill.name}</h3>
                <p>${skill.description}</p>
                <div class="skill-level">
                    <div class="skill-progress" style="width: ${skill.level}%"></div>
                </div>
                <div class="skill-actions" style="margin-top: 1rem;">
                    <button class="btn btn-secondary" onclick="editSkillItem(${index})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn btn-secondary" onclick="deleteSkillItem(${index})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            `;

            skillsGrid.appendChild(skillCard);
        });

        if (this.data.skills.length === 0) {
            skillsGrid.innerHTML = `
                <div class="skill-card">
                    <i class="fas fa-plus"></i>
                    <h3>No skills added yet</h3>
                    <p>Click "Add Skills" to showcase your abilities.</p>
                </div>
            `;
        }
    }

    renderProjectsSection() {
        const projectsGrid = document.getElementById('projects-grid');
        projectsGrid.innerHTML = '';

        this.data.projects.forEach((project, index) => {
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card';
            projectCard.style.animationDelay = `${index * 0.1}s`;

            const techTags = project.technologies.map(tech => 
                `<span class="tech-tag">${tech}</span>`
            ).join('');

            projectCard.innerHTML = `
                <div class="project-image" style="background: linear-gradient(135deg, ${project.color || '#667eea'} 0%, #764ba2 100%);">
                </div>
                <div class="project-content">
                    <h3>${project.name}</h3>
                    <p>${project.description}</p>
                    <div class="project-tech">
                        ${techTags}
                    </div>
                    <div class="project-links">
                        ${project.liveUrl ? `<a href="${project.liveUrl}" class="project-link" target="_blank">
                            <i class="fas fa-external-link-alt"></i> Live Demo
                        </a>` : ''}
                        ${project.githubUrl ? `<a href="${project.githubUrl}" class="project-link" target="_blank">
                            <i class="fab fa-github"></i> GitHub
                        </a>` : ''}
                    </div>
                    <div class="project-actions" style="margin-top: 1rem;">
                        <button class="btn btn-secondary" onclick="editProjectItem(${index})">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="btn btn-secondary" onclick="deleteProjectItem(${index})">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
            `;

            projectsGrid.appendChild(projectCard);
        });

        if (this.data.projects.length === 0) {
            projectsGrid.innerHTML = `
                <div class="project-card">
                    <div class="project-image" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                    </div>
                    <div class="project-content">
                        <h3>No projects added yet</h3>
                        <p>Click "Add Project" to showcase your work.</p>
                    </div>
                </div>
            `;
        }
    }

    setupEventListeners() {
        // Resume upload form
        const resumeForm = document.getElementById('resume-form');
        const resumeFile = document.getElementById('resume-file');
        const uploadBtn = document.getElementById('upload-btn');
        const fileInfo = document.getElementById('file-info');
        const fileName = document.getElementById('file-name');

        resumeFile.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                fileName.textContent = file.name;
                fileInfo.classList.remove('hidden');
                uploadBtn.disabled = false;
            }
        });

        resumeForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            if (!this.isAdmin) {
                this.showNotification('Admin access required', 'error');
                return;
            }

            const formData = new FormData();
            formData.append('resume', resumeFile.files[0]);

            try {
                uploadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Uploading...';
                uploadBtn.disabled = true;

                const response = await fetch('/api/upload-resume', {
                    method: 'POST',
                    body: formData
                });

                const result = await response.json();
                
                if (response.ok) {
                    this.showNotification('Resume uploaded successfully!', 'success');
                    this.data.resume_file = result.filename;
                    closeModal('resume-modal');
                } else if (response.status === 401) {
                    this.handleAuthError();
                } else {
                    this.showNotification(result.error || 'Upload failed', 'error');
                }
            } catch (error) {
                this.showNotification('Upload failed. Please try again.', 'error');
            } finally {
                uploadBtn.innerHTML = '<i class="fas fa-upload"></i> Upload Resume';
                uploadBtn.disabled = false;
            }
        });

        // Drag and drop for file upload
        const fileUploadArea = document.getElementById('file-upload-area');
        
        fileUploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            fileUploadArea.style.background = 'rgba(108, 92, 231, 0.1)';
        });

        fileUploadArea.addEventListener('dragleave', () => {
            fileUploadArea.style.background = '';
        });

        fileUploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            fileUploadArea.style.background = '';
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                resumeFile.files = files;
                resumeFile.dispatchEvent(new Event('change'));
            }
        });

        fileUploadArea.addEventListener('click', () => {
            resumeFile.click();
        });
    }

    async updateSection(section, content) {
        if (!this.isAdmin) {
            this.showNotification('Admin access required', 'error');
            return false;
        }

        try {
            const response = await fetch('/api/update-section', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    section: section,
                    content: content
                })
            });

            const result = await response.json();
            
            if (response.ok) {
                this.data[section] = content;
                this.renderAllSections();
                this.showNotification(`${section.charAt(0).toUpperCase() + section.slice(1)} updated successfully!`, 'success');
                return true;
            } else if (response.status === 401) {
                this.handleAuthError();
                return false;
            } else {
                this.showNotification(result.error || 'Update failed', 'error');
                return false;
            }
        } catch (error) {
            this.showNotification('Update failed. Please try again.', 'error');
            return false;
        }
    }

    handleAuthError() {
        this.isAdmin = false;
        this.showNotification('Session expired. Please login again.', 'error');
        
        // Hide admin controls if function exists
        if (typeof hideAdminControls === 'function') {
            hideAdminControls();
        }
        
        // Redirect to login after delay
        setTimeout(() => {
            window.location.href = '/admin-login';
        }, 2000);
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'times' : 'info'}"></i>
            <span>${message}</span>
        `;

        // Add notification styles if not already present
        if (!document.querySelector('style[data-notifications]')) {
            const style = document.createElement('style');
            style.setAttribute('data-notifications', 'true');
            style.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: 1rem 1.5rem;
                    border-radius: 10px;
                    color: white;
                    font-weight: 500;
                    z-index: 10001;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    min-width: 300px;
                    animation: slideInRight 0.3s ease;
                }
                .notification-success { background: #00b894; }
                .notification-error { background: #e17055; }
                .notification-info { background: #0984e3; }
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Global functions for editing items
function editExperienceItem(index) {
    const exp = portfolioManager.data.experience[index];
    openEditModal('experience', exp, index);
}

function deleteExperienceItem(index) {
    if (confirm('Are you sure you want to delete this experience?')) {
        portfolioManager.data.experience.splice(index, 1);
        portfolioManager.updateSection('experience', portfolioManager.data.experience);
    }
}

function editSkillItem(index) {
    const skill = portfolioManager.data.skills[index];
    openEditModal('skills', skill, index);
}

function deleteSkillItem(index) {
    if (confirm('Are you sure you want to delete this skill?')) {
        portfolioManager.data.skills.splice(index, 1);
        portfolioManager.updateSection('skills', portfolioManager.data.skills);
    }
}

function editProjectItem(index) {
    const project = portfolioManager.data.projects[index];
    openEditModal('projects', project, index);
}

function deleteProjectItem(index) {
    if (confirm('Are you sure you want to delete this project?')) {
        portfolioManager.data.projects.splice(index, 1);
        portfolioManager.updateSection('projects', portfolioManager.data.projects);
    }
}

function removeFile() {
    const resumeFile = document.getElementById('resume-file');
    const fileInfo = document.getElementById('file-info');
    const uploadBtn = document.getElementById('upload-btn');
    
    resumeFile.value = '';
    fileInfo.classList.add('hidden');
    uploadBtn.disabled = true;
}

// Initialize portfolio manager
let portfolioManager;
document.addEventListener('DOMContentLoaded', () => {
    portfolioManager = new PortfolioManager();
});
