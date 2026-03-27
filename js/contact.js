document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    
    // Configure Toastr options
    if (typeof toastr !== 'undefined') {
        toastr.options = {
            "closeButton": true,
            "progressBar": true,
            "positionClass": "toast-bottom-right",
            "timeOut": "5000",
        };
    }

    if(contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();

            // Form Fields
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            // Validation
            if (!name) {
                if(typeof toastr !== 'undefined') toastr.error("Please enter your name.", "Validation Error");
                return;
            }
            if (!email) {
                if(typeof toastr !== 'undefined') toastr.error("Please enter your email address.", "Validation Error");
                return;
            }
            // Basic email regex
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                if(typeof toastr !== 'undefined') toastr.error("Please enter a valid email format.", "Validation Error");
                return;
            }
            if (!message) {
                if(typeof toastr !== 'undefined') toastr.error("Please enter your message.", "Validation Error");
                return;
            }

            // Button loading state
            const submitBtn = document.getElementById('submit');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>Sending... <i class="fas fa-spinner fa-spin"></i></span>';
            submitBtn.disabled = true;

            // Send Email using EmailJS
            // Note: Replace 'default_service' and 'template_id' if you setup specific ones in EmailJS dashboard
            emailjs.sendForm(import.meta.env.VITE_EMAILJS_SERVICE_ID, import.meta.env.VITE_EMAILJS_TEMPLATE_ID, this, import.meta.env.VITE_EMAILJS_PUBLIC_KEY)
                .then(function() {
                    if(typeof toastr !== 'undefined') toastr.success("Your message has been sent successfully!", "Success");
                    contactForm.reset();
                }, function(error) {
                    if(typeof toastr !== 'undefined') toastr.error("Failed to send message. Please try again later.", "Error");
                    console.log('FAILED...', error);
                })
                .finally(function() {
                    submitBtn.innerHTML = originalBtnText;
                    submitBtn.disabled = false;
                });
        });
    }
});