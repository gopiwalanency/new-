// Project data
const projects = [
    {
        id: 1,
        title: "E-Commerce Platform",
        description: "A modern e-commerce platform built with React and Node.js, featuring user authentication, payment integration, and real-time inventory management.",
        image: "https://via.placeholder.com/600x400",
        technologies: ["React", "Node.js", "MongoDB", "Stripe API", "Redux"],
        liveLink: "https://example.com",
        githubLink: "https://github.com"
    },
    {
        id: 2,
        title: "Task Management App",
        description: "A collaborative task management application with drag-and-drop functionality, real-time updates, and team collaboration features.",
        image: "https://via.placeholder.com/600x400",
        technologies: ["Vue.js", "Firebase", "Tailwind CSS", "Vuex"],
        liveLink: "https://example.com",
        githubLink: "https://github.com"
    },
    {
        id: 3,
        title: "Weather Dashboard",
        description: "A responsive weather dashboard that provides real-time weather data, forecasts, and interactive weather maps for multiple locations.",
        image: "https://via.placeholder.com/600x400",
        technologies: ["JavaScript", "Weather API", "Chart.js", "CSS3"],
        liveLink: "https://example.com",
        githubLink: "https://github.com"
    },
    {
        id: 4,
        title: "Social Media Analytics",
        description: "Analytics dashboard for social media metrics with data visualization, trend analysis, and automated reporting features.",
        image: "https://via.placeholder.com/600x400",
        technologies: ["React", "D3.js", "Express", "PostgreSQL"],
        liveLink: "https://example.com",
        githubLink: "https://github.com"
    },
    {
        id: 5,
        title: "Portfolio Website",
        description: "A beautiful portfolio website with smooth animations, responsive design, and optimized performance for showcasing creative work.",
        image: "https://via.placeholder.com/600x400",
        technologies: ["HTML5", "CSS3", "JavaScript", "GSAP"],
        liveLink: "https://example.com",
        githubLink: "https://github.com"
    },
    {
        id: 6,
        title: "Blog Platform",
        description: "A full-featured blogging platform with markdown support, comment system, and SEO optimization for content creators.",
        image: "https://via.placeholder.com/600x400",
        technologies: ["Next.js", "TypeScript", "Prisma", "MySQL"],
        liveLink: "https://example.com",
        githubLink: "https://github.com"
    }
];

// DOM elements
const workGrid = document.getElementById('workGrid');
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
    setupEventListeners();
    setupScrollAnimations();
    setupSmoothScroll();
});

// Render projects
function renderProjects() {
    workGrid.innerHTML = '';
    
    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card animate-on-scroll';
        projectCard.innerHTML = `
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}">
                <div class="project-overlay">
                    <span>View Details</span>
                </div>
            </div>
            <div class="project-info">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description.substring(0, 100)}...</p>
                <div class="project-tech">
                    ${project.technologies.slice(0, 3).map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
            </div>
        `;
        
        projectCard.addEventListener('click', () => {
            window.location.href = `project${project.id}.html`;
        });
        workGrid.appendChild(projectCard);
    });
}


// Event listeners
function setupEventListeners() {
    
    // Mobile menu toggle
    mobileMenu.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });
    
    // Contact form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Here you would normally send the data to a server
            // For now, we'll just show a success message
            showNotification('Message sent successfully! I\'ll get back to you soon.');
            contactForm.reset();
        });
    }
}

// Scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all elements with animate-on-scroll class
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

// Smooth scrolling
function setupSmoothScroll() {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Notification system
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        animation: slideInRight 0.3s ease, slideOutRight 0.3s ease 2.7s forwards;
    `;
    
    // Add animation keyframes
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Add typing effect to hero title
function typeWriter() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        let i = 0;
        
        function type() {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(type, 50);
            }
        }
        
        setTimeout(type, 500);
    }
}

// Initialize typing effect
typeWriter();

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add hover effect to project cards
document.addEventListener('mousemove', (e) => {
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });
});

document.addEventListener('mouseleave', () => {
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    });
});
