// ========================================
// Preloader
// ========================================
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    preloader.classList.add('hidden');
    setTimeout(() => {
        preloader.style.display = 'none';
    }, 500);
});

// ========================================
// Sticky Navigation
// ========================================
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ========================================
// Mobile Menu Toggle
// ========================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ========================================
// Smooth Scrolling
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = targetElement.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// Active Navigation Link on Scroll
// ========================================
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', function() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - navbar.offsetHeight - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
});

// ========================================
// Animated Counters
// ========================================
const counters = document.querySelectorAll('.counter');
const speed = 200;

const animateCounter = (counter) => {
    const target = +counter.getAttribute('data-target');
    const increment = target / speed;
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        
        if (current < target) {
            counter.textContent = Math.ceil(current);
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = target;
        }
    };
    
    updateCounter();
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => {
    counterObserver.observe(counter);
});

// ========================================
// Announcement Slider
// ========================================
const announcementItems = document.querySelectorAll('.announcement-item');
let currentAnnouncement = 0;

function showAnnouncement(index) {
    announcementItems.forEach((item, i) => {
        item.classList.remove('active');
        if (i === index) {
            item.classList.add('active');
        }
    });
}

function nextAnnouncement() {
    currentAnnouncement = (currentAnnouncement + 1) % announcementItems.length;
    showAnnouncement(currentAnnouncement);
}

// Auto-slide announcements every 5 seconds
setInterval(nextAnnouncement, 5000);

// ========================================
// Lightbox Gallery
// ========================================
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');

galleryItems.forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        const src = img.getAttribute('src');
        lightboxImg.setAttribute('src', src);
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

lightboxClose.addEventListener('click', function() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
});

lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// ========================================
// Form Validation - Admission Form
// ========================================
const admissionForm = document.getElementById('admissionForm');

if (admissionForm) {
    admissionForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const formData = new FormData(this);
        
        // Reset previous errors
        this.querySelectorAll('.error-message').forEach(msg => {
            msg.textContent = '';
        });
        this.querySelectorAll('input, select, textarea').forEach(input => {
            input.classList.remove('error');
        });
        
        // Validate Child's Name
        const childName = formData.get('childName');
        if (!childName || childName.trim().length < 2) {
            showError(this, 'childName', 'Please enter a valid name (at least 2 characters)');
            isValid = false;
        }
        
        // Validate Parent's Name
        const parentName = formData.get('parentName');
        if (!parentName || parentName.trim().length < 2) {
            showError(this, 'parentName', 'Please enter a valid parent name (at least 2 characters)');
            isValid = false;
        }
        
        // Validate Email
        const email = formData.get('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            showError(this, 'email', 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate Phone
        const phone = formData.get('phone');
        const phoneRegex = /^[0-9]{10}$/;
        if (!phone || !phoneRegex.test(phone.replace(/\s/g, ''))) {
            showError(this, 'phone', 'Please enter a valid 10-digit phone number');
            isValid = false;
        }
        
        // Validate Class Selection
        const classValue = formData.get('class');
        if (!classValue) {
            showError(this, 'class', 'Please select a class');
            isValid = false;
        }
        
        // Validate Date of Birth
        const dob = formData.get('dob');
        if (!dob) {
            showError(this, 'dob', 'Please select date of birth');
            isValid = false;
        } else {
            const dobDate = new Date(dob);
            const today = new Date();
            if (dobDate > today) {
                showError(this, 'dob', 'Date of birth cannot be in the future');
                isValid = false;
            }
        }
        
        // Validate Address
        const address = formData.get('address');
        if (!address || address.trim().length < 10) {
            showError(this, 'address', 'Please enter a valid address (at least 10 characters)');
            isValid = false;
        }
        
        if (isValid) {
            // Show success message
            showSuccessMessage(this, 'Your admission inquiry has been submitted successfully! We will contact you soon.');
            this.reset();
        }
    });
}

