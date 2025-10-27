// ========================================
// Theme Toggle Functionality
// ========================================

const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    body.classList.add(savedTheme);
    updateThemeIcon(savedTheme);
}

// Theme toggle event listener
themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    body.classList.toggle('dark-theme');
    
    const currentTheme = body.classList.contains('dark-theme') ? 'dark-theme' : 'light-theme';
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon(currentTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('.theme-icon');
    icon.textContent = theme === 'dark-theme' ? '☀️' : '🌙';
}

// ========================================
// Mobile Menu Toggle
// ========================================

const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.querySelector('.nav-menu');

mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('mobile-active');
    mobileMenuToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('mobile-active');
        mobileMenuToggle.classList.remove('active');
    });
});

// ========================================
// Scroll Animations (AOS - Animate On Scroll)
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
        }
    });
}, observerOptions);

// Observe all elements with data-aos attribute
document.querySelectorAll('[data-aos]').forEach(el => {
    observer.observe(el);
});

// ========================================
// Stats Counter Animation
// ========================================

const animateCounter = (element, target) => {
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animate')) {
            entry.target.classList.add('animate');
            const statNumber = entry.target.querySelector('.stat-number');
            if (statNumber) {
                const targetValue = parseInt(statNumber.textContent);
                animateCounter(statNumber, targetValue);
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item').forEach(stat => {
    statsObserver.observe(stat);
});

// ========================================
// Portfolio Filter Functionality
// ========================================

const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            // Get filter value
            const filterValue = button.getAttribute('data-filter');
            
            // Filter portfolio cards
            portfolioCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ========================================
// Navbar Scroll Effect
// ========================================

const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        navbar.style.boxShadow = '0 2px 10px var(--shadow)';
    } else if (currentScroll > lastScroll) {
        // Scrolling down
        navbar.style.transform = 'translateY(-100%)';
    } else {
        // Scrolling up
        navbar.style.transform = 'translateY(0)';
        navbar.style.boxShadow = '0 2px 10px var(--shadow)';
    }
    
    lastScroll = currentScroll;
});

// ========================================
// Form Submission Handler
// ========================================

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = {
            name: contactForm.querySelector('#name').value,
            email: contactForm.querySelector('#email').value,
            subject: contactForm.querySelector('#subject').value,
            message: contactForm.querySelector('#message').value
        };
        
        // Show success message
        alert(`Thank you ${formData.name}! Your message has been received. I'll get back to you soon.`);
        
        // Reset form
        contactForm.reset();
        
        // In a real application, you would send this data to a server
        console.log('Form data:', formData);
    });
}

// ========================================
// Smooth Scroll for Navigation Links
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// Project Modal Functionality
// ========================================

const projectData = {
    project1: {
        title: 'Modern Villa Design',
        category: 'Residential',
        description: 'A contemporary villa design that seamlessly blends indoor and outdoor living spaces. This project features expansive glass walls, minimalist aesthetics, and strategic use of natural light to create a sense of openness and tranquility.',
        details: [
            'Area: 4,500 sq ft',
            'Client: Private Residence',
            'Status: Completed 2023',
            'Location: Patna, Bihar'
        ],
        images: [
            'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800',
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800'
        ]
    },
    project2: {
        title: 'Corporate Office Space',
        category: 'Commercial',
        description: 'A modern office complex designed to foster collaboration and innovation. The design incorporates flexible workspaces, sustainable materials, and biophilic elements to enhance productivity and well-being.',
        details: [
            'Area: 15,000 sq ft',
            'Client: Tech Solutions Inc.',
            'Status: Completed 2023',
            'Location: Patna, Bihar'
        ],
        images: [
            'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
            'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800'
        ]
    },
    project3: {
        title: 'Urban Garden Landscape',
        category: 'Landscape',
        description: 'An eco-friendly landscape design that transforms urban spaces into green havens. This project combines sustainable landscaping practices with aesthetic beauty, incorporating native plants, rainwater harvesting, and low-maintenance design principles.',
        details: [
            'Area: 8,000 sq ft',
            'Client: Urban Community',
            'Status: Completed 2022',
            'Location: Patna, Bihar'
        ],
        images: [
            'https://images.unsplash.com/photo-1449824913935-9a10bd0e0872?w=800',
            'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'
        ]
    },
    project4: {
        title: 'Luxury Apartment Complex',
        category: 'Residential',
        description: 'A high-end residential complex featuring luxurious amenities and thoughtful design. The project focuses on creating private yet connected living spaces with panoramic views and premium finishes.',
        details: [
            'Area: 25,000 sq ft',
            'Client: Real Estate Developers',
            'Status: In Progress',
            'Location: Patna, Bihar'
        ],
        images: [
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
            'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800'
        ]
    },
    project5: {
        title: 'Retail Complex Design',
        category: 'Commercial',
        description: 'A modern retail complex designed to provide an optimal shopping experience. The design emphasizes natural light, spacious walkways, and versatile spaces that can adapt to different retail needs.',
        details: [
            'Area: 30,000 sq ft',
            'Client: Shopping Mall',
            'Status: Completed 2023',
            'Location: Patna, Bihar'
        ],
        images: [
            'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
            'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800'
        ]
    },
    project6: {
        title: 'Community Park',
        category: 'Landscape',
        description: 'A vibrant community park designed to serve as a gathering space for people of all ages. The design includes playgrounds, walking paths, seating areas, and sustainable landscaping.',
        details: [
            'Area: 50,000 sq ft',
            'Client: City Municipality',
            'Status: Completed 2022',
            'Location: Patna, Bihar'
        ],
        images: [
            'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
            'https://images.unsplash.com/photo-1449824913935-9a10bd0e0872?w=800'
        ]
    }
};

function openProjectModal(projectId) {
    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');
    const project = projectData[projectId];
    
    if (!project) return;
    
    modalBody.innerHTML = `
        <div class="modal-project-content">
            <h2 class="modal-project-title">${project.title}</h2>
            <p class="modal-project-category">${project.category}</p>
            <p class="modal-project-description">${project.description}</p>
            
            <div class="modal-project-details">
                <h3>Project Details</h3>
                <ul>
                    ${project.details.map(detail => `<li>${detail}</li>`).join('')}
                </ul>
            </div>
            
            <div class="modal-project-images">
                ${project.images.map(img => `
                    <div class="modal-image">
                        <img src="${img}" alt="${project.title}">
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modal
const modal = document.getElementById('projectModal');
if (modal) {
    const closeModal = modal.querySelector('.close-modal');
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// ========================================
// Initialize on page load
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize smooth scroll
    document.body.style.scrollBehavior = 'smooth';
    
    // Add fade-in animation to hero content
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroButtons = document.querySelector('.hero-buttons');
    
    if (heroTitle) {
        setTimeout(() => {
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 100);
    }
    
    if (heroSubtitle) {
        setTimeout(() => {
            heroSubtitle.style.opacity = '1';
            heroSubtitle.style.transform = 'translateY(0)';
        }, 300);
    }
    
    if (heroButtons) {
        setTimeout(() => {
            heroButtons.style.opacity = '1';
            heroButtons.style.transform = 'translateY(0)';
        }, 500);
    }
});

// ========================================
// Loading Animation
// ========================================

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

