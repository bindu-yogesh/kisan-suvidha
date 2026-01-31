// Main application script
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all tooltips with proper positioning
    const initTooltips = () => {
        const tooltipElements = document.querySelectorAll('[data-tooltip]');
        tooltipElements.forEach(el => {
            const tooltipText = el.getAttribute('data-tooltip');
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip hidden absolute z-50 bg-gray-800 text-white text-xs rounded py-1 px-2 whitespace-nowrap';
            tooltip.textContent = tooltipText;
            
            // Position the tooltip
            const rect = el.getBoundingClientRect();
            tooltip.style.top = `${rect.top + window.scrollY - 30}px`;
            tooltip.style.left = `${rect.left + window.scrollX + (rect.width / 2)}px`;
            tooltip.style.transform = 'translateX(-50%)';
            
            document.body.appendChild(tooltip);
            
            el.addEventListener('mouseenter', () => {
                tooltip.classList.remove('hidden');
            });
            
            el.addEventListener('mouseleave', () => {
                tooltip.classList.add('hidden');
            });
        });
    };
    
    // Initialize tooltips on load
    initTooltips();
// Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    // Form validation with better UX
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        const requiredFields = form.querySelectorAll('[required]');
        
        // Add validation on blur
        requiredFields.forEach(field => {
            field.addEventListener('blur', () => {
                validateField(field);
            });
        });
        
        form.addEventListener('submit', function(e) {
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!validateField(field)) {
                    isValid = false;
                }
            });
            
            if (!isValid) {
                e.preventDefault();
                showToast('Please fill in all required fields correctly.', 'error');
            }
        });
    });
    
    function validateField(field) {
        const errorElement = field.nextElementSibling;
        
        if (!field.value.trim()) {
            field.classList.add('border-red-500');
            if (!errorElement || !errorElement.classList.contains('error-message')) {
                const errorMsg = document.createElement('p');
                errorMsg.className = 'error-message text-red-500 text-sm mt-1';
                errorMsg.textContent = 'This field is required';
                field.parentNode.insertBefore(errorMsg, field.nextSibling);
            }
            return false;
        } else {
            field.classList.remove('border-red-500');
            if (errorElement && errorElement.classList.contains('error-message')) {
                errorElement.remove();
            }
            return true;
        }
    }
    // Password strength indicator
    const passwordInputs = document.querySelectorAll('input[type="password"]');
    passwordInputs.forEach(input => {
        input.addEventListener('input', function() {
            const strengthIndicator = this.nextElementSibling;
            if (strengthIndicator && strengthIndicator.classList.contains('password-strength')) {
                const strength = calculatePasswordStrength(this.value);
                strengthIndicator.innerHTML = '';
                
                for (let i = 0; i < 4; i++) {
                    const bar = document.createElement('div');
                    bar.className = `h-1 rounded ${i < strength ? 
                        (strength < 2 ? 'bg-red-500' : 
                         strength < 3 ? 'bg-yellow-500' : 'bg-green-500') : 
                        'bg-gray-200'}`;
                    strengthIndicator.appendChild(bar);
                }
            }
        });
    });
    
    function calculatePasswordStrength(password) {
        let strength = 0;
        if (password.length >= 8) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        return strength;
    }
// FAQ accordion functionality (updated to work with shadow DOM)
function setupFAQAccordion() {
    // Handle FAQ toggles in main document
    document.querySelectorAll('.faq-toggle').forEach(button => {
        button.addEventListener('click', () => {
            const content = button.nextElementSibling;
            const icon = button.querySelector('i');
            
            // Close all other open FAQs in main document
            document.querySelectorAll('.faq-content').forEach(item => {
                if (item !== content && !item.classList.contains('hidden')) {
                    item.classList.add('hidden');
                    const otherIcon = item.previousElementSibling.querySelector('i');
                    if (otherIcon) {
                        otherIcon.style.transform = 'rotate(0deg)';
                    }
                }
            });

            // Toggle current FAQ
            content.classList.toggle('hidden');
            if (icon) {
                icon.style.transform = content.classList.contains('hidden') ? 'rotate(0deg)' : 'rotate(180deg)';
            }
        });
    });

    // Handle FAQ toggles in shadow DOMs (for web components)
    document.querySelectorAll('*').forEach(element => {
        if (element.shadowRoot) {
            element.shadowRoot.querySelectorAll('.faq-toggle').forEach(button => {
                button.addEventListener('click', () => {
                    const content = button.nextElementSibling;
                    const icon = button.querySelector('i');
                    
                    // Toggle current FAQ
                    content.classList.toggle('hidden');
                    if (icon) {
                        icon.style.transform = content.classList.contains('hidden') ? 'rotate(0deg)' : 'rotate(180deg)';
                    }
                });
            });
        }
    });
}

// Initialize FAQ accordion when DOM is loaded
document.addEventListener('DOMContentLoaded', setupFAQAccordion);
// Initialize all feather icons
feather.replace();

// Toast notification function
window.showToast = function(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `fixed bottom-4 right-4 px-6 py-3 rounded-lg shadow-lg text-white ${
            type === 'success' ? 'bg-green-600' : 
            type === 'error' ? 'bg-red-600' : 'bg-blue-600'
        }`;
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('opacity-0', 'transition-opacity', 'duration-300');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    };
});