// ========================================
// Form Validation - Contact Form
// ========================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const formData = new FormData(this);
        
        // Reset previous errors
        this.querySelectorAll('.error-message').forEach(msg => {
            msg.textContent = '';
        });
        this.querySelectorAll('input, textarea').forEach(input => {
            input.classList.remove('error');
        });
        
        // Validate Name
        const name = formData.get('name');
        if (!name || name.trim().length < 2) {
            showError(this, 'contactName', 'Please enter a valid name (at least 2 characters)');
            isValid = false;
        }
        
        // Validate Email
        const email = formData.get('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            showError(this, 'contactEmail', 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate Phone (optional but if provided must be valid)
        const phone = formData.get('phone');
        if (phone) {
            const phoneRegex = /^[0-9]{10}$/;
            if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
                showError(this, 'contactPhone', 'Please enter a valid 10-digit phone number');
                isValid = false;
            }
        }
        
        // Validate Subject
        const subject = formData.get('subject');
        if (!subject || subject.trim().length < 3) {
            showError(this, 'contactSubject', 'Please enter a subject (at least 3 characters)');
            isValid = false;
        }
        
        // Validate Message
        const message = formData.get('message');
        if (!message || message.trim().length < 10) {
            showError(this, 'contactMessage', 'Please enter a message (at least 10 characters)');
            isValid = false;
        }
        
        if (isValid) {
            // Show success message
            showSuccessMessage(this, 'Your message has been sent successfully! We will get back to you soon.');
            this.reset();
        }
    });
}

// Helper function to show error
function showError(form, fieldId, message) {
    const field = form.querySelector(`#${fieldId}`);
    const errorElement = field.nextElementSibling;
    
    if (field && errorElement && errorElement.classList.contains('error-message')) {
        field.classList.add('error');
        errorElement.textContent = message;
    }
}

// Helper function to show success message
function showSuccessMessage(form, message) {
    const successDiv = document.createElement('div');
    successDiv.style.cssText = `
        background: linear-gradient(135deg, #10b981, #059669);
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        margin-bottom: 20px;
        text-align: center;
        font-weight: 500;
        animation: slideDown 0.5s ease;
    `;
    successDiv.textContent = message;
    
    form.insertBefore(successDiv, form.firstChild);
    
    setTimeout(() => {
        successDiv.style.animation = 'slideUp 0.5s ease';
        setTimeout(() => {
            successDiv.remove();
        }, 500);
    }, 5000);
}

