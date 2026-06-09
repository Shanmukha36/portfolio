// Time and Date Functions
function updateTime() {
    const now = new Date();
    
    // Lock screen time (24-hour format)
    const lockTime = document.getElementById('lockTime');
    if (lockTime) {
        lockTime.textContent = now.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: false 
        });
    }
    
    // Lock screen date
    const lockDate = document.getElementById('lockDate');
    if (lockDate) {
        lockDate.textContent = now.toLocaleDateString('en-US', { 
            weekday: 'long', 
            month: 'long', 
            day: 'numeric' 
        });
    }
    
    // Menu bar time
    const menuTime = document.getElementById('menuTime');
    if (menuTime) {
        menuTime.textContent = now.toLocaleTimeString('en-US', { 
            hour: 'numeric', 
            minute: '2-digit',
            hour12: true 
        });
    }
    
    // Menu bar date
    const menuDate = document.getElementById('menuDate');
    if (menuDate) {
        menuDate.textContent = now.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric' 
        });
    }
}

// Folder Content Data
const folderContent = {
    about: {
        title: 'About',
        content: `
            <div class="content-section">
                <h2>BADRI SHANMUKHA SRINIVAS SAI</h2>
                <h3>Aspiring Cloud Engineer</h3>
                <p>Final Year Computer Science Engineering Student at <strong>Mohan Babu University</strong>.</p>
                
                <h3>Passionate About:</h3>
                <ul>
                    <li>☁️ AWS & Cloud Computing</li>
                    <li>🚀 DevOps & CI/CD</li>
                    <li>🤖 Artificial Intelligence</li>
                    <li>💻 Software Development</li>
                </ul>
                
                <p>I am dedicated to building scalable cloud solutions and continuously expanding my knowledge in cloud architecture, automation, and emerging technologies. My goal is to leverage cloud computing to solve real-world problems and drive innovation.</p>
            </div>
        `
    },
    projects: {
        title: 'Projects',
        content: `
            <div class="content-section">
                <h2>My Projects</h2>
                
                <div class="project-card">
                    <h3>🔋 Hybrid Energy Calculator</h3>
                    <p>A smart application for estimating and comparing hybrid energy efficiency and energy consumption.</p>
                    <div class="project-links">
                        <a href="https://github.com/Shanmukha36/Hybrid_energy" target="_blank" class="project-link">
                            <span>📂</span> GitHub
                        </a>
                        <a href="http://energy836.s3-website.ap-south-1.amazonaws.com" target="_blank" class="project-link">
                            <span>🌐</span> Live Demo
                        </a>
                    </div>
                </div>
                
                <div class="project-card">
                    <h3>💼 Portfolio Website</h3>
                    <p>Personal premium macOS-inspired portfolio website showcasing my journey as an aspiring cloud engineer.</p>
                    <div class="project-links">
                        <a href="#" class="project-link" onclick="alert('GitHub link coming soon!'); return false;">
                            <span>📂</span> GitHub
                        </a>
                        <a href="#" class="project-link" onclick="alert('Live demo coming soon!'); return false;">
                            <span>🌐</span> Live Demo
                        </a>
                    </div>
                </div>
                
                <div class="project-card">
                    <h3>📚 GitHub Learn</h3>
                    <p>A comprehensive platform to learn Git and GitHub from beginner to advanced level with hands-on tutorials.</p>
                    <div class="project-links">
                        <a href="https://github.com/Shanmukha36/git_learn" target="_blank" class="project-link">
                            <span>📂</span> GitHub
                        </a>
                        <a href="http://shan-836.s3-website.ap-south-1.amazonaws.com" target="_blank" class="project-link">
                            <span>🌐</span> Live Demo
                        </a>
                    </div>
                </div>
                
                <div class="project-card">
                    <h3>🚨 Emergency Situation Guide and Responses</h3>
                    <p>Emergency guidance platform providing critical information and responses for various emergency situations.</p>
                    <div class="project-links">
                        <a href="https://github.com/Shanmukha36/react-now-guide" target="_blank" class="project-link">
                            <span>📂</span> GitHub
                        </a>
                        <a href="https://emergencin.netlify.app/" target="_blank" class="project-link">
                            <span>🌐</span> Live Demo
                        </a>
                    </div>
                </div>
            </div>
        `
    },
    experience: {
        title: 'Experience',
        content: `
            <div class="content-section">
                <h2>Experience</h2>
                
                <div class="experience-item">
                    <h3>Event Organizing Lead</h3>
                    <p><strong>AWS Student Builder Group</strong></p>
                    <p class="experience-date">March 2026 – Present</p>
                    <p>Leading the organization and execution of AWS-focused events, workshops, and community initiatives to promote cloud computing education among students.</p>
                </div>
                
                <div class="experience-item">
                    <h3>CSE Student Coordinator</h3>
                    <p><strong>Mohan Babu University</strong></p>
                    <p class="experience-date">January 2025 – Present</p>
                    <p>Coordinating academic activities, facilitating communication between students and faculty, and organizing departmental events.</p>
                </div>
                
                <div class="experience-item">
                    <h3>IEEE Information Theory Society Coordinator</h3>
                    <p><strong>IEEE</strong></p>
                    <p class="experience-date">December 2025 – Present</p>
                    <p>Managing society activities, organizing technical workshops, and promoting research in information theory and related fields.</p>
                </div>
                
                <div class="experience-item">
                    <h3>Promotion Lead</h3>
                    <p><strong>GDG On Campus</strong></p>
                    <p class="experience-date">October 2025 – Present</p>
                    <p>Driving community growth through strategic promotion, social media campaigns, and event marketing initiatives.</p>
                </div>
            </div>
        `
    },
    certifications: {
        title: 'Certifications',
        content: `
            <div class="content-section">
                <h2>Certifications</h2>
                
                <h3>✅ Completed</h3>
                <div class="cert-grid">
                    <div class="cert-card">
                        <div class="cert-badge">☁️</div>
                        <h4>AWS Academy Graduate – Cloud Foundations</h4>
                    </div>
                    <div class="cert-card">
                        <div class="cert-badge">☁️</div>
                        <h4>AWS Cloud Practitioner Essentials</h4>
                    </div>
                    <div class="cert-card">
                        <div class="cert-badge">🚀</div>
                        <h4>DevOps Engineer and CI/CD Specialist</h4>
                    </div>
                    <div class="cert-card">
                        <div class="cert-badge">🔧</div>
                        <h4>ServiceNow Micro Certification</h4>
                    </div>
                    <div class="cert-card">
                        <div class="cert-badge">🤖</div>
                        <h4>Agentic AI Executive Micro Certification by ServiceNow</h4>
                    </div>
                    <div class="cert-card">
                        <div class="cert-badge">💼</div>
                        <h4>J.P. Morgan Investment Banking Job Simulation</h4>
                    </div>
                </div>
                
                <h3>🎯 Currently Pursuing</h3>
                <div class="cert-grid">
                    <div class="cert-card">
                        <div class="cert-badge">☁️</div>
                        <h4>AWS Certified Cloud Practitioner</h4>
                    </div>
                    <div class="cert-card">
                        <div class="cert-badge">🤖</div>
                        <h4>AWS Certified AI Practitioner</h4>
                    </div>
                    <div class="cert-card">
                        <div class="cert-badge">🏗️</div>
                        <h4>AWS Certified Solutions Architect Associate</h4>
                    </div>
                    <div class="cert-card">
                        <div class="cert-badge">💻</div>
                        <h4>AWS Certified Developer Associate</h4>
                    </div>
                </div>
            </div>
        `
    },
    awards: {
        title: 'Awards',
        content: `
            <div class="content-section">
                <h2>Awards & Recognition</h2>
                
                <div class="award-card">
                    <div class="award-icon">🏆</div>
                    <h3>CETA Coordinator Award</h3>
                    <p>Recognized for outstanding leadership and contributions as CETA Coordinator</p>
                    <p class="award-date">April 10, 2026</p>
                </div>
                
                <div class="award-card">
                    <div class="award-icon">🏆</div>
                    <h3>GDG Promotion Lead Award</h3>
                    <p>Honored for exceptional promotional efforts and community growth initiatives</p>
                    <p class="award-date">April 10, 2026</p>
                </div>
            </div>
        `
    },
    skills: {
        title: 'Skills',
        content: `
            <div class="content-section">
                <h2>Technical Skills</h2>
                
                <div class="skills-category">
                    <h3>☁️ Cloud Technologies</h3>
                    <div class="skills-grid">
                        <div class="skill-badge">AWS</div>
                        <div class="skill-badge">EC2</div>
                        <div class="skill-badge">S3</div>
                        <div class="skill-badge">IAM</div>
                        <div class="skill-badge">VPC</div>
                        <div class="skill-badge">CloudWatch</div>
                    </div>
                </div>
                
                <div class="skills-category">
                    <h3>🚀 DevOps</h3>
                    <div class="skills-grid">
                        <div class="skill-badge">Docker</div>
                        <div class="skill-badge">Git</div>
                        <div class="skill-badge">GitHub</div>
                        <div class="skill-badge">CI/CD</div>
                    </div>
                </div>
                
                <div class="skills-category">
                    <h3>💻 Programming</h3>
                    <div class="skills-grid">
                        <div class="skill-badge">Python</div>
                        <div class="skill-badge">Java</div>
                        <div class="skill-badge">JavaScript</div>
                    </div>
                </div>
                
                <div class="skills-category">
                    <h3>🌐 Web Technologies</h3>
                    <div class="skills-grid">
                        <div class="skill-badge">HTML</div>
                        <div class="skill-badge">CSS</div>
                        <div class="skill-badge">JavaScript</div>
                    </div>
                </div>
                
                <div class="skills-category">
                    <h3>🛠️ Tools</h3>
                    <div class="skills-grid">
                        <div class="skill-badge">Linux</div>
                        <div class="skill-badge">VS Code</div>
                        <div class="skill-badge">Postman</div>
                    </div>
                </div>
            </div>
        `
    },
    contact: {
        title: 'Contact',
        content: `
            <div class="content-section">
                <h2>Get In Touch</h2>
                <p>Feel free to reach out to me through any of these platforms:</p>
                
                <div class="contact-links">
                    <div class="contact-card">
                        <div class="contact-icon">
                            <i class="fab fa-linkedin"></i>
                        </div>
                        <h3>LinkedIn</h3>
                        <a href="https://www.linkedin.com/in/badri-shanmukha/" target="_blank">linkedin.com/in/badri-shanmukha</a>
                    </div>
                    
                    <div class="contact-card">
                        <div class="contact-icon">
                            <i class="fab fa-github"></i>
                        </div>
                        <h3>GitHub</h3>
                        <a href="https://github.com/Shanmukha36" target="_blank">github.com/Shanmukha36</a>
                    </div>
                    
                    <div class="contact-card">
                        <div class="contact-icon">
                            <i class="fas fa-envelope"></i>
                        </div>
                        <h3>Email</h3>
                        <a href="mailto:badrishanmukha4@gmail.com">badrishanmukha4@gmail.com</a>
                    </div>
                    
                    <div class="contact-card">
                        <div class="contact-icon">
                            <i class="fab fa-instagram"></i>
                        </div>
                        <h3>Instagram</h3>
                        <a href="https://www.instagram.com/shanmukha_msdian_73/" target="_blank">@shanmukha_msdian_73</a>
                    </div>
                </div>
            </div>
        `
    }
};

