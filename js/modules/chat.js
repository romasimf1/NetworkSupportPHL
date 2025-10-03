// Chat Module - Чат и система квизов

import { showNotification, formatMessageTime, formatChatTime } from './utils.js';

// Chat state
let chatMessages = [];
let unreadMessages = 0;

// Quiz system
let currentQuiz = null;
let quizStep = 0;
let quizAnswers = {};

const quizOrder = ['welcome', 'contact_info', 'service_type', 'urgency', 'budget', 'location', 'contact_method', 'complete'];

const quizData = {
    welcome: {
        message: "👋 Welcome to Network Support Philadelphia! To provide you with the best assistance, I'll need some basic information first. Let's get started!",
        options: ["Continue", "Skip for now"]
    },
    contact_info: {
        message: "Please provide your contact information so we can assist you better:",
        type: "contact_form",
        fields: [
            { name: "first_name", label: "First Name", type: "text", required: true },
            { name: "last_name", label: "Last Name", type: "text", required: true },
            { name: "email", label: "Email Address", type: "email", required: true },
            { name: "phone", label: "Phone Number", type: "tel", required: true }
        ]
    },
    service_type: {
        message: "What type of service do you need?",
        options: ["Router & Network Setup", "WiFi Installation", "Computer Repair", "Custom PC Building", "Website Development", "Domain & Hosting", "Security Cameras", "IT Consulting", "Other"]
    },
    urgency: {
        message: "How urgent is this service?",
        options: ["Emergency (Same day)", "Urgent (Within 3 days)", "Normal (1-2 weeks)", "Not urgent (Flexible timing)"]
    },
    budget: {
        message: "What's your approximate budget?",
        options: ["Under $150", "$150-$300", "$300-$500", "$500-$1000", "Over $1000", "Not sure yet"]
    },
    location: {
        message: "Where are you located?",
        options: ["Philadelphia", "Nearby suburbs", "Remote service only", "Other location"]
    },
    contact_method: {
        message: "What's the best way to contact you?",
        options: ["Phone call", "Text message", "Email", "Chat (continue here)"]
    },
    complete: {
        message: "Thanks for the information! Our team will review your needs and get back to you within 2 hours. Would you like to schedule a consultation?",
        options: ["Yes, schedule now", "Call me back", "I'll wait for email"]
    }
};

// Initialize chat
export function initChat() {
    loadChatMessages();
}

// Toggle chat widget
export function toggleChat() {
    const chatWidget = document.getElementById('chatWidget');
    const chatToggle = document.getElementById('chatToggle');

    if (!chatWidget || !chatToggle) {
        console.error('Chat elements not found!');
        return;
    }

    // Check if chat is hidden
    const isHidden = chatWidget.style.display === 'none' ||
                    chatWidget.style.display === '' ||
                    getComputedStyle(chatWidget).display === 'none';

    if (isHidden) {
        chatWidget.style.display = 'flex';
        chatToggle.style.display = 'none';
        unreadMessages = 0;
        updateChatNotification();
        scrollToBottom();
    } else {
        chatWidget.style.display = 'none';
        chatToggle.style.display = 'flex';
    }
}

// Handle chat input
export function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

export function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input?.value?.trim();

    if (message) {
        addMessageToChat('user', message);
        input.value = '';

        // Handle quiz responses
        if (currentQuiz) {
            handleQuizResponse(message);
        } else {
            // Check if user wants to start quiz
            if (message.toLowerCase().includes('quiz') || message.toLowerCase().includes('help') || message.toLowerCase().includes('start')) {
                startQuiz();
            } else {
                // Simulate admin response (in production, this would be real-time)
                setTimeout(() => {
                    const responses = [
                        "Thank you for your message! Our team will get back to you shortly.",
                        "I understand your concern. Let me check our availability.",
                        "That's a great question! Let me provide you with more information.",
                        "I'd be happy to help you with that. Can you provide more details?",
                        "Thanks for reaching out! Our expert will contact you soon."
                    ];
                    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                    addMessageToChat('admin', randomResponse);
                }, 1000 + Math.random() * 2000);
            }
        }
    }
}

