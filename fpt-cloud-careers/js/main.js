document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a nav link
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            if (navLinks.classList.contains('active')) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    });

    // File upload preview
    const fileInput = document.getElementById('cv');
    const fileName = document.querySelector('.file-name');
    
    if (fileInput) {
        fileInput.addEventListener('change', function() {
            if (this.files.length > 0) {
                fileName.textContent = this.files[0].name;
            } else {
                fileName.textContent = 'Chưa có tệp nào được chọn';
            }
        });
    }

    // Form submission
    const jobApplicationForm = document.getElementById('jobApplicationForm');
    const successModal = document.getElementById('successModal');
    const closeModal = document.querySelector('.close-modal');
    
    if (jobApplicationForm) {
        jobApplicationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Here you would typically send the form data to a server
            // For this example, we'll just show the success modal
            successModal.style.display = 'flex';
            setTimeout(() => {
                successModal.classList.add('active');
            }, 10);
            
            // Reset form
            this.reset();
            if (fileName) {
                fileName.textContent = 'Chưa có tệp nào được chọn';
            }
        });
    }
    
    // Close modal when clicking the close button
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            successModal.classList.remove('active');
            setTimeout(() => {
                successModal.style.display = 'none';
            }, 300);
        });
    }
    
    // Close modal when clicking outside the modal content
    window.addEventListener('click', function(e) {
        if (e.target === successModal) {
            successModal.classList.remove('active');
            setTimeout(() => {
                successModal.style.display = 'none';
            }, 300);
        }
    });

    // Job filtering
    const departmentFilter = document.getElementById('department');
    const locationFilter = document.getElementById('location');
    const jobListings = document.querySelectorAll('.job-detail');
    
    function filterJobs() {
        const selectedDepartment = departmentFilter ? departmentFilter.value : 'all';
        const selectedLocation = locationFilter ? locationFilter.value : 'all';
        
        jobListings.forEach(job => {
            const jobDepartment = job.getAttribute('data-department');
            const jobLocation = job.getAttribute('data-location');
            
            const departmentMatch = selectedDepartment === 'all' || jobDepartment === selectedDepartment;
            const locationMatch = selectedLocation === 'all' || jobLocation === selectedLocation;
            
            if (departmentMatch && locationMatch) {
                job.style.display = 'block';
            } else {
                job.style.display = 'none';
            }
        });
    }
    
    if (departmentFilter && locationFilter) {
        departmentFilter.addEventListener('change', filterJobs);
        locationFilter.addEventListener('change', filterJobs);
    }

    // Get position from URL parameter and set it in the form
    function getUrlParameter(name) {
        name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
        const regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
        const results = regex.exec(location.search);
        return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
    }
    
    const positionSelect = document.getElementById('position');
    const positionFromUrl = getUrlParameter('position');
    
    if (positionSelect && positionFromUrl) {
        for (let i = 0; i < positionSelect.options.length; i++) {
            if (positionSelect.options[i].text.includes(positionFromUrl)) {
                positionSelect.selectedIndex = i;
                break;
            }
        }
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add animation on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.about-card, .job-card, .benefit');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial state for animation
    const animatedElements = document.querySelectorAll('.about-card, .job-card, .benefit');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Run animation on load and scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
});
