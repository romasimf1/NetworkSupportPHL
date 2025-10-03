// Forms Module - Контактные формы и бронирование

import { showNotification } from './utils.js';
import { currentLanguage, translations } from './lang.js';
import { validateForm } from './validation.js';

// Initialize contact form
export function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        // EmailJS Configuration
        if (typeof emailjs !== 'undefined') {
            emailjs.init('8Wi4e_Y1DfCQGP61E'); // Public Key
        }

        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            if (!validateForm(this)) {
                return;
            }

            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const submitText = document.getElementById('submitText');
            const loadingSpinner = document.getElementById('loadingSpinner');

            if (submitBtn && submitText && loadingSpinner) {
                submitBtn.disabled = true;
                submitText.style.display = 'none';
                loadingSpinner.style.display = 'inline';

                // Prepare email template parameters
                const templateParams = {
                    from_name: this.from_name.value,
                    from_email: this.from_email.value,
                    phone: this.phone.value,
                    service_type: this.service_type.value,
                    message: this.message.value,
                    to_email: 'romalitusa@gmail.com', // Email получателя
                    timestamp: new Date().toISOString()
                };

                // Send email using EmailJS (Contact Form)
                emailjs.send('service_c1g5umm', 'template_8bsohb8', templateParams)
                    .then((response) => {
                        console.log('Email sent successfully:', response);

                        // Save to localStorage for admin panel
                        const messageData = {
                            name: this.from_name.value,
                            email: this.from_email.value,
                            phone: this.phone.value,
                            service: this.service_type.value,
                            message: this.message.value,
                            timestamp: new Date().toISOString(),
                            type: 'contact',
                            email_sent: true
                        };

                        const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
                        messages.push(messageData);
                        localStorage.setItem('contactMessages', JSON.stringify(messages));

                        showNotification('Message sent successfully!', 'success');
                        contactForm.reset();

                        // Reset button state
                        submitBtn.disabled = false;
                        submitText.style.display = 'inline';
                        loadingSpinner.style.display = 'none';
                    })
                    .catch((error) => {
                        console.error('Email send failed:', error);

                        // Still save to localStorage even if email failed
                        const messageData = {
                            name: this.from_name.value,
                            email: this.from_email.value,
                            phone: this.phone.value,
                            service: this.service_type.value,
                            message: this.message.value,
                            timestamp: new Date().toISOString(),
                            type: 'contact',
                            email_sent: false,
                            error: error.text
                        };

                        const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
                        messages.push(messageData);
                        localStorage.setItem('contactMessages', JSON.stringify(messages));

                        showNotification('Failed to send message. Please try again.', 'error');

                        // Reset button state
                        submitBtn.disabled = false;
                        submitText.style.display = 'inline';
                        loadingSpinner.style.display = 'none';
                    });
            }
        });
    }
}

// Initialize booking form
export function initBookingForm() {
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const selectedDateTime = document.getElementById('selectedDateTime').textContent;
            if (selectedDateTime === 'No date/time selected') {
                showNotification(translations[currentLanguage]['booking-warning'], 'warning');
                return;
            }

            if (!validateForm(this)) {
                return;
            }

            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const submitText = document.getElementById('bookingSubmitText');
            const loadingSpinner = document.getElementById('bookingLoadingSpinner');

            if (submitBtn && submitText && loadingSpinner) {
                submitBtn.disabled = true;
                submitText.style.display = 'none';
                loadingSpinner.style.display = 'inline';

                // Prepare email template parameters for booking
                const templateParams = {
                    booking_name: this.booking_name.value,
                    booking_email: this.booking_email.value,
                    booking_phone: this.booking_phone.value,
                    booking_service: this.booking_service.value,
                    booking_message: this.booking_message.value,
                    booking_datetime: selectedDateTime,
                    to_email: 'romalitusa@gmail.com', // Email получателя
                    timestamp: new Date().toISOString()
                };

                // Send booking email using EmailJS (Booking Form)
                emailjs.send('service_c1g5umm', 'template_owxbzva', templateParams)
                    .then((response) => {
                        console.log('Booking email sent successfully:', response);

                        // Save booking to localStorage for admin panel
                        const bookingData = {
                            name: this.booking_name.value,
                            email: this.booking_email.value,
                            phone: this.booking_phone.value,
                            service: this.booking_service.value,
                            message: this.booking_message.value,
                            datetime: selectedDateTime,
                            timestamp: new Date().toISOString(),
                            type: 'booking',
                            email_sent: true
                        };

                        const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
                        bookings.push(bookingData);
                        localStorage.setItem('bookings', JSON.stringify(bookings));

                        showNotification(translations[currentLanguage]['booking-success'], 'success');
                        bookingForm.reset();
                        document.getElementById('selectedDateTime').textContent = 'No date/time selected';

                        // Reset button state
                        submitBtn.disabled = false;
                        submitText.style.display = 'inline';
                        loadingSpinner.style.display = 'none';

                        // Clear calendar selections
                        document.querySelectorAll('.calendar-date.selected, .time-slot.selected').forEach(el => {
                            el.classList.remove('selected');
                        });
                    })
                    .catch((error) => {
                        console.error('Booking email send failed:', error);

                        // Still save to localStorage even if email failed
                        const bookingData = {
                            name: this.booking_name.value,
                            email: this.booking_email.value,
                            phone: this.booking_phone.value,
                            service: this.booking_service.value,
                            message: this.booking_message.value,
                            datetime: selectedDateTime,
                            timestamp: new Date().toISOString(),
                            type: 'booking',
                            email_sent: false,
                            error: error.text
                        };

                        const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
                        bookings.push(bookingData);
                        localStorage.setItem('bookings', JSON.stringify(bookings));

                        showNotification('Failed to book appointment. Please try again.', 'error');

                        // Reset button state
                        submitBtn.disabled = false;
                        submitText.style.display = 'inline';
                        loadingSpinner.style.display = 'none';
                    });
            }
        });
    }
}

// Initialize service selection auto-fill
export function initServiceSelection() {
    // Service selection auto-fill
    const serviceSelect = document.getElementById('service');
    if (serviceSelect) {
        serviceSelect.addEventListener('change', function() {
            const selectedService = this.value;
            const messageTextarea = document.getElementById('message');

            if (selectedService && messageTextarea && messageTextarea.value === '') {
                const serviceMessages = {
                    'router-setup': 'I need help setting up my router and network configuration.',
                    'wifi': 'I need WiFi installation and optimization services.',
                    'repair': 'My computer needs repair. Please describe the issues.',
                    'build': 'I want to build a custom PC. Here are my requirements.',
                    'website': 'I need a website developed for my business.',
                    'domain': 'I need help with domain registration and hosting setup.',
                    'security': 'I need security camera installation services.',
                    'consulting': 'I need IT consulting services.'
                };

                if (serviceMessages[selectedService]) {
                    messageTextarea.placeholder = serviceMessages[selectedService];
                }
            }
        });
    }
}