// Add slideDown and slideUp animations
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    @keyframes slideUp {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
`;
document.head.appendChild(styleSheet);

// ========================================
// Back to Top Button
// ========================================
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========================================
// Scroll Animations
// ========================================
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.highlight-card, .faculty-card, .life-card, .facility-card, .gallery-item, .notice-item');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Initialize scroll animations
document.addEventListener('DOMContentLoaded', function() {
    const elements = document.querySelectorAll('.highlight-card, .faculty-card, .life-card, .facility-card, .gallery-item, .notice-item');
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    });
    
    animateOnScroll();
});

window.addEventListener('scroll', animateOnScroll);

// ========================================
// Form Input Animations
// ========================================
document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
    });
});

// ========================================
// Dynamic Year in Footer
// ========================================
const footerYear = document.querySelector('.footer-bottom p');
if (footerYear) {
    const currentYear = new Date().getFullYear();
    footerYear.textContent = footerYear.textContent.replace('2025', currentYear);
}

// ========================================
// Smooth reveal on page load
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ========================================
// Admin Authentication & Dashboard
// ========================================

// Default admin credentials
const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
};

// Default data
const defaultData = {
    feeStructure: [
        { class: 'Pre-Primary', tuition: '45000', development: '10000', total: '55000' },
        { class: 'Primary (I-V)', tuition: '55000', development: '12000', total: '67000' },
        { class: 'Middle School (VI-VIII)', tuition: '65000', development: '15000', total: '80000' },
        { class: 'Secondary (IX-X)', tuition: '75000', development: '18000', total: '93000' },
        { class: 'Senior Secondary (XI-XII)', tuition: '85000', development: '20000', total: '105000' }
    ],
    announcements: [
        'Admissions Open for Academic Year 2025-26. Apply Now!',
        'Sports Day scheduled for March 15th, 2025',
        'Annual Science Exhibition on March 20th, 2025'
    ],
    hero: {
        title: 'Welcome to Bright Future School',
        subtitle: 'Nurturing Young Minds for a Brighter Tomorrow',
        description: 'Where Excellence Meets Opportunity. Join us on a journey of discovery, growth, and achievement.',
        background: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1920&h=1080&fit=crop'
    },
    gallery: [
        'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&h=300&fit=crop'
    ],
    notices: [
        { day: '15', month: 'Mar', title: 'Admissions Open 2025-26', description: 'Admissions are now open for the academic year 2025-26. Last date for application: April 30, 2025.', important: true },
        { day: '20', month: 'Mar', title: 'Annual Science Exhibition', description: 'Students will showcase their innovative science projects. Parents are welcome to attend.', important: false },
        { day: '25', month: 'Mar', title: 'Parent-Teacher Meeting', description: 'PTM for classes I-XII. Time: 9:00 AM to 2:00 PM.', important: false },
        { day: '01', month: 'Apr', title: 'Summer Camp Registration', description: 'Registration begins for summer camp activities. Limited seats available.', important: false },
        { day: '10', month: 'Apr', title: 'Holiday Announcement', description: 'School will remain closed for summer vacation from April 15 to June 1.', important: false }
    ]
};

// Load saved data from localStorage
function loadSavedData() {
    const savedData = localStorage.getItem('schoolData');
    const data = savedData ? JSON.parse(savedData) : defaultData;
    
    // Apply hero data
    if (data.hero) {
        const heroSection = document.getElementById('home');
        document.getElementById('heroTitleDisplay').textContent = data.hero.title;
        document.getElementById('heroSubtitleDisplay').textContent = data.hero.subtitle;
        document.getElementById('heroDescriptionDisplay').textContent = data.hero.description;
        
        // Use uploaded image if available, otherwise use URL
        const backgroundImage = data.hero.uploadedImage || data.hero.background;
        if (backgroundImage) {
            heroSection.style.background = `linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.7)), url('${backgroundImage}') center/cover no-repeat`;
        }
    }
    
    // Apply fee structure
    if (data.feeStructure) {
        updateFeeTable(data.feeStructure);
    }
    
    // Apply announcements
    if (data.announcements) {
        updateAnnouncements(data.announcements);
    }
    
    // Apply gallery
    if (data.gallery) {
        updateGallery(data.gallery);
    }
    
    // Apply notices
    if (data.notices) {
        updateNotices(data.notices);
    }
}

// Save data to localStorage
function saveData(data) {
    localStorage.setItem('schoolData', JSON.stringify(data));
}

// Get current data
function getCurrentData() {
    const savedData = localStorage.getItem('schoolData');
    return savedData ? JSON.parse(savedData) : defaultData;
}

// Global variables for image uploads
let currentUploadedImageBase64 = null;
let currentGalleryImages = [];

// Check if admin is logged in
let isAdminLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';

// DOM Elements
const loginModal = document.getElementById('loginModal');
const adminDashboard = document.getElementById('adminDashboard');
const loginForm = document.getElementById('loginForm');
const adminLoginBtn = document.querySelector('.admin-login-btn');
const modalClose = document.querySelector('.modal-close');
const logoutBtn = document.getElementById('logoutBtn');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// Show admin dashboard if already logged in
if (isAdminLoggedIn) {
    adminDashboard.style.display = 'block';
    loadSavedData();
    initializeEditors();
}

// Admin login button click
adminLoginBtn.addEventListener('click', function(e) {
    e.preventDefault();
    if (isAdminLoggedIn) {
        adminDashboard.style.display = 'block';
        loadSavedData();
        initializeEditors();
    } else {
        loginModal.classList.add('active');
    }
});

// Close modal
modalClose.addEventListener('click', function() {
    loginModal.classList.remove('active');
});

// Close modal on outside click
loginModal.addEventListener('click', function(e) {
    if (e.target === loginModal) {
        loginModal.classList.remove('active');
    }
});

// Login form submission
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;
    
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        isAdminLoggedIn = true;
        localStorage.setItem('adminLoggedIn', 'true');
        loginModal.classList.remove('active');
        adminDashboard.style.display = 'block';
        loginForm.reset();
        loadSavedData();
        initializeEditors();
        alert('Login successful!');
    } else {
        alert('Invalid username or password!');
    }
});

// Logout functionality
logoutBtn.addEventListener('click', function() {
    isAdminLoggedIn = false;
    localStorage.setItem('adminLoggedIn', 'false');
    adminDashboard.style.display = 'none';
    alert('Logged out successfully!');
});

// Tab switching
tabBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const tabId = this.getAttribute('data-tab');
        
        // Remove active class from all tabs and contents
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        // Add active class to clicked tab and corresponding content
        this.classList.add('active');
        document.getElementById(`${tabId}-tab`).classList.add('active');
    });
});

// ========================================
// Editor Initialization
// ========================================

function initializeEditors() {
    const data = getCurrentData();
    
    // Initialize fee editor
    initializeFeeEditor(data.feeStructure);
    
    // Initialize announcements editor
    initializeAnnouncementsEditor(data.announcements);
    
    // Initialize hero editor
    initializeHeroEditor(data.hero);
    
    // Initialize gallery editor
    initializeGalleryEditor(data.gallery);
    
    // Initialize notices editor
    initializeNoticesEditor(data.notices);
}

// Fee Structure Editor
function initializeFeeEditor(feeData) {
    const feeEditor = document.getElementById('feeEditor');
    feeEditor.innerHTML = '';
    
    // Add header
    const header = document.createElement('div');
    header.className = 'fee-header';
    header.innerHTML = `
        <span>Class Level</span>
        <span>Tuition Fee</span>
        <span>Development Fee</span>
        <span>Total</span>
        <span>Action</span>
    `;
    feeEditor.appendChild(header);
    
    // Add rows
    feeData.forEach((fee, index) => {
        const row = createFeeRow(fee, index);
        feeEditor.appendChild(row);
    });
    
    // Add button
    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'btn-add';
    addBtn.textContent = '+ Add Fee Row';
    addBtn.addEventListener('click', function() {
        const newRow = createFeeRow({ class: '', tuition: '', development: '', total: '' }, feeData.length);
        feeEditor.insertBefore(newRow, addBtn);
    });
    feeEditor.appendChild(addBtn);
    
    // Form submission
    document.getElementById('feeForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const feeData = collectFeeData();
        const data = getCurrentData();
        data.feeStructure = feeData;
        saveData(data);
        updateFeeTable(feeData);
        alert('Fee structure updated successfully!');
    });
}

function createFeeRow(fee, index) {
    const row = document.createElement('div');
    row.className = 'fee-row';
    row.innerHTML = `
        <input type="text" placeholder="Class Level" value="${fee.class}" data-field="class">
        <input type="text" placeholder="Tuition" value="${fee.tuition}" data-field="tuition">
        <input type="text" placeholder="Development" value="${fee.development}" data-field="development">
        <input type="text" placeholder="Total" value="${fee.total}" data-field="total">
        <button type="button" class="btn-delete" onclick="this.parentElement.remove()">Delete</button>
    `;
    return row;
}

function collectFeeData() {
    const rows = document.querySelectorAll('.fee-row');
    const feeData = [];
    
    rows.forEach(row => {
        const inputs = row.querySelectorAll('input');
        feeData.push({
            class: inputs[0].value,
            tuition: inputs[1].value,
            development: inputs[2].value,
            total: inputs[3].value
        });
    });
    
    return feeData;
}

function updateFeeTable(feeData) {
    const table = document.getElementById('feeTableDisplay');
    const tbody = table.querySelector('tbody');
    tbody.innerHTML = '';
    
    feeData.forEach(fee => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${fee.class}</td>
            <td>₹${fee.tuition}</td>
            <td>₹${fee.development}</td>
            <td>₹${fee.total}</td>
        `;
        tbody.appendChild(row);
    });
}

// Announcements Editor
function initializeAnnouncementsEditor(announcements) {
    const announcementsEditor = document.getElementById('announcementsEditor');
    announcementsEditor.innerHTML = '';
    
    announcements.forEach((text, index) => {
        const row = document.createElement('div');
        row.className = 'announcement-row';
        row.innerHTML = `
            <input type="text" value="${text}" placeholder="Announcement text">
            <button type="button" class="btn-delete" onclick="this.parentElement.remove()">Delete</button>
        `;
        announcementsEditor.appendChild(row);
    });
    
    // Add button
    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'btn-add';
    addBtn.textContent = '+ Add Announcement';
    addBtn.addEventListener('click', function() {
        const newRow = document.createElement('div');
        newRow.className = 'announcement-row';
        newRow.innerHTML = `
            <input type="text" placeholder="Announcement text">
            <button type="button" class="btn-delete" onclick="this.parentElement.remove()">Delete</button>
        `;
        announcementsEditor.insertBefore(newRow, addBtn);
    });
    announcementsEditor.appendChild(addBtn);
    
    // Form submission
    document.getElementById('announcementsForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const announcementData = collectAnnouncementData();
        const data = getCurrentData();
        data.announcements = announcementData;
        saveData(data);
        updateAnnouncements(announcementData);
        alert('Announcements updated successfully!');
    });
}

