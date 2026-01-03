// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Smooth scroll for navigation links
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

// Form Validation and Submission
const applicationForm = document.getElementById('applicationForm');
const successMessage = document.getElementById('successMessage');

// Validation functions
function validateName(name) {
    if (!name.trim()) {
        return 'Ad Soyad gereklidir';
    }
    if (name.trim().length < 3) {
        return 'Ad Soyad en az 3 karakter olmalıdır';
    }
    return '';
}

function validateEmail(email) {
    if (!email.trim()) {
        return 'E-posta gereklidir';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return 'Geçerli bir e-posta adresi giriniz';
    }
    return '';
}

function validatePhone(phone) {
    if (!phone.trim()) {
        return 'Telefon gereklidir';
    }
    const phoneRegex = /^[0-9\s\-\+\(\)]+$/;
    if (!phoneRegex.test(phone)) {
        return 'Geçerli bir telefon numarası giriniz';
    }
    if (phone.replace(/\D/g, '').length < 10) {
        return 'Telefon numarası en az 10 haneli olmalıdır';
    }
    return '';
}

function validateCourseType(courseType) {
    if (!courseType) {
        return 'Ders tipi seçiniz';
    }
    return '';
}

// Display error message
function showError(input, message) {
    const formGroup = input.closest('.form-group');
    const errorSpan = formGroup.querySelector('.error-message');
    errorSpan.textContent = message;
    input.style.borderColor = '#ef4444';
}

// Clear error message
function clearError(input) {
    const formGroup = input.closest('.form-group');
    const errorSpan = formGroup.querySelector('.error-message');
    errorSpan.textContent = '';
    input.style.borderColor = '';
}

// Real-time validation
const formInputs = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    courseType: document.getElementById('courseType')
};

// Name validation
if (formInputs.name) {
    formInputs.name.addEventListener('blur', () => {
        const error = validateName(formInputs.name.value);
        if (error) {
            showError(formInputs.name, error);
        } else {
            clearError(formInputs.name);
        }
    });

    formInputs.name.addEventListener('input', () => {
        if (formInputs.name.value.trim()) {
            clearError(formInputs.name);
        }
    });
}

// Email validation
if (formInputs.email) {
    formInputs.email.addEventListener('blur', () => {
        const error = validateEmail(formInputs.email.value);
        if (error) {
            showError(formInputs.email, error);
        } else {
            clearError(formInputs.email);
        }
    });

    formInputs.email.addEventListener('input', () => {
        if (formInputs.email.value.trim()) {
            clearError(formInputs.email);
        }
    });
}

// Phone validation
if (formInputs.phone) {
    formInputs.phone.addEventListener('blur', () => {
        const error = validatePhone(formInputs.phone.value);
        if (error) {
            showError(formInputs.phone, error);
        } else {
            clearError(formInputs.phone);
        }
    });

    formInputs.phone.addEventListener('input', () => {
        if (formInputs.phone.value.trim()) {
            clearError(formInputs.phone);
        }
    });
}

// Course type validation
if (formInputs.courseType) {
    formInputs.courseType.addEventListener('change', () => {
        if (formInputs.courseType.value) {
            clearError(formInputs.courseType);
        }
    });
}

// Form submission
if (applicationForm) {
    applicationForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const name = formInputs.name.value.trim();
        const email = formInputs.email.value.trim();
        const phone = formInputs.phone.value.trim();
        const courseType = formInputs.courseType.value;
        const experience = document.getElementById('experience').value;
        const message = document.getElementById('message').value.trim();

        // Validate all fields
        let isValid = true;

        const nameError = validateName(name);
        if (nameError) {
            showError(formInputs.name, nameError);
            isValid = false;
        } else {
            clearError(formInputs.name);
        }

        const emailError = validateEmail(email);
        if (emailError) {
            showError(formInputs.email, emailError);
            isValid = false;
        } else {
            clearError(formInputs.email);
        }

        const phoneError = validatePhone(phone);
        if (phoneError) {
            showError(formInputs.phone, phoneError);
            isValid = false;
        } else {
            clearError(formInputs.phone);
        }

        const courseTypeError = validateCourseType(courseType);
        if (courseTypeError) {
            showError(formInputs.courseType, courseTypeError);
            isValid = false;
        } else {
            clearError(formInputs.courseType);
        }

        if (!isValid) {
            // Scroll to first error
            const firstError = document.querySelector('.error-message:not(:empty)');
            if (firstError) {
                firstError.closest('.form-group').scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            }
            return;
        }

        // Prepare form data
        const formData = {
            name,
            email,
            phone,
            courseType: courseType === 'ozel' ? 'Özel Ders' : 'Grup Ders',
            experience,
            message
        };

        // Simulate form submission (in a real application, this would be sent to a server)
        console.log('Form Data:', formData);

        // Show success message
        applicationForm.style.display = 'none';
        successMessage.style.display = 'block';
        successMessage.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });

        // Reset form after 5 seconds (optional)
        setTimeout(() => {
            applicationForm.reset();
            applicationForm.style.display = 'block';
            successMessage.style.display = 'none';
        }, 5000);
    });
}

// Add animation on scroll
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

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.feature-card, .course-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Navbar background on scroll
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }
    
    lastScroll = currentScroll;
});