// Add message to chat
function addMessageToChat(sender, message, options = null) {
    const messageData = {
        id: Date.now(),
        sender: sender,
        message: message,
        timestamp: new Date().toISOString(),
        read: false,
        options: options
    };

    chatMessages.push(messageData);
    saveChatMessages();

    // Update UI
    displayChatMessage(messageData);

    if (sender === 'user') {
        // Show notification for new messages
        const chatWidget = document.getElementById('chatWidget');
        if (chatWidget.style.display === 'none' || chatWidget.style.display === '') {
            unreadMessages++;
            updateChatNotification();
        }
    }
}

function displayChatMessage(messageData) {
    const chatMessagesDiv = document.getElementById('chatMessages');
    if (!chatMessagesDiv) return;

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${messageData.sender}`;

    let optionsHtml = '';
    if (messageData.options && messageData.options.length > 0) {
        optionsHtml = '<div class="quiz-options">';
        messageData.options.forEach((option, index) => {
            optionsHtml += `<button class="quiz-option" onclick="selectQuizOption('${option}', ${index})">${option}</button>`;
        });
        optionsHtml += '</div>';
    }

    messageDiv.innerHTML = `
        <div class="message-content">
            <p>${messageData.message}</p>
            ${optionsHtml}
            <span class="message-time">${formatMessageTime(messageData.timestamp)}</span>
        </div>
    `;
    chatMessagesDiv.appendChild(messageDiv);
    scrollToBottom();
}

function scrollToBottom() {
    const chatMessagesDiv = document.getElementById('chatMessages');
    if (chatMessagesDiv) {
        chatMessagesDiv.scrollTop = chatMessagesDiv.scrollHeight;
    }
}

function updateChatNotification() {
    const notification = document.getElementById('chatNotification');
    if (notification) {
        if (unreadMessages > 0) {
            notification.textContent = unreadMessages > 9 ? '9+' : unreadMessages;
            notification.style.display = 'flex';
        } else {
            notification.style.display = 'none';
        }
    }
}

function saveChatMessages() {
    localStorage.setItem('chatMessages', JSON.stringify(chatMessages));
}

function loadChatMessages() {
    const saved = localStorage.getItem('chatMessages');
    if (saved) {
        chatMessages = JSON.parse(saved);
        chatMessages.forEach(message => {
            displayChatMessage(message);
        });
    } else {
        // Add welcome message if no messages exist
        setTimeout(() => {
            addMessageToChat('admin', "👋 Hi! Welcome to Network Support Philadelphia! Would you like me to help you find the right IT service?", ["Start Quiz", "Ask a Question"]);
        }, 1000);
    }
}

// Quiz functions
export function startQuiz() {
    // Always try to open chat first
    toggleChat();

    // Start quiz after a short delay
    setTimeout(() => {
        startQuizProcess();
    }, 600);
}

function startQuizProcess() {
    currentQuiz = 'welcome';
    quizStep = 0;
    quizAnswers = {};

    setTimeout(() => {
        showQuizStep('welcome');
    }, 500);
}

function showQuizStep(step) {
    const quiz = quizData[step];
    if (quiz) {
        if (quiz.type === "contact_form") {
            showContactForm(quiz);
        } else {
            addMessageToChat('admin', quiz.message, quiz.options);
        }
    }
}

function showContactForm(quiz) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message admin`;
    messageDiv.innerHTML = `
        <div class="message-content">
            <p>${quiz.message}</p>
            <div class="contact-form-fields">
                ${quiz.fields.map(field => `
                    <div class="form-field">
                        <label for="quiz_${field.name}">${field.label} ${field.required ? '*' : ''}</label>
                        <input type="${field.type}" id="quiz_${field.name}" name="${field.name}"
                               placeholder="Enter your ${field.label.toLowerCase()}"
                               ${field.required ? 'required' : ''}>
                    </div>
                `).join('')}
                <div class="quiz-actions">
                    <button class="quiz-submit-btn" onclick="submitContactForm()">Continue</button>
                    <button class="quiz-skip-btn" onclick="skipContactForm()">Skip for now</button>
                </div>
            </div>
            <span class="message-time">${formatMessageTime(new Date())}</span>
        </div>
    `;

    const chatMessagesDiv = document.getElementById('chatMessages');
    if (chatMessagesDiv) {
        chatMessagesDiv.appendChild(messageDiv);
        scrollToBottom();
    }
}