function collectAnnouncementData() {
    const rows = document.querySelectorAll('.announcement-row');
    const announcements = [];
    
    rows.forEach(row => {
        const input = row.querySelector('input');
        if (input.value.trim()) {
            announcements.push(input.value.trim());
        }
    });
    
    return announcements;
}

function updateAnnouncements(announcements) {
    const slider = document.getElementById('announcementSlider');
    slider.innerHTML = '';
    
    announcements.forEach((text, index) => {
        const item = document.createElement('div');
        item.className = 'announcement-item' + (index === 0 ? ' active' : '');
        item.innerHTML = `
            <i class="fas fa-bullhorn"></i>
            <span>${text}</span>
        `;
        slider.appendChild(item);
    });
    
    // Reset slider
    currentAnnouncement = 0;
}

// Hero Section Editor
function initializeHeroEditor(heroData) {
    // Reset form
    document.getElementById('heroTitle').value = heroData.title || '';
    document.getElementById('heroSubtitle').value = heroData.subtitle || '';
    document.getElementById('heroDescription').value = heroData.description || '';
    document.getElementById('heroBackground').value = heroData.background || '';
    
    // Handle uploaded image if exists
    currentUploadedImageBase64 = heroData.uploadedImage || null;
    if (currentUploadedImageBase64) {
        showImagePreview(currentUploadedImageBase64);
    } else {
        document.getElementById('heroImagePreviewGroup').style.display = 'none';
    }
    
    // Remove existing event listeners by cloning
    const imageUpload = document.getElementById('heroImageUpload');
    const newImageUpload = imageUpload.cloneNode(true);
    imageUpload.parentNode.replaceChild(newImageUpload, imageUpload);
    
    // Image upload handler
    newImageUpload.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            // Check file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('Image size must be less than 5MB');
                newImageUpload.value = '';
                return;
            }
            
            // Convert to base64
            const reader = new FileReader();
            reader.onload = function(event) {
                currentUploadedImageBase64 = event.target.result;
                showImagePreview(currentUploadedImageBase64);
            };
            reader.readAsDataURL(file);
        }
    });
    
    // Remove existing event listener for remove button
    const removeBtn = document.getElementById('removeHeroImage');
    const newRemoveBtn = removeBtn.cloneNode(true);
    removeBtn.parentNode.replaceChild(newRemoveBtn, removeBtn);
    
    // Remove image handler
    newRemoveBtn.addEventListener('click', function() {
        currentUploadedImageBase64 = null;
        document.getElementById('heroImageUpload').value = '';
        document.getElementById('heroImagePreviewGroup').style.display = 'none';
    });
    
    // Remove existing event listener for form
    const heroForm = document.getElementById('heroForm');
    const newHeroForm = heroForm.cloneNode(true);
    heroForm.parentNode.replaceChild(newHeroForm, heroForm);
    
    // Form submission
    newHeroForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const heroData = {
            title: document.getElementById('heroTitle').value,
            subtitle: document.getElementById('heroSubtitle').value,
            description: document.getElementById('heroDescription').value,
            background: document.getElementById('heroBackground').value,
            uploadedImage: currentUploadedImageBase64
        };
        
        const data = getCurrentData();
        data.hero = heroData;
        saveData(data);
        
        // Apply changes
        const heroSection = document.getElementById('home');
        document.getElementById('heroTitleDisplay').textContent = heroData.title;
        document.getElementById('heroSubtitleDisplay').textContent = heroData.subtitle;
        document.getElementById('heroDescriptionDisplay').textContent = heroData.description;
        
        // Use uploaded image if available, otherwise use URL
        const backgroundImage = currentUploadedImageBase64 || heroData.background;
        if (backgroundImage) {
            heroSection.style.background = `linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.7)), url('${backgroundImage}') center/cover no-repeat`;
        }
        
        alert('Hero section updated successfully!');
    });
}

