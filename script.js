// Wait for the HTML to fully load
document.addEventListener('DOMContentLoaded', function() {
    
    // ==================== PAGE DETECTION ====================
    // Check which page we're on based on the URL or page content
    const isProjectsPage = window.location.pathname.includes('projects.html') || 
                        document.querySelector('.project-details') !== null;
    
    const isIndexPage = window.location.pathname.includes('index.html') || 
                        window.location.pathname === '/' ||
                        document.querySelector('#home') !== null;
    
    // ==================== INDEX PAGE: ACTIVE NAVIGATION HIGHLIGHTING ====================
    if (isIndexPage) {
        
        // Get all sections that have an ID (home, about, projects, contact)
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-links a');
        
        // Function to update which nav link is active based on scroll position
        function updateActiveNavLink() {
            let currentSection = '';
            const scrollPosition = window.scrollY + 150;
            
            // Check each section to see if we're scrolled to it
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionBottom = sectionTop + section.offsetHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                    currentSection = section.getAttribute('id');
                }
            });
            
            // Special case: at the very top of page (Home section)
            if (window.scrollY < 100) {
                currentSection = 'home';
            }
            
            // Update each nav link
            navLinks.forEach(link => {
                link.classList.remove('active');
                const href = link.getAttribute('href').substring(1);
                if (href === currentSection) {
                    link.classList.add('active');
                }
            });
        }
        
        // Run the function on scroll, load, and resize
        window.addEventListener('scroll', updateActiveNavLink);
        window.addEventListener('load', updateActiveNavLink);
        window.addEventListener('resize', updateActiveNavLink);
        
        // Smooth scrolling for nav links
        navLinks.forEach(link => {
            link.addEventListener('click', function(event) {
                event.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    history.pushState(null, null, `#${targetId}`);
                }
            });
        });
    }
    
    // ==================== PROJECTS PAGE: COLLAPSIBLE SIDEBAR & ACTIVE LINKS ====================
    if (isProjectsPage) {
        
        // ---- Part 1: Collapsible Sidebar ----
        const sidebar = document.getElementById('projectSidebar');
        const handle = document.getElementById('sidebarHandle');
        const closeBtn = document.getElementById('closeSidebar');
        
        if (sidebar && handle) {
            // Toggle sidebar when clicking the handle
            handle.addEventListener('click', function() {
                sidebar.classList.toggle('open');
            });
            
            // Close sidebar when clicking the close button
            if (closeBtn) {
                closeBtn.addEventListener('click', function() {
                    sidebar.classList.remove('open');
                });
            }
            
            // Get all project navigation links
            const projectNavLinks = document.querySelectorAll('.project-nav-link');
            
            // Close sidebar on mobile when a link is clicked
            projectNavLinks.forEach(link => {
                link.addEventListener('click', function() {
                    if (window.innerWidth < 768) {
                        sidebar.classList.remove('open');
                    }
                });
            });
            
            // Close when clicking outside on mobile
            document.addEventListener('click', function(event) {
                if (window.innerWidth < 768) {
                    if (!sidebar.contains(event.target)) {
                        sidebar.classList.remove('open');
                    }
                }
            });
        }
        
        // ---- Part 2: Active Project Link Highlighting ----
        const projectSections = document.querySelectorAll('.project-details');
        const projectNavLinks = document.querySelectorAll('.project-nav-link');
        
        function updateActiveProject() {
            let currentSectionId = '';
            const scrollPosition = window.scrollY + 200;
            
            projectSections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionBottom = sectionTop + section.offsetHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                    currentSectionId = section.getAttribute('id');
                }
            });
            
            projectNavLinks.forEach(link => {
                link.classList.remove('active');
                const linkTarget = link.getAttribute('href').substring(1);
                if (linkTarget === currentSectionId) {
                    link.classList.add('active');
                }
            });
        }
        
        window.addEventListener('scroll', updateActiveProject);
        window.addEventListener('load', updateActiveProject);
        window.addEventListener('resize', updateActiveProject);
        
        // Smooth scrolling for project links
        projectNavLinks.forEach(link => {
            link.addEventListener('click', function(event) {
                event.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    history.pushState(null, null, `#${targetId}`);
                }
            });
        });
    }
    
});
// Add this INSIDE your DOMContentLoaded event listener, after the page detection

// ==================== CONTACT FORM HANDLING ====================
// Initialize EmailJS with your Public Key
emailjs.init("VlFl-uvH_4mycT3HW");  // Replace with your actual Public Key

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const statusDiv = document.getElementById('formStatus');
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Basic validation
        if (!name || !email || !message) {
            statusDiv.textContent = '❌ Please fill in all fields';
            statusDiv.className = 'form-status error';
            return;
        }
        
        if (!email.includes('@') || !email.includes('.')) {
            statusDiv.textContent = '❌ Please enter a valid email address';
            statusDiv.className = 'form-status error';
            return;
        }
        
        // Show sending status
        statusDiv.textContent = '📧 Sending message...';
        statusDiv.className = 'form-status';
        statusDiv.style.display = 'block';
        
        // Prepare template parameters
        const templateParams = {
            from_name: name,
            from_email: email,
            message: message,
            to_name: 'Emna'  // Your name for personalization
        };
        
        // Send email using EmailJS
        emailjs.send(
            'service_xvzua8r',      // Replace with your Service ID
            'template_uosn6nm',     // Replace with your Template ID
            templateParams
        )
        .then(function(response) {
            console.log('SUCCESS!', response.status, response.text);
            statusDiv.textContent = '✅ Message sent successfully! I\'ll get back to you soon.';
            statusDiv.className = 'form-status success';
            contactForm.reset();  // Clear the form
            
            // Clear success message after 5 seconds
            setTimeout(() => {
                statusDiv.style.display = 'none';
            }, 5000);
        })
        .catch(function(error) {
            console.error('FAILED...', error);
            statusDiv.textContent = '❌ Something went wrong. Please try again or email me directly at jaidiemna10@gmail.com';
            statusDiv.className = 'form-status error';
            
            // Clear error message after 5 seconds
            setTimeout(() => {
                statusDiv.style.display = 'none';
            }, 5000);
        });
    });
}