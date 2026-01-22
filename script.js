document.addEventListener('DOMContentLoaded', () => {

    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const closeMenuBtn = document.querySelector('.close-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

    function toggleMenu() {
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMenu);
    }

    if (closeMenuBtn) {
        closeMenuBtn.addEventListener('click', toggleMenu);
    }

    // Close menu when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // Close modal on outside click
    // Note: portfolioModal and closeModal() are not defined in this snippet.
    // Assuming they are defined elsewhere or will be added.
    window.addEventListener('click', (e) => {
        if (typeof portfolioModal !== 'undefined' && e.target === portfolioModal) {
            if (typeof closeModal === 'function') {
                closeModal();
            }
        }
    });

    // Newsletter Form Handling (Simulation)
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input');
            const email = emailInput.value;
            const originalContent = newsletterForm.innerHTML;

            // Show loading state (optional)
            const btn = newsletterForm.querySelector('button');
            const originalBtnText = btn.innerText;
            btn.innerText = 'Enviando...';
            btn.style.opacity = '0.7';

            setTimeout(() => {
                // Replace form with success message
                newsletterForm.innerHTML = `
                    <div class="form-success">
                        <i data-lucide="check-circle"></i>
                        <p>Obrigado! Um email de apresentação foi enviado para <strong>${email}</strong>.</p>
                    </div>
                `;
                // Ensure lucide is loaded if using lucide icons
                if (typeof lucide !== 'undefined' && lucide.createIcons) {
                    lucide.createIcons(); // Re-render icons for the new check-circle
                }

                // Optional: In a real app, here you would call your backend API
                console.log(`Email captured: ${email}`);
            }, 1500);
        });
    }

    // Reveal on Scroll
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        root: null,
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: "0px"
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Rotating Content (Stat vs Testimonial)
    const dynamicPanel = document.getElementById('dynamic-panel');

    if (dynamicPanel) {
        const states = [
            {
                type: 'stat',
                html: `
                    <div class="stat">
                        <span class="stat-number">98%</span>
                        <span class="stat-label">Satisfação</span>
                    </div>`
            },
            {
                type: 'testimonial',
                html: `
                    <div class="testimonial-content">
                        <img src="IMAGENS/CLIENTES FOTOS/joezer.jpg" alt="Ricardo M." class="testimonial-img">
                        <span class="testimonial-text">"Serviço impecável! Minhas vendas dobraram em um mês."</span>
                        <span class="testimonial-author">Joezer, CEO Confraria Da Carne</span>
                    </div>`
            }
        ];

        let currentIndex = 0;

        setInterval(() => {
            // Fade out
            dynamicPanel.classList.add('fade-out');
            dynamicPanel.classList.remove('fade-in');

            setTimeout(() => {
                // Change content
                currentIndex = (currentIndex + 1) % states.length;
                dynamicPanel.innerHTML = states[currentIndex].html;

                // Fade in
                dynamicPanel.classList.remove('fade-out');
                dynamicPanel.classList.add('fade-in');
            }, 500); // Matches CSS transition duration
        }, 3000); // 3 seconds interval
    }

    // Header Blur Effect on Scroll
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(5, 5, 5, 0.9)';
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)';
        } else {
            header.style.background = 'rgba(5, 5, 5, 0.8)';
            header.style.boxShadow = 'none';
        }
    });

});
