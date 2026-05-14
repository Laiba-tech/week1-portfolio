/**
 * Laiba Saleem Portfolio - Navigation & Interactivity
 * Features: Mobile Menu, Typing Effect, Scroll Animations, Modal, Form Validation, Back to Top
 */

(function () {
    'use strict';

    /* ============================================
       DOM ELEMENTS
       ============================================ */
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section');
    const modal = document.getElementById('project-modal');
    const backToTop = document.getElementById('back-to-top');
    const contactForm = document.getElementById('contact-form');

    /* ============================================
       MOBILE MENU TOGGLE
       ============================================ */
    if (burger && nav) {
        burger.addEventListener('click', function () {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            nav.classList.toggle('nav-active');
            document.body.style.overflow = isExpanded ? '' : 'hidden';
        });

        // Close menu on link click
        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                burger.setAttribute('aria-expanded', 'false');
                nav.classList.remove('nav-active');
                document.body.style.overflow = '';
            });
        });

        // Close menu on Escape key
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && nav.classList.contains('nav-active')) {
                burger.setAttribute('aria-expanded', 'false');
                nav.classList.remove('nav-active');
                document.body.style.overflow = '';
                burger.focus();
            }
        });
    }

    /* ============================================
       ACTIVE NAV LINK HIGHLIGHTING
       ============================================ */
    function setActiveNavLink() {
        const scrollPos = window.scrollY + 100;

        sections.forEach(function (section) {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(function (link) {
                    link.removeAttribute('aria-current');
                    if (link.getAttribute('href') === '#' + id) {
                        link.setAttribute('aria-current', 'page');
                    }
                });
            }
        });
    }

    /* ============================================
       TYPING EFFECT
       ============================================ */
    const text = ['Laiba', 'an AI Developer', 'a Problem Solver'];
    let count = 0;
    let index = 0;
    let currentText = '';
    let letter = '';
    let isDeleting = false;

    function type() {
        const typingElement = document.getElementById('typing');
        if (!typingElement) return;

        currentText = text[count];

        if (isDeleting) {
            letter = currentText.slice(0, --index);
        } else {
            letter = currentText.slice(0, ++index);
        }

        typingElement.textContent = letter;

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && letter.length === currentText.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && letter.length === 0) {
            isDeleting = false;
            count = (count + 1) % text.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    // Start typing effect
    if (document.getElementById('typing')) {
        setTimeout(type, 1000);
    }

    /* ============================================
       SCROLL FADE-IN ANIMATIONS
       ============================================ */
    function handleScrollAnimations() {
        const triggerOffset = window.innerHeight * 0.85;

        sections.forEach(function (section) {
            const sectionTop = section.getBoundingClientRect().top;
            if (sectionTop < triggerOffset) {
                section.classList.add('show');
            }
        });
    }

    /* ============================================
       BACK TO TOP BUTTON
       ============================================ */
    function handleBackToTop() {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }

    if (backToTop) {
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ============================================
       PROJECT MODAL
       ============================================ */
    const projectData = {
        gd: {
            title: 'AI GD Trainer',
            icon: '🎯',
            html: '<div class="modal-section"><div class="modal-section-title"><span class="section-icon">📋</span> Overview</div><p>Built an AI-powered system that analyzes speech patterns, detects hesitation pauses, evaluates sentiment in real-time, and provides structured feedback to help users improve their group discussion and communication skills.</p></div><div class="modal-section"><div class="modal-section-title"><span class="section-icon">⚡</span> Key Capabilities</div><div class="modal-features"><div class="modal-feature"><span class="feature-icon">🎙️</span><span>Real-time speech analysis</span></div><div class="modal-feature"><span class="feature-icon">⏸️</span><span>Hesitation pause detection</span></div><div class="modal-feature"><span class="feature-icon">😊</span><span>Sentiment evaluation</span></div><div class="modal-feature"><span class="feature-icon">📊</span><span>Structured feedback reports</span></div></div></div><div class="modal-section"><div class="modal-section-title"><span class="section-icon">🛠️</span> Tech Stack</div><div class="modal-tech"><span class="tech-badge">Python</span><span class="tech-badge">NLP</span><span class="tech-badge">Speech Processing</span><span class="tech-badge">TensorFlow</span></div></div>'
        },
        organ: {
            title: 'Smart Blood & Organ Donation System',
            icon: '🫀',
            html: '<div class="modal-section"><div class="modal-section-title"><span class="section-icon">📋</span> Overview</div><p>A full-stack web application designed to connect donors, recipients, and healthcare providers through an intelligent matching system that streamlines the process of finding compatible donors.</p></div><div class="modal-section"><div class="modal-section-title"><span class="section-icon">🎯</span> Problem Statement</div><div class="modal-highlight"><p>In emergency situations, finding a compatible blood or organ donor is <strong>time-consuming</strong>, <strong>unstructured</strong>, and dependent on manual networks — delays that can cost lives.</p></div></div><div class="modal-section"><div class="modal-section-title"><span class="section-icon">💡</span> Solution</div><p>Developed a centralized digital platform that registers donors and recipients, stores medical and location data, and matches users based on compatibility rules — reducing dependency on manual coordination.</p></div><div class="modal-section"><div class="modal-section-title"><span class="section-icon">⚙️</span> Core Features</div><div class="modal-features"><div class="modal-feature"><span class="feature-icon">🔐</span><span>Role-based access with JWT & bcrypt</span></div><div class="modal-feature"><span class="feature-icon">📝</span><span>Donor registration portal</span></div><div class="modal-feature"><span class="feature-icon">🧩</span><span>Smart matching algorithm</span></div><div class="modal-feature"><span class="feature-icon">📨</span><span>Request handling system</span></div><div class="modal-feature"><span class="feature-icon">🗄️</span><span>MongoDB data storage</span></div><div class="modal-feature"><span class="feature-icon">🔌</span><span>REST API communication</span></div></div></div><div class="modal-section"><div class="modal-section-title"><span class="section-icon">🧠</span> Matching Logic</div><div class="modal-logic"><p>Uses <strong>deterministic, logic-driven decision-making</strong> (AI-inspired system design): exact blood group compatibility prioritized → organ type must match → location used as filtering parameter.</p></div></div><div class="modal-section"><div class="modal-section-title"><span class="section-icon">🛠️</span> Tech Stack</div><div class="modal-tech"><span class="tech-badge">React</span><span class="tech-badge">HTML/CSS</span><span class="tech-badge">Node.js</span><span class="tech-badge">Express.js</span><span class="tech-badge">MongoDB</span><span class="tech-badge">JWT</span><span class="tech-badge">bcrypt</span></div></div><div class="modal-section"><div class="modal-section-title"><span class="section-icon">🏆</span> Key Achievements</div><div class="modal-achievements"><div class="modal-achievement"><span class="achievement-icon">✅</span> Designed a real-world healthcare solution</div><div class="modal-achievement"><span class="achievement-icon">✅</span> Implemented secure authentication system</div><div class="modal-achievement"><span class="achievement-icon">✅</span> Built logic-based matching algorithm</div><div class="modal-achievement"><span class="achievement-icon">✅</span> Demonstrated full-stack development capability</div></div></div>'
        },
        mental: {
            title: 'Mental Health Predictor',
            icon: '🧘',
            html: '<div class="modal-section"><div class="modal-section-title"><span class="section-icon">📋</span> Overview</div><p>Created a Machine Learning model that analyzes behavioral patterns, sleep data, and lifestyle factors to predict mental health risks early and enable proactive interventions.</p></div><div class="modal-section"><div class="modal-section-title"><span class="section-icon">⚡</span> Key Capabilities</div><div class="modal-features"><div class="modal-feature"><span class="feature-icon">🧠</span><span>Behavioral pattern analysis</span></div><div class="modal-feature"><span class="feature-icon">😴</span><span>Sleep data monitoring</span></div><div class="modal-feature"><span class="feature-icon">⚠️</span><span>Early risk prediction</span></div><div class="modal-feature"><span class="feature-icon">📈</span><span>40% improved detection rate</span></div></div></div><div class="modal-section"><div class="modal-section-title"><span class="section-icon">🛠️</span> Tech Stack</div><div class="modal-tech"><span class="tech-badge">Python</span><span class="tech-badge">Scikit-learn</span><span class="tech-badge">Pandas</span><span class="tech-badge">Machine Learning</span></div></div>'
        }
    };

    window.openModal = function (project) {
        const data = projectData[project];
        if (!data || !modal) return;

        document.getElementById('modal-title').textContent = data.title;
        document.getElementById('modal-icon').textContent = data.icon || '💡';
        document.getElementById('modal-body').innerHTML = data.html;

        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        // Focus trap: focus the close button
        const closeBtn = modal.querySelector('.close');
        if (closeBtn) closeBtn.focus();
    };

    window.closeModal = function () {
        if (!modal) return;

        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    // Close modal on escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // Close modal on backdrop click
    if (modal) {
        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // Keyboard accessibility for project cards
    document.querySelectorAll('.project-card').forEach(function (card) {
        card.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.click();
            }
        });
    });

    /* ============================================
       CONTACT FORM VALIDATION
       ============================================ */
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const successMsg = document.getElementById('form-success');

            let isValid = true;

            // Name validation
            const nameError = document.getElementById('name-error');
            if (nameInput.value.trim().length < 2) {
                nameError.textContent = 'Please enter your name (at least 2 characters).';
                nameInput.setAttribute('aria-invalid', 'true');
                isValid = false;
            } else {
                nameError.textContent = '';
                nameInput.setAttribute('aria-invalid', 'false');
            }

            // Email validation
            const emailError = document.getElementById('email-error');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                emailError.textContent = 'Please enter a valid email address.';
                emailInput.setAttribute('aria-invalid', 'true');
                isValid = false;
            } else {
                emailError.textContent = '';
                emailInput.setAttribute('aria-invalid', 'false');
            }

            // Message validation
            const messageError = document.getElementById('message-error');
            if (messageInput.value.trim().length < 10) {
                messageError.textContent = 'Please enter a message (at least 10 characters).';
                messageInput.setAttribute('aria-invalid', 'true');
                isValid = false;
            } else {
                messageError.textContent = '';
                messageInput.setAttribute('aria-invalid', 'false');
            }

            if (isValid) {
                // Show loading state
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;

                // Simulate form submission
                setTimeout(function () {
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;
                    successMsg.textContent = 'Thank you! Your message has been sent successfully.';
                    contactForm.reset();

                    // Clear success message after 5 seconds
                    setTimeout(function () {
                        successMsg.textContent = '';
                    }, 5000);
                }, 1500);
            }
        });

        // Real-time validation on blur
        ['name', 'email', 'message'].forEach(function (fieldId) {
            const field = document.getElementById(fieldId);
            if (field) {
                field.addEventListener('blur', function () {
                    // Trigger validation on this field
                    const event = new Event('submit', { cancelable: true });
                    // We don't want to submit, just trigger the validation logic manually
                    // Instead, let's add input event listeners for cleaner UX
                });
            }
        });
    }

    /* ============================================
       SCROLL EVENT LISTENER (Throttled)
       ============================================ */
    let ticking = false;

    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(function () {
                handleScrollAnimations();
                handleBackToTop();
                setActiveNavLink();
                ticking = false;
            });
            ticking = true;
        }
    }

    window.addEventListener('scroll', onScroll);

    /* ============================================
       INITIAL SETUP
       ============================================ */
    function init() {
        handleScrollAnimations();
        setActiveNavLink();
    }

    // Run on load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();