export function selectQuizOption(option, index) {
    // Remove options from last message
    const messages = document.querySelectorAll('.message.admin');
    const lastAdminMessage = messages[messages.length - 1];
    if (lastAdminMessage) {
        const options = lastAdminMessage.querySelector('.quiz-options');
        if (options) {
            options.remove();
        }
    }

    // Add user selection
    addMessageToChat('user', option);

    // Handle special cases
    if (option === 'Ask a Question') {
        currentQuiz = null;
        setTimeout(() => {
            addMessageToChat('admin', "Sure! What can I help you with today? Feel free to ask me anything about our IT services.");
        }, 500);
        return;
    }

    if (option === 'Skip Quiz') {
        currentQuiz = null;
        setTimeout(() => {
            addMessageToChat('admin', "No problem! Feel free to ask me any questions or use our contact form.");
        }, 500);
        return;
    }

    // Save answer for quiz
    if (currentQuiz) {
        quizAnswers[currentQuiz] = option;
        // Move to next step
        nextQuizStep();
    }
}

function handleQuizResponse(response) {
    // Handle text responses for quiz
    quizAnswers[currentQuiz] = response;
    nextQuizStep();
}

function nextQuizStep() {
    if (currentQuiz === 'welcome') {
        if (quizAnswers.welcome === 'Skip for now') {
            currentQuiz = null;
            setTimeout(() => {
                addMessageToChat('admin', "No problem! Feel free to ask me any questions or use our contact form.");
            }, 500);
            return;
        }
    }

    quizStep++;
    const nextStep = quizOrder[quizStep];

    if (nextStep && nextStep !== 'complete') {
        currentQuiz = nextStep;
        setTimeout(() => {
            showQuizStep(nextStep);
        }, 800);
    } else {
        completeQuiz();
    }
}

function completeQuiz() {
    currentQuiz = null;

    // Prepare contact info
    const contactInfo = quizAnswers.contact_info;
    const leadName = contactInfo && !contactInfo.skipped ? contactInfo.full_name : 'Chat Lead';
    const leadEmail = contactInfo && !contactInfo.skipped ? contactInfo.email : 'From Chat Quiz';
    const leadPhone = contactInfo && !contactInfo.skipped ? contactInfo.phone : 'Chat User';

    // Prepare email template parameters
    const templateParams = {
        from_name: leadName,
        from_email: leadEmail,
        phone: leadPhone,
        service_type: quizAnswers.service_type || 'Not specified',
        message: `CHAT QUIZ RESULTS:\n\n📋 Contact Information:\n${contactInfo && !contactInfo.skipped ?
            `• Name: ${contactInfo.full_name}\n• Email: ${contactInfo.email}\n• Phone: ${contactInfo.phone}\n\n` :
            '• Contact info: Not provided\n\n'}🎯 Service Requirements:\n• Service Type: ${quizAnswers.service_type || 'Not specified'}\n• Urgency: ${quizAnswers.urgency || 'Not specified'}\n• Budget: ${quizAnswers.budget || 'Not specified'}\n• Location: ${quizAnswers.location || 'Not specified'}\n• Preferred Contact: ${quizAnswers.contact_method || 'Not specified'}`,
        to_email: 'romalitusa@gmail.com',
        timestamp: new Date().toISOString()
    };

    // Send email using EmailJS (Contact Form template)
    if (typeof emailjs !== 'undefined') {
        emailjs.send('service_c1g5umm', 'template_8bsohb8', templateParams)
            .then((response) => {
                console.log('Quiz email sent successfully:', response);

                // Save to localStorage
                const quizResult = {
                    name: leadName,
                    email: leadEmail,
                    phone: leadPhone,
                    service: quizAnswers.service_type || 'Not specified',
                    message: templateParams.message,
                    timestamp: new Date().toISOString(),
                    type: 'quiz',
                    contact_info: contactInfo,
                    quiz_answers: quizAnswers,
                    email_sent: true
                };

                const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
                messages.push(quizResult);
                localStorage.setItem('contactMessages', JSON.stringify(messages));

                const contactMessage = contactInfo && !contactInfo.skipped ?
                    `Perfect! I've sent your information to our team. Someone will contact you at ${contactInfo.email} or ${contactInfo.phone} soon. Is there anything else I can help you with?` :
                    "Thanks for sharing your requirements! Our team will review this and get back to you soon. Is there anything else I can help you with?";

                setTimeout(() => {
                    addMessageToChat('admin', contactMessage);
                }, 1000);
            })
            .catch((error) => {
                console.error('Quiz email send failed:', error);

                // Still save to localStorage even if email failed
                const quizResult = {
                    name: leadName,
                    email: leadEmail,
                    phone: leadPhone,
                    service: quizAnswers.service_type || 'Not specified',
                    message: templateParams.message,
                    timestamp: new Date().toISOString(),
                    type: 'quiz',
                    contact_info: contactInfo,
                    quiz_answers: quizAnswers,
                    email_sent: false,
                    error: error.text
                };

                const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
                messages.push(quizResult);
                localStorage.setItem('contactMessages', JSON.stringify(messages));

                setTimeout(() => {
                    addMessageToChat('admin', "Thanks for sharing your requirements! Our team will review this and get back to you soon. Is there anything else I can help you with?");
                }, 1000);
            });
    } else {
        // Fallback if EmailJS not loaded
        console.warn('EmailJS not available, saving quiz data locally only');

        const quizResult = {
            name: leadName,
            email: leadEmail,
            phone: leadPhone,
            service: quizAnswers.service_type || 'Not specified',
            message: templateParams.message,
            timestamp: new Date().toISOString(),
            type: 'quiz',
            contact_info: contactInfo,
            quiz_answers: quizAnswers,
            email_sent: false,
            error: 'EmailJS not loaded'
        };

        const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
        messages.push(quizResult);
        localStorage.setItem('contactMessages', JSON.stringify(messages));

        setTimeout(() => {
            addMessageToChat('admin', "Thanks for sharing your requirements! Our team will review this and get back to you soon. Is there anything else I can help you with?");
        }, 1000);
    }
}