// Show image preview
function showImagePreview(base64Image) {
    const previewGroup = document.getElementById('heroImagePreviewGroup');
    const previewImg = document.getElementById('heroImagePreview');
    
    previewImg.src = base64Image;
    previewGroup.style.display = 'block';
}

// Gallery Editor
function initializeGalleryEditor(galleryData) {
    currentGalleryImages = [...galleryData];
    const galleryEditor = document.getElementById('galleryEditor');
    galleryEditor.innerHTML = '';
    
    // Display current gallery images
    renderGalleryEditor();
    
    // Add image button handler
    const addBtn = document.getElementById('addGalleryImage');
    const newAddBtn = addBtn.cloneNode(true);
    addBtn.parentNode.replaceChild(newAddBtn, addBtn);
    
    newAddBtn.addEventListener('click', function() {
        const imageUpload = document.getElementById('galleryImageUpload');
        const file = imageUpload.files[0];
        
        if (!file) {
            alert('Please select an image first');
            return;
        }
        
        // Check file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert('Image size must be less than 5MB');
            imageUpload.value = '';
            return;
        }
        
        // Convert to base64
        const reader = new FileReader();
        reader.onload = function(event) {
            currentGalleryImages.push(event.target.result);
            renderGalleryEditor();
            imageUpload.value = '';
            alert('Image added to gallery!');
        };
        reader.readAsDataURL(file);
    });
    
    // Form submission
    const galleryForm = document.getElementById('galleryForm');
    const newGalleryForm = galleryForm.cloneNode(true);
    galleryForm.parentNode.replaceChild(newGalleryForm, galleryForm);
    
    newGalleryForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const data = getCurrentData();
        data.gallery = currentGalleryImages;
        saveData(data);
        updateGallery(currentGalleryImages);
        alert('Gallery updated successfully!');
    });
}

function renderGalleryEditor() {
    const galleryEditor = document.getElementById('galleryEditor');
    galleryEditor.innerHTML = '';
    
    if (currentGalleryImages.length === 0) {
        galleryEditor.innerHTML = '<p style="color: #64748b; padding: 20px; text-align: center;">No images in gallery. Upload some images above.</p>';
        return;
    }
    
    const grid = document.createElement('div');
    grid.style.cssText = 'display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 15px; margin-top: 20px;';
    
    currentGalleryImages.forEach((image, index) => {
        const item = document.createElement('div');
        item.style.cssText = 'position: relative;';
        
        const img = document.createElement('img');
        img.src = image;
        img.style.cssText = 'width: 100%; height: 120px; object-fit: cover; border-radius: 8px; border: 2px solid #e2e8f0;';
        
        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'btn-delete';
        deleteBtn.textContent = '×';
        deleteBtn.style.cssText = 'position: absolute; top: 5px; right: 5px; width: 30px; height: 30px; padding: 0; font-size: 1.2rem; line-height: 1;';
        deleteBtn.onclick = function() {
            currentGalleryImages.splice(index, 1);
            renderGalleryEditor();
        };
        
        item.appendChild(img);
        item.appendChild(deleteBtn);
        grid.appendChild(item);
    });
    
    galleryEditor.appendChild(grid);
}

