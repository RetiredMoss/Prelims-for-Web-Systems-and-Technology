// Faculty Data
const facultyData = [
    {
        name: "Engr. Val Patrick Fabregas",
        position: "Professor",
        specialization: "Artificial Intelligence, Machine Learning"
    },
    {
        name: "Mr. Roberto L. Malitao MIT",
        position: "Professor",
        specialization: "Algorithms, Data Structures, Web Development, Character Design, Animation"
    },
    {
        name: "Dr. Luvim Eusebio",
        position: "Professor",
        specialization: "Network Security, Cybersecurity, Data Structures"
    },
    {
        name: "Ms. Maribel Sandigon",
        position: "Assistant Professor",
        specialization: "Web Development, Cloud Computing"
    },
    {
        name: "Mr. Homer T. Favenir",
        position: "Professor",
        specialization: "Web Development, Algorithms, Software Engineering"
    },
    {
        name: "Ms. Febielyn Molina Portilla",
        position: "Department Secretary",
        specialization: "Secretariat work"
    },
    {
        name: "Ms. Fe M. Antonio",
        position: "Professor",
        specialization: "Data Structures, Web Development, Data Analytics"
    }
];

// Announcements Data
const announcementsData = [
    {
        title: "Enrollment for Second Semester Now Open",
        date: "2024-01-15",
        content: "Students can now enroll for the second semester. Please visit the registrar's office or use the online enrollment system.",
        type: "general"
    },
    {
        title: "Hackathon 2024 Registration",
        date: "2024-01-20",
        content: "Join our annual hackathon! Registration is now open for all CS students. Form your teams and compete for exciting prizes.",
        type: "event"
    },
    {
        title: "Thesis Defense Schedule - Updated",
        date: "2024-01-18",
        content: "The thesis defense schedule has been updated. Please check with your adviser for your assigned date and time.",
        type: "urgent"
    },
    {
        title: "Guest Lecture: Future of AI",
        date: "2024-01-25",
        content: "Join us for an exclusive lecture by industry expert Dr. Alan Thompson on the future of artificial intelligence. Venue: Main Auditorium, 2:00 PM",
        type: "event"
    },
    {
        title: "Library Extended Hours During Finals",
        date: "2024-01-22",
        content: "The library will be open 24/7 during the finals week to support your study needs.",
        type: "general"
    }
];

// Smooth Scrolling Navigation
document.addEventListener('DOMContentLoaded', function() {
    // Navigation smooth scroll
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
                
                // Update active link
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                
                // Close mobile menu if open
                document.getElementById('navMenu').classList.remove('active');
            }
        });
    });

    // Mobile Navigation Toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // Initialize Faculty Directory
    initializeFaculty();
    
    // Initialize Announcements
    initializeAnnouncements();
    
    // Initialize Program Toggles
    initializeProgramToggles();
    
    // Initialize Contact Form
    initializeContactForm();
    
    // Intersection Observer for active nav links
    observeSections();
});

// Faculty Directory Functions
function initializeFaculty() {
    const searchInput = document.getElementById('facultySearch');
    
    // Display all faculty initially
    displayFaculty(facultyData);
    
    // Search functionality
    searchInput.addEventListener('input', function() {
        filterFaculty();
    });
}

function displayFaculty(faculty) {
    const facultyGrid = document.getElementById('facultyGrid');
    
    if (faculty.length === 0) {
        facultyGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #6b7280;">No faculty members found.</p>';
        return;
    }
    
    facultyGrid.innerHTML = faculty.map(member => `
        <div class="faculty-card">
            <h3>${member.name}</h3>
            <p class="faculty-position">${member.position}</p>
            <p class="faculty-specialization"><strong>Specialization:</strong> ${member.specialization}</p>
        </div>
    `).join('');
}

function filterFaculty() {
    const searchTerm = document.getElementById('facultySearch').value.toLowerCase();
    
    let filtered = facultyData;
    
    // Filter by search term
    if (searchTerm) {
        filtered = filtered.filter(member => 
            member.name.toLowerCase().includes(searchTerm) ||
            member.specialization.toLowerCase().includes(searchTerm)
        );
    }
    
    displayFaculty(filtered);
}

// Announcements Functions
function initializeAnnouncements() {
    const board = document.getElementById('announcementBoard');
    
    // Sort announcements by date (newest first)
    const sortedAnnouncements = announcementsData.sort((a, b) => 
        new Date(b.date) - new Date(a.date)
    );
    
    board.innerHTML = sortedAnnouncements.map(announcement => `
        <div class="announcement-card ${announcement.type === 'urgent' ? 'urgent' : ''}">
            <div class="announcement-header">
                <h3>${announcement.title}</h3>
                <span class="announcement-date">${formatDate(announcement.date)}</span>
            </div>
            ${announcement.type === 'urgent' ? '<span class="announcement-badge urgent">URGENT</span>' : ''}
            ${announcement.type === 'event' ? '<span class="announcement-badge">EVENT</span>' : ''}
            <p>${announcement.content}</p>
        </div>
    `).join('');
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Program Toggles and Tabs
function initializeProgramToggles() {
    const programCards = document.querySelectorAll('.program-card');
    
    programCards.forEach(card => {
        const toggleBtn = card.querySelector('.program-toggle');
        const details = card.querySelector('.program-details');
        const tabBtns = card.querySelectorAll('.tab-btn');
        
        // Toggle details
        toggleBtn.addEventListener('click', function() {
            const isActive = details.classList.contains('active');
            details.classList.toggle('active');
            toggleBtn.textContent = isActive ? 'View Details' : 'Hide Details';
        });
        
        // Tab switching
        tabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const targetTab = this.getAttribute('data-tab');
                
                // Remove active from all tabs and contents in this card
                card.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                card.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
                
                // Add active to clicked tab and corresponding content
                this.classList.add('active');
                card.querySelector(`#${targetTab}`).classList.add('active');
            });
        });
    });
}

// Contact Form Validation
function initializeContactForm() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear previous errors
        clearErrors();
        
        // Validate form
        let isValid = true;
        
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');
        
        // Name validation
        if (name.value.trim().length < 2) {
            showError(name, 'Name must be at least 2 characters long');
            isValid = false;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value.trim())) {
            showError(email, 'Please enter a valid email address');
            isValid = false;
        }
        
        // Subject validation
        if (subject.value.trim().length < 3) {
            showError(subject, 'Subject must be at least 3 characters long');
            isValid = false;
        }
        
        // Message validation
        if (message.value.trim().length < 10) {
            showError(message, 'Message must be at least 10 characters long');
            isValid = false;
        }
        
        if (isValid) {
            // Show success message
            const successMsg = document.getElementById('formSuccess');
            successMsg.textContent = 'Thank you for your message! We will get back to you soon.';
            successMsg.classList.add('show');
            
            // Reset form
            form.reset();
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                successMsg.classList.remove('show');
            }, 5000);
        }
    });
}

function showError(input, message) {
    const formGroup = input.parentElement;
    const errorElement = formGroup.querySelector('.error-message');
    
    formGroup.classList.add('error');
    errorElement.textContent = message;
}

function clearErrors() {
    const errorGroups = document.querySelectorAll('.form-group.error');
    errorGroups.forEach(group => {
        group.classList.remove('error');
        group.querySelector('.error-message').textContent = '';
    });
}

// Intersection Observer for Navigation
function observeSections() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const options = {
        threshold: 0.3
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, options);
    
    sections.forEach(section => {
        observer.observe(section);
    });
}
