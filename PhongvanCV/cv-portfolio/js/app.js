// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Preloader
    const preloader = document.querySelector('.preloader');
    window.addEventListener('load', () => {
        preloader.classList.add('fade-out');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    });

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a nav link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Update active link
            navLinks.forEach(item => item.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Back to top button
    const backToTopBtn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });

    backToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // Initialize the page with data
    initializePage();
});

// Initialize the page with data from data.js
function initializePage() {
    // Update personal info
    updatePersonalInfo();
    
    // Load skills
    loadSkills();
    
    // Load experience
    loadExperience();
    
    // Load education
    loadEducation();
    
    // Load portfolio
    loadPortfolio();
    
    // Initialize portfolio filter
    initPortfolioFilter();
    
    // Initialize skill animations
    initSkillAnimations();
    
    // Initialize stats counter
    initStatsCounter();
    
    // Initialize form submission
    initContactForm();
}

// Update personal information
function updatePersonalInfo() {
    const personalInfo = cvData.personalInfo;
    
    // Update hero section
    document.querySelector('.name').textContent = personalInfo.name;
    document.querySelector('.profession').textContent = personalInfo.title;
    document.querySelector('.intro').textContent = personalInfo.about;
    
    // Update about section
    document.querySelector('.about-info h3').textContent = `${personalInfo.title} với ${personalInfo.stats[2].number}+ năm kinh nghiệm`;
    document.querySelector('.about-info p').textContent = personalInfo.about;
    
    // Update contact info
    const contactItems = document.querySelectorAll('.contact-info .contact-text p, .contact-info .contact-text a');
    contactItems[0].textContent = personalInfo.address;
    contactItems[1].textContent = personalInfo.email;
    contactItems[2].textContent = personalInfo.phone;
    
    // Update social links
    const socialLinks = document.querySelectorAll('.social-links a');
    cvData.socialLinks.forEach((link, index) => {
        if (socialLinks[index]) {
            socialLinks[index].href = link.url;
            socialLinks[index].innerHTML = `<i class="${link.icon}"></i>`;
        }
    });
    
    // Update footer social links
    const footerSocialLinks = document.querySelectorAll('.footer-social a');
    cvData.socialLinks.forEach((link, index) => {
        if (footerSocialLinks[index]) {
            footerSocialLinks[index].href = link.url;
            footerSocialLinks[index].innerHTML = `<i class="${link.icon}"></i>`;
        }
    });
}

// Load skills into the page
function loadSkills() {
    const frontendSkills = document.getElementById('frontend-skills');
    const backendSkills = document.getElementById('backend-skills');
    const otherSkills = document.getElementById('other-skills');
    
    // Clear existing content
    frontendSkills.innerHTML = '';
    backendSkills.innerHTML = '';
    otherSkills.innerHTML = '';
    
    // Load frontend skills
    cvData.skills.frontend.forEach(skill => {
        const skillElement = createSkillElement(skill);
        frontendSkills.appendChild(skillElement);
    });
    
    // Load backend skills
    cvData.skills.backend.forEach(skill => {
        const skillElement = createSkillElement(skill);
        backendSkills.appendChild(skillElement);
    });
    
    // Load other skills
    cvData.skills.others.forEach(skill => {
        const skillElement = createSkillElement(skill);
        otherSkills.appendChild(skillElement);
    });
}

// Create a skill element
function createSkillElement(skill) {
    const skillElement = document.createElement('div');
    skillElement.className = 'skill-item';
    skillElement.innerHTML = `
        <div class="skill-name">
            <span>${skill.name}</span>
            <span class="skill-percent">${skill.level}%</span>
        </div>
        <div class="skill-bar">
            <div class="skill-progress" data-level="${skill.level}" style="width: 0"></div>
        </div>
    `;
    return skillElement;
}

// Load experience into the page
function loadExperience() {
    const experienceTimeline = document.getElementById('experience-timeline');
    
    // Clear existing content
    experienceTimeline.innerHTML = '';
    
    // Add experience items
    cvData.experience.forEach((exp, index) => {
        const isOdd = index % 2 === 0;
        const timelineItem = document.createElement('div');
        timelineItem.className = `timeline-item ${isOdd ? 'left' : 'right'}`;
        
        timelineItem.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <span class="timeline-date">${exp.period}</span>
                <h3 class="timeline-title">${exp.title}</h3>
                <div class="timeline-company">${exp.company}</div>
                <p class="timeline-description">${exp.description}</p>
            </div>
        `;
        
        experienceTimeline.appendChild(timelineItem);
    });
}

// Load education into the page
function loadEducation() {
    const educationTimeline = document.getElementById('education-timeline');
    
    // Clear existing content
    educationTimeline.innerHTML = '';
    
    // Add education items
    cvData.education.forEach((edu, index) => {
        const isOdd = index % 2 === 0;
        const timelineItem = document.createElement('div');
        timelineItem.className = `timeline-item ${isOdd ? 'left' : 'right'}`;
        
        timelineItem.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <span class="timeline-date">${edu.period}</span>
                <h3 class="timeline-title">${edu.degree}</h3>
                <div class="timeline-company">${edu.school}</div>
                <p class="timeline-description">${edu.description}</p>
            </div>
        `;
        
        educationTimeline.appendChild(timelineItem);
    });
}

// Load portfolio items
function loadPortfolio() {
    const portfolioGrid = document.getElementById('portfolio-grid');
    
    // Clear existing content
    portfolioGrid.innerHTML = '';
    
    // Add portfolio items
    cvData.projects.forEach(project => {
        const projectElement = document.createElement('div');
        projectElement.className = `portfolio-item ${project.category}`;
        
        projectElement.innerHTML = `
            <div class="portfolio-img-container">
                <img src="assets/images/${project.image}" alt="${project.title}" class="portfolio-img">
                <div class="portfolio-overlay">
                    <h3 class="portfolio-title">${project.title}</h3>
                    <p class="portfolio-category">${project.technologies}</p>
                    <div class="portfolio-links">
                        <a href="${project.demo}" class="portfolio-link" title="Xem Demo">
                            <i class="fas fa-link"></i>
                        </a>
                        <a href="${project.source}" class="portfolio-link" title="Xem Mã Nguồn">
                            <i class="fab fa-github"></i>
                        </a>
                    </div>
                </div>
            </div>
            <div class="portfolio-info">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
            </div>
        `;
        
        portfolioGrid.appendChild(projectElement);
    });
}

// Initialize portfolio filter
function initPortfolioFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            // Filter portfolio items
            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Initialize skill animations
function initSkillAnimations() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const level = skillBar.getAttribute('data-level');
                skillBar.style.width = `${level}%`;
                observer.unobserve(skillBar);
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}

// Initialize stats counter
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target;
                const target = parseInt(statNumber.getAttribute('data-count'));
                const duration = 2000; // 2 seconds
                const step = (target / (duration / 16)); // 60fps
                let current = 0;
                
                const updateCounter = () => {
                    current += step;
                    if (current < target) {
                        statNumber.textContent = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        statNumber.textContent = target + '+';
                    }
                };
                
                updateCounter();
                observer.unobserve(statNumber);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(number => {
        observer.observe(number);
    });
}

// Initialize contact form
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const formValues = {};
            
            for (let [key, value] of formData.entries()) {
                formValues[key] = value;
            }
            
            // Here you would typically send the form data to a server
            console.log('Form submitted:', formValues);
            
            // Show success message
            alert('Cảm ơn bạn đã liên hệ! Tôi sẽ phản hồi sớm nhất có thể.');
            
            // Reset form
            this.reset();
        });
    }
}

// Add smooth scrolling to all links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});