// Window Management
let zIndexCounter = 100;
let activeWindow = null;

function createWindow(folderName) {
    // Check if window already exists
    const existingWindow = document.querySelector(`[data-window="${folderName}"]`);
    if (existingWindow) {
        // If minimized, restore it
        if (existingWindow.classList.contains('minimized')) {
            restoreWindow(existingWindow);
        }
        bringToFront(existingWindow);
        return;
    }

    const windowsContainer = document.getElementById('windowsContainer');
    const data = folderContent[folderName];
    
    const windowEl = document.createElement('div');
    windowEl.className = 'window';
    windowEl.setAttribute('data-window', folderName);
    windowEl.style.zIndex = ++zIndexCounter;
    
    // Random position
    const maxX = Math.innerWidth - 700;
    const maxY = Math.innerHeight - 500;
    const randomX = Math.max(50, Math.random() * maxX);
    const randomY = Math.max(80, Math.random() * maxY);
    
    windowEl.style.left = randomX + 'px';
    windowEl.style.top = randomY + 'px';
    
    // Store original size and position for maximize/restore
    windowEl.dataset.originalWidth = '600px';
    windowEl.dataset.originalHeight = '400px';
    windowEl.dataset.originalLeft = randomX + 'px';
    windowEl.dataset.originalTop = randomY + 'px';
    
    windowEl.innerHTML = `
        <div class="window-header">
            <div class="window-controls">
                <div class="window-control close" title="Close"></div>
                <div class="window-control minimize" title="Minimize"></div>
                <div class="window-control maximize" title="Maximize"></div>
            </div>
            <div class="window-title">${data.title}</div>
            <div style="width: 52px;"></div>
        </div>
        <div class="window-content">${data.content}</div>
    `;
    
    windowsContainer.appendChild(windowEl);
    
    // Event listeners for window controls
    windowEl.querySelector('.window-control.close').addEventListener('click', (e) => {
        e.stopPropagation();
        closeWindow(windowEl);
    });
    
    windowEl.querySelector('.window-control.minimize').addEventListener('click', (e) => {
        e.stopPropagation();
        minimizeWindow(windowEl);
    });
    
    windowEl.querySelector('.window-control.maximize').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMaximize(windowEl);
    });
    
    // Make draggable
    makeDraggable(windowEl);
    
    // Bring to front on click
    windowEl.addEventListener('mousedown', () => bringToFront(windowEl));
}

function closeWindow(windowEl) {
    windowEl.style.transform = 'scale(0.8)';
    windowEl.style.opacity = '0';
    setTimeout(() => {
        windowEl.remove();
    }, 200);
}

function minimizeWindow(windowEl) {
    windowEl.classList.add('minimized');
    windowEl.style.transform = 'scale(0.1)';
    windowEl.style.opacity = '0';
    windowEl.style.pointerEvents = 'none';
}

function restoreWindow(windowEl) {
    windowEl.classList.remove('minimized');
    windowEl.style.transform = 'scale(1)';
    windowEl.style.opacity = '1';
    windowEl.style.pointerEvents = 'auto';
    bringToFront(windowEl);
}

function toggleMaximize(windowEl) {
    if (windowEl.classList.contains('maximized')) {
        // Restore to original size
        windowEl.classList.remove('maximized');
        windowEl.style.width = windowEl.dataset.originalWidth;
        windowEl.style.height = windowEl.dataset.originalHeight;
        windowEl.style.left = windowEl.dataset.originalLeft;
        windowEl.style.top = windowEl.dataset.originalTop;
        windowEl.style.maxHeight = '85vh';
    } else {
        // Maximize
        // Store current position and size
        windowEl.dataset.originalWidth = windowEl.style.width || '600px';
        windowEl.dataset.originalHeight = windowEl.style.height || '400px';
        windowEl.dataset.originalLeft = windowEl.style.left;
        windowEl.dataset.originalTop = windowEl.style.top;
        
        windowEl.classList.add('maximized');
        windowEl.style.width = 'calc(100vw - 40px)';
        windowEl.style.height = 'calc(100vh - 80px)';
        windowEl.style.maxHeight = 'calc(100vh - 80px)';
        windowEl.style.left = '20px';
        windowEl.style.top = '40px';
    }
}

