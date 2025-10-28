// Custom Welding & Fabrication - JavaScript

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeFormHandler();
    smoothScrollLinks();
});

// Handle quote form submission
function initializeFormHandler() {
    const form = document.getElementById('quoteForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            handleFormSubmit();
        });
    }
}

// Form submission handler
function handleFormSubmit() {
    const form = document.getElementById('quoteForm');
    const formData = new FormData(form);

    // Get form values
    const name = formData.get('name');
    const phone = formData.get('phone');
    const email = formData.get('email');
    const projectType = formData.get('project-type');
    const message = formData.get('message');

    // Create mailto link with form data
    const subject = encodeURIComponent(`Quote Request - ${projectType}`);
    const body = encodeURIComponent(
        `New Quote Request\n\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Email: ${email || 'Not provided'}\n` +
        `Project Type: ${projectType}\n\n` +
        `Project Details:\n${message}\n\n` +
        `---\n` +
        `Submitted via website contact form`
    );

    // Open mail client
    window.location.href = `mailto:info@craftedironworks.com?subject=${subject}&body=${body}`;

    // Show confirmation
    showConfirmation();

    // Reset form
    form.reset();
}

// Show form submission confirmation
function showConfirmation() {
    const form = document.getElementById('quoteForm');
    const originalContent = form.innerHTML;

    form.innerHTML = `
        <div style="text-align: center; padding: 2rem;">
            <div style="font-size: 4rem; margin-bottom: 1rem;">✓</div>
            <h3 style="color: var(--success-green); margin-bottom: 1rem;">Request Submitted!</h3>
            <p style="color: var(--slate); margin-bottom: 1.5rem;">
                Thank you for your interest. We'll get back to you within one business day.
            </p>
            <button onclick="resetForm()" class="btn btn-primary">Submit Another Request</button>
        </div>
    `;

    // Store original content for reset
    form.dataset.originalContent = originalContent;
}

// Reset form to original state
function resetForm() {
    const form = document.getElementById('quoteForm');
    form.innerHTML = form.dataset.originalContent;
    initializeFormHandler();
}

// Smooth scroll for anchor links
function smoothScrollLinks() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Skip if it's just "#"
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Toggle FAQ items
function toggleFAQ(element) {
    const faqItem = element.parentElement;
    const isActive = faqItem.classList.contains('active');

    // Close all FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });

    // Open clicked item if it wasn't already open
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// Scroll to top button (optional enhancement)
function addScrollToTop() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            if (!document.getElementById('scrollTop')) {
                const btn = document.createElement('button');
                btn.id = 'scrollTop';
                btn.innerHTML = '↑';
                btn.style.cssText = `
                    position: fixed;
                    bottom: 2rem;
                    right: 2rem;
                    background: var(--safety-orange);
                    color: white;
                    border: none;
                    width: 50px;
                    height: 50px;
                    border-radius: 50%;
                    font-size: 1.5rem;
                    cursor: pointer;
                    box-shadow: 0 4px 6px rgba(0,0,0,0.2);
                    z-index: 1000;
                    transition: all 0.3s ease;
                `;
                btn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
                document.body.appendChild(btn);
            }
        } else {
            const btn = document.getElementById('scrollTop');
            if (btn) btn.remove();
        }
    });
}

// Call scroll to top if desired
addScrollToTop();