// Contact form functions for quiz
export function submitContactForm() {
    const firstName = document.getElementById('quiz_first_name')?.value?.trim();
    const lastName = document.getElementById('quiz_last_name')?.value?.trim();
    const email = document.getElementById('quiz_email')?.value?.trim();
    const phone = document.getElementById('quiz_phone')?.value?.trim();

    // Validation
    if (!firstName || !lastName || !email || !phone) {
        addMessageToChat('admin', 'Please fill in all required fields.');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        addMessageToChat('admin', 'Please enter a valid email address.');
        return;
    }

    // Phone validation
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (!phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''))) {
        addMessageToChat('admin', 'Please enter a valid phone number.');
        return;
    }

    // Save contact info
    quizAnswers.contact_info = {
        first_name: firstName,
        last_name: lastName,
        email: email,
        phone: phone,
        full_name: `${firstName} ${lastName}`
    };

    // Remove form and continue
    const messages = document.querySelectorAll('.message.admin');
    const lastAdminMessage = messages[messages.length - 1];
    if (lastAdminMessage) {
        lastAdminMessage.remove();
    }

    addMessageToChat('user', `Contact info saved: ${firstName} ${lastName}, ${email}, ${phone}`);
    nextQuizStep();
}

export function skipContactForm() {
    quizAnswers.contact_info = {
        skipped: true
    };

    // Remove form and continue
    const messages = document.querySelectorAll('.message.admin');
    const lastAdminMessage = messages[messages.length - 1];
    if (lastAdminMessage) {
        lastAdminMessage.remove();
    }

    addMessageToChat('user', 'Skipped contact information for now');
    nextQuizStep();
}

// Admin chat functions
export function getUnreadChatMessages() {
    return chatMessages.filter(msg => msg.sender === 'user' && !msg.read);
}

export function markChatMessageAsRead(messageId) {
    const message = chatMessages.find(msg => msg.id === messageId);
    if (message) {
        message.read = true;
        saveChatMessages();
    }
}

export function sendAdminMessage(message) {
    addMessageToChat('admin', message);
}

// Make functions available globally for onclick handlers
window.toggleChat = toggleChat;
window.handleChatKeyPress = handleChatKeyPress;
window.sendChatMessage = sendChatMessage;
window.startQuiz = startQuiz;
window.selectQuizOption = selectQuizOption;
window.submitContactForm = submitContactForm;
window.skipContactForm = skipContactForm;