function bringToFront(windowEl) {
    windowEl.style.zIndex = ++zIndexCounter;
}

function makeDraggable(windowEl) {
    const header = windowEl.querySelector('.window-header');
    let isDragging = false;
    let currentX;
    let currentY;
    let initialX;
    let initialY;
    
    header.addEventListener('mousedown', dragStart);
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', dragEnd);
    
    function dragStart(e) {
        if (e.target.classList.contains('window-control')) return;
        if (windowEl.classList.contains('maximized')) return; // Can't drag maximized windows
        
        initialX = e.clientX - windowEl.offsetLeft;
        initialY = e.clientY - windowEl.offsetTop;
        isDragging = true;
    }
    
    function drag(e) {
        if (!isDragging) return;
        
        e.preventDefault();
        currentX = e.clientX - initialX;
        currentY = e.clientY - initialY;
        
        windowEl.style.left = currentX + 'px';
        windowEl.style.top = currentY + 'px';
    }
    
    function dragEnd() {
        isDragging = false;
    }
}

// Lock Screen Unlock
function unlockScreen() {
    const lockScreen = document.getElementById('lockScreen');
    const desktop = document.getElementById('desktop');
    
    lockScreen.classList.add('unlocking');
    
    setTimeout(() => {
        lockScreen.style.display = 'none';
        desktop.classList.add('active');
    }, 800);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Update time immediately and every second
    updateTime();
    setInterval(updateTime, 1000);
    
    // Lock screen unlock
    document.getElementById('lockScreen').addEventListener('click', unlockScreen);
    
    // Desktop folder icons
    document.querySelectorAll('.folder-icon').forEach(icon => {
        icon.addEventListener('click', () => {
            const folder = icon.getAttribute('data-folder');
            createWindow(folder);
        });
    });
    
    // Dock items
    document.querySelectorAll('.dock-item').forEach(item => {
        item.addEventListener('click', () => {
            const folder = item.getAttribute('data-folder');
            createWindow(folder);
        });
    });
    
    // Create placeholder profile image if not exists
    const profileImg = document.getElementById('profileImg');
    profileImg.onerror = function() {
        this.style.display = 'none';
        this.parentElement.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
        this.parentElement.innerHTML = '<div style="display: flex; align-items: center; justify-content: center; height: 100%; font-size: 4rem;">👤</div>';
    };
});

// Prevent text selection on double click
document.addEventListener('selectstart', (e) => {
    if (e.target.classList.contains('window-header') || 
        e.target.classList.contains('folder-icon') ||
        e.target.classList.contains('dock-item')) {
        e.preventDefault();
    }
});
