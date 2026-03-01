// ============================================
// CHAT MODAL SYSTEM
// ============================================

// ============================================
// INITIALIZE CHAT MODAL
// ============================================

function initChatModal() {
    const chatBtn = document.querySelector('[title="Messages"]');
    const chatModal = document.getElementById('chat-modal');
    const chatClose = document.getElementById('chat-close');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');

    if (!chatBtn) {
        console.warn('[v0] Chat button not found');
        return;
    }

    // Open chat modal
    chatBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        openChatModal();
    });

    // Close chat modal
    if (chatClose) {
        chatClose.addEventListener('click', function(e) {
            e.stopPropagation();
            closeChatModal();
        });
    }

    // Close when clicking outside (on modal overlay)
    if (chatModal) {
        chatModal.addEventListener('click', function(e) {
            if (e.target === chatModal) {
                closeChatModal();
            }
        });
    }

    // Send message on form submit
    if (chatForm) {
        chatForm.addEventListener('submit', handleChatSubmit);
    }

    // Send message on Enter key
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleChatSubmit(e);
            }
        });
    }
}

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    initChatModal();
    console.log('[v0] Chat modal initialized');
});



// ============================================
// OPEN CHAT MODAL
// ============================================

function openChatModal() {
    const chatModal = document.getElementById('chat-modal');
    if (chatModal) {
        chatModal.classList.add('active');
        // Focus on input
        const chatInput = document.getElementById('chat-input');
        if (chatInput) {
            setTimeout(() => chatInput.focus(), 100);
        }
    }
}

// ============================================
// CLOSE CHAT MODAL
// ============================================

function closeChatModal() {
    const chatModal = document.getElementById('chat-modal');
    if (chatModal) {
        chatModal.classList.remove('active');
    }
}

// ============================================
// HANDLE CHAT SUBMIT
// ============================================

function handleChatSubmit(e) {
    e.preventDefault();

    const chatInput = document.getElementById('chat-input');
    const message = chatInput.value.trim();

    if (!message) return;

    // Add user message
    addChatMessage(message, 'user');

    // Clear input
    chatInput.value = '';

    // Simulate bot response
    setTimeout(() => {
        const botResponse = generateBotResponse(message);
        addChatMessage(botResponse, 'bot');
    }, 500);
}

// ============================================
// ADD CHAT MESSAGE
// ============================================

function addChatMessage(message, sender) {
    const chatMessages = document.getElementById('chat-messages');
    if (!chatMessages) return;
    
    const messageElement = document.createElement('div');
    messageElement.className = `chat-message ${sender === 'user' ? 'user' : 'bot'}`;
    
    const messageText = document.createElement('p');
    messageText.textContent = message;
    
    messageElement.appendChild(messageText);
    chatMessages.appendChild(messageElement);

    // Scroll to bottom
    setTimeout(() => {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 0);
}

// ============================================
// GENERATE BOT RESPONSE
// ============================================

function generateBotResponse(userMessage) {
    const message = userMessage.toLowerCase();

    // Simple keyword matching for demo
    if (message.includes('hello') || message.includes('hi')) {
        return 'Hello! How can I assist you with BigSize Fashion today?';
    } else if (message.includes('size') || message.includes('fit')) {
        return 'Our sizes are designed for bigger and taller individuals. You can check our size guide on the product pages for detailed measurements.';
    } else if (message.includes('shipping') || message.includes('delivery')) {
        return 'We offer standard shipping (free) and express shipping ($15). Standard delivery takes 5-7 business days, while express takes 2-3 business days.';
    } else if (message.includes('return') || message.includes('exchange')) {
        return 'We have a 30-day return policy for unused items. Please visit our Returns page for more details or contact our support team.';
    } else if (message.includes('price') || message.includes('discount')) {
        return 'We offer regular discounts and promotions. Subscribe to our newsletter to get exclusive deals!';
    } else if (message.includes('order') || message.includes('track')) {
        return 'You can track your order using the order number in your confirmation email. You\'ll receive tracking details once your package ships.';
    } else if (message.includes('thank') || message.includes('thanks')) {
        return 'You\'re welcome! Is there anything else I can help you with?';
    } else {
        return 'Thanks for your question! Our team will be happy to help. For more information, please visit our Help Center or contact our customer support.';
    }
}
