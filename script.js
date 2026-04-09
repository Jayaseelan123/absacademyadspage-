// Close button functionality
document.addEventListener('DOMContentLoaded', function() {
    var closeBtn = document.getElementById('closeBtn');
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            closeBtn.style.display = 'none';
        });
    }
});
document.addEventListener('DOMContentLoaded', () => {
    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        trigger.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');
            
            // Close all other items
            faqItems.forEach(i => i.classList.remove('active'));
            
            // Toggle current item
            if (!isOpen) {
                item.classList.add('active');
            }
        });
    });


    // Intersection Observer for Entrance Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply animation classes to sections
    const animateElements = document.querySelectorAll('.problem-card, .module-card, .process-step, .pricing-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    // Adding dynamic class for animation
    const style = document.createElement('style');
    style.innerHTML = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Smooth Scroll for Nav CTA
    document.querySelector('.btn-primary-sm').addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = e.target.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
    });

    // Form Submission Handler
    const landingForm = document.getElementById('landing-form');
    const successModal = document.getElementById('successModal');
    const closeModalBtn = document.getElementById('closeModal');
    const closeBtn = document.querySelector('.close');

    // Your Google Apps Script deployment URL
    const GAS_URL = 'https://script.google.com/macros/s/AKfycbzb1l0ljE5VC_0UnY7aN4hSF4ssYN6vEPhZBzgWRcrTceyS31haxhgmtxRjE2makO3Q/exec';

    console.log('Form elements initialized:', { landingForm, successModal, closeModalBtn, closeBtn });

    if (landingForm) {
        landingForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            console.log('Form submitted');

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();

            console.log('Form data:', { name, email, phone });

            if (!name || !email || !phone) {
                alert('Please fill in all fields');
                return;
            }

            try {
                // Build URL with query parameters
                const params = new URLSearchParams();
                params.append('name', name);
                params.append('email', email);
                params.append('phone', phone);
                
                const fullURL = GAS_URL + '?' + params.toString();
                console.log('Sending request to:', fullURL);
                
                const response = await fetch(fullURL, {
                    method: 'GET',
                    mode: 'no-cors'
                });

                console.log('Response received:', response);
                
                // Show success modal
                if (successModal) {
                    console.log('Showing modal');
                    successModal.classList.add('show');
                } else {
                    console.error('Success modal not found');
                }
                
                // Reset form
                landingForm.reset();
                
                // Wait 2 seconds and check sheet
                setTimeout(() => {
                    console.log('Form submission completed');
                }, 2000);
                
            } catch (error) {
                console.error('Error:', error);
                // Show success modal anyway
                if (successModal) {
                    console.log('Showing modal on error');
                    successModal.classList.add('show');
                }
                landingForm.reset();
            }
        });
    } else {
        console.error('Landing form not found!');
    }

    // Modal close handlers
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            console.log('Close button clicked');
            if (successModal) {
                successModal.classList.remove('show');
            }
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            console.log('Close X clicked');
            if (successModal) {
                successModal.classList.remove('show');
            }
        });
    }

    // Close modal when clicking outside
    if (successModal) {
        window.addEventListener('click', (e) => {
            if (e.target === successModal) {
                console.log('Clicked outside modal');
                successModal.classList.remove('show');
            }
        });
    }
});
