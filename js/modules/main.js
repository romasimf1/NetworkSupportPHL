// Main Module - Главный модуль инициализации

import { initMobileMenu, initSmoothScrolling, initStickyNavigation } from './navigation.js';
import { initContactForm, initBookingForm, initServiceSelection } from './forms.js';
import { initChat, toggleChat, handleChatKeyPress, sendChatMessage, startQuiz, selectQuizOption, submitContactForm, skipContactForm } from './chat.js';
import { initCalendar } from './calendar.js';
import { initScrollAnimations, initServiceCardEffects, initTypingAnimation, initParallaxEffect, initNotificationStyles } from './animations.js';
import { initLanguageSystem } from './lang.js';
import { initFormValidationListeners } from './validation.js';
import { preloadImages } from './utils.js';

// Initialize all modules when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Initializing Network Support Philadelphia website...');

    // Initialize navigation
    initMobileMenu();
    initSmoothScrolling();
    initStickyNavigation();

    // Initialize forms
    initContactForm();
    initBookingForm();
    initServiceSelection();

    // Initialize chat system
    initChat();

    // Initialize calendar if present
    const calendar = initCalendar();

    // Initialize language system
    initLanguageSystem();

    // Initialize form validation
    initFormValidationListeners();

    // Initialize animations and effects
    initScrollAnimations();
    initServiceCardEffects();
    initTypingAnimation();
    initParallaxEffect();
    initNotificationStyles();

    // Preload images for better performance
    preloadImages();

    console.log('✅ All modules initialized successfully!');
});

// Export functions that need to be globally available
window.toggleChat = toggleChat;
window.handleChatKeyPress = handleChatKeyPress;
window.sendChatMessage = sendChatMessage;
window.startQuiz = startQuiz;
window.selectQuizOption = selectQuizOption;
window.submitContactForm = submitContactForm;
window.skipContactForm = skipContactForm;