function updateGallery(galleryImages) {
    const galleryGrid = document.getElementById('galleryGridDisplay');
    galleryGrid.innerHTML = '';
    
    galleryImages.forEach(image => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `
            <img src="${image}" alt="Gallery Image">
            <div class="gallery-overlay">
                <i class="fas fa-search-plus"></i>
            </div>
        `;
        
        // Add lightbox functionality
        item.addEventListener('click', function() {
            const lightbox = document.getElementById('lightbox');
            const lightboxImg = document.getElementById('lightbox-img');
            lightboxImg.setAttribute('src', image);
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        
        galleryGrid.appendChild(item);
    });
}

// Notices Editor
function initializeNoticesEditor(notices) {
    const noticesEditor = document.getElementById('noticesEditor');
    noticesEditor.innerHTML = '';
    
    // Add header
    const header = document.createElement('div');
    header.className = 'notice-header';
    header.innerHTML = `
        <span>Day</span>
        <span>Month</span>
        <span>Title</span>
        <span>Description</span>
        <span>Action</span>
    `;
    noticesEditor.appendChild(header);
    
    // Add rows
    notices.forEach((notice, index) => {
        const row = createNoticeRow(notice, index);
        noticesEditor.appendChild(row);
    });
    
    // Add button
    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'btn-add';
    addBtn.textContent = '+ Add Notice';
    addBtn.addEventListener('click', function() {
        const newRow = createNoticeRow({ day: '', month: '', title: '', description: '', important: false }, notices.length);
        noticesEditor.insertBefore(newRow, addBtn);
    });
    noticesEditor.appendChild(addBtn);
    
    // Form submission
    document.getElementById('noticesForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const noticeData = collectNoticeData();
        const data = getCurrentData();
        data.notices = noticeData;
        saveData(data);
        updateNotices(noticeData);
        alert('Notices updated successfully!');
    });
}

function createNoticeRow(notice, index) {
    const row = document.createElement('div');
    row.className = 'notice-row';
    row.innerHTML = `
        <input type="text" placeholder="Day" value="${notice.day}" data-field="day">
        <input type="text" placeholder="Month" value="${notice.month}" data-field="month">
        <input type="text" placeholder="Title" value="${notice.title}" data-field="title">
        <input type="text" placeholder="Description" value="${notice.description}" data-field="description">
        <div class="checkbox-group">
            <input type="checkbox" ${notice.important ? 'checked' : ''} data-field="important">
            <label>Important</label>
            <button type="button" class="btn-delete" onclick="this.parentElement.parentElement.remove()">Delete</button>
        </div>
    `;
    return row;
}

function collectNoticeData() {
    const rows = document.querySelectorAll('.notice-row');
    const notices = [];
    
    rows.forEach(row => {
        const inputs = row.querySelectorAll('input');
        const checkbox = row.querySelector('input[type="checkbox"]');
        notices.push({
            day: inputs[0].value,
            month: inputs[1].value,
            title: inputs[2].value,
            description: inputs[3].value,
            important: checkbox.checked
        });
    });
    
    return notices;
}

function updateNotices(notices) {
    const noticeBoard = document.getElementById('noticeBoard');
    noticeBoard.innerHTML = '';
    
    notices.forEach(notice => {
        const item = document.createElement('div');
        item.className = 'notice-item' + (notice.important ? ' important' : '');
        item.innerHTML = `
            <div class="notice-date">
                <span class="notice-day">${notice.day}</span>
                <span class="notice-month">${notice.month}</span>
            </div>
            <div class="notice-content">
                <h4>${notice.title}</h4>
                <p>${notice.description}</p>
                ${notice.important ? '<span class="notice-tag">Important</span>' : ''}
            </div>
        `;
        noticeBoard.appendChild(item);
    });
}
