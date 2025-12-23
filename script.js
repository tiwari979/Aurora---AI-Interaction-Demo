// Main Application Logic for Aurora AI Demo

// Application State
const state = {
    currentMode: 'instant', // 'instant' or 'thinking'
    isVoiceEnabled: false,
    isProcessing: false,
    conversationHistory: []
};

// DOM Elements
let instantModeBtn, thinkingModeBtn, modeIcon, modeIconSymbol, modeTitle, modeDescription;
let modeStatus, currentModeLabel, chatContainer, messageForm, messageInput;
let sendBtn, thinkingIndicator, thinkingSteps, clearChatBtn;
let voiceToggle, voiceToggleCircle, voiceInputBtn, exampleQuestions, modeToggles, categoryBadges;

// Initialize DOM Elements
function initDOMElements() {
    instantModeBtn = document.getElementById('instantModeBtn');
    thinkingModeBtn = document.getElementById('thinkingModeBtn');
    modeIcon = document.getElementById('modeIcon');
    modeIconSymbol = document.getElementById('modeIconSymbol');
    modeTitle = document.getElementById('modeTitle');
    modeDescription = document.getElementById('modeDescription');
    modeStatus = document.getElementById('modeStatus');
    currentModeLabel = document.getElementById('currentModeLabel');
    chatContainer = document.getElementById('chatContainer');
    messageForm = document.getElementById('messageForm');
    messageInput = document.getElementById('messageInput');
    sendBtn = document.getElementById('sendBtn');
    thinkingIndicator = document.getElementById('thinkingIndicator');
    thinkingSteps = document.getElementById('thinkingSteps');
    clearChatBtn = document.getElementById('clearChatBtn');
    voiceToggle = document.getElementById('voiceToggle');
    voiceToggleCircle = document.getElementById('voiceToggleCircle');
    voiceInputBtn = document.getElementById('voiceInputBtn');
    exampleQuestions = document.querySelectorAll('.example-question');
    modeToggles = document.querySelectorAll('.mode-toggle');
    categoryBadges = document.querySelectorAll('.category-badge');
}

// Initialize the application
function init() {
    // Initialize DOM elements
    initDOMElements();
    
    // Set initial mode
    setMode('instant');
    
    // Add welcome message
    addWelcomeMessage();
    
    // Set up event listeners
    setupEventListeners();
    
    // Focus on input field
    messageInput.focus();
}

// Add welcome message to chat
function addWelcomeMessage() {
    const welcomeMessage = `
        <div class="ai-message bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-5 mb-6 ml-2 message-enter">
            <div class="flex items-start">
                <div class="w-8 h-8 rounded-full gradient-bg flex items-center justify-center mr-3 flex-shrink-0">
                    <i class="fas fa-robot text-white text-sm"></i>
                </div>
                <div>
                    <div class="font-medium text-gray-800 mb-2">Hello! I'm Aurora, your AI assistant.</div>
                    <div class="text-gray-700">
                        <p class="mb-2">I can respond in two different modes:</p>
                        <ul class="list-disc pl-5 space-y-1">
                            <li><span class="font-medium text-blue-600">Instant Mode:</span> Quick, immediate responses</li>
                            <li><span class="font-medium text-purple-600">Thinking Mode:</span> Deliberate, step-by-step reasoning</li>
                        </ul>
                        <p class="mt-3">I have 50+ predefined questions across 5 domains: AI & Technology, Science, Nature, Philosophy, and Space. Try asking me anything!</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    chatContainer.innerHTML = welcomeMessage;
}

// Set up all event listeners
function setupEventListeners() {
    // Mode toggle buttons
    instantModeBtn.addEventListener('click', () => setMode('instant'));
    thinkingModeBtn.addEventListener('click', () => setMode('thinking'));
    
    // Message form
    messageForm.addEventListener('submit', handleMessageSubmit);
    
    // Clear chat button
    clearChatBtn.addEventListener('click', clearChat);
    
    // Voice input
    voiceToggle.addEventListener('click', toggleVoiceInput);
    voiceInputBtn.addEventListener('click', simulateVoiceInput);
    
    // Example question buttons
    exampleQuestions.forEach(button => {
        button.addEventListener('click', (e) => {
            messageInput.value = e.target.textContent;
            messageInput.focus();
        });
    });
    
    // Category badges
    categoryBadges.forEach(badge => {
        badge.addEventListener('click', (e) => {
            const category = e.target.dataset.category;
            showCategoryQuestions(category);
        });
    });
}

// Set the current AI mode
function setMode(mode) {
    if (state.isProcessing) {
        alert("Please wait for the current response to complete before changing modes.");
        return;
    }
    
    state.currentMode = mode;
    
    // Update UI elements based on mode
    if (mode === 'instant') {
        modeIconSymbol.className = 'fas fa-bolt text-white';
        modeTitle.textContent = 'Instant Mode';
        modeDescription.textContent = 'AI responds immediately with quick answers';
        modeStatus.textContent = 'Ready for immediate responses';
        currentModeLabel.textContent = 'Instant';
        currentModeLabel.className = 'font-medium text-blue-600';
    } else {
        modeIconSymbol.className = 'fas fa-brain text-white';
        modeTitle.textContent = 'Thinking Mode';
        modeDescription.textContent = 'AI simulates deliberate reasoning with step-by-step responses';
        modeStatus.textContent = 'Will simulate analytical thinking process';
        currentModeLabel.textContent = 'Thinking';
        currentModeLabel.className = 'font-medium text-purple-600';
    }
    
    // Update toggle button styling
    updateModeToggleButtons();
    
    // Add a system message about mode change
    addSystemMessage(`Switched to ${mode === 'instant' ? 'Instant' : 'Thinking'} mode`);
}

// Update the mode toggle buttons styling
function updateModeToggleButtons() {
    modeToggles.forEach(btn => {
        btn.classList.remove('gradient-bg', 'text-white', 'shadow-md');
        btn.classList.add('text-gray-600');
    });
    
    if (state.currentMode === 'instant') {
        instantModeBtn.classList.remove('text-gray-600');
        instantModeBtn.classList.add('gradient-bg', 'text-white', 'shadow-md');
    } else {
        thinkingModeBtn.classList.remove('text-gray-600');
        thinkingModeBtn.classList.add('gradient-bg', 'text-white', 'shadow-md');
    }
}

// Handle message submission
function handleMessageSubmit(e) {
    e.preventDefault();
    
    const message = messageInput.value.trim();
    if (!message) return;
    
    // Add user message to chat
    addUserMessage(message);
    
    // Clear input
    messageInput.value = '';
    
    // Process AI response based on current mode
    processAIResponse(message);
}

// Add user message to chat
function addUserMessage(message) {
    const messageElement = document.createElement('div');
    messageElement.className = 'user-message bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-5 mb-6 mr-2 message-enter';
    messageElement.innerHTML = `
        <div class="flex items-start justify-end">
            <div class="text-right">
                <div class="font-medium text-gray-800 mb-1">You</div>
                <div class="text-gray-700">${escapeHtml(message)}</div>
            </div>
            <div class="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center ml-3 flex-shrink-0">
                <i class="fas fa-user text-white text-sm"></i>
            </div>
        </div>
    `;
    
    chatContainer.appendChild(messageElement);
    chatContainer.scrollTop = chatContainer.scrollHeight;
    
    // Add to conversation history
    state.conversationHistory.push({
        sender: 'user',
        message: message,
        timestamp: new Date().toISOString()
    });
}

// Add AI message to chat
function addAIMessage(message, isThinking = false) {
    const messageElement = document.createElement('div');
    messageElement.className = `ai-message bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-5 mb-6 ml-2 message-enter ${isThinking ? 'thinking-response' : ''}`;
    
    const modeLabel = state.currentMode === 'instant' ? 
        '<span class="text-xs font-medium bg-blue-100 text-blue-800 px-2 py-1 rounded-full ml-2">Instant</span>' :
        '<span class="text-xs font-medium bg-purple-100 text-purple-800 px-2 py-1 rounded-full ml-2">Thinking</span>';
    
    messageElement.innerHTML = `
        <div class="flex items-start">
            <div class="w-8 h-8 rounded-full gradient-bg flex items-center justify-center mr-3 flex-shrink-0">
                <i class="fas fa-robot text-white text-sm"></i>
            </div>
            <div class="flex-1">
                <div class="font-medium text-gray-800 mb-1 flex items-center">
                    Aurora AI ${modeLabel}
                </div>
                <div class="text-gray-700 whitespace-pre-line">${escapeHtml(message)}</div>
            </div>
        </div>
    `;
    
    chatContainer.appendChild(messageElement);
    chatContainer.scrollTop = chatContainer.scrollHeight;
    
    // Add to conversation history
    state.conversationHistory.push({
        sender: 'ai',
        message: message,
        mode: state.currentMode,
        timestamp: new Date().toISOString()
    });
}

// Add system message to chat
function addSystemMessage(message) {
    const messageElement = document.createElement('div');
    messageElement.className = 'bg-gray-100 rounded-2xl p-4 mb-6 mx-auto max-w-md text-center message-enter';
    messageElement.innerHTML = `
        <div class="text-gray-600 text-sm flex items-center justify-center">
            <i class="fas fa-info-circle mr-2"></i>
            ${escapeHtml(message)}
        </div>
    `;
    
    chatContainer.appendChild(messageElement);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Process AI response based on current mode
function processAIResponse(userMessage) {
    // Set processing state
    state.isProcessing = true;
    sendBtn.disabled = true;
    messageInput.disabled = true;
    
    const normalizedMessage = userMessage.toLowerCase().trim();
    
    if (state.currentMode === 'instant') {
        // Instant mode: immediate response
        setTimeout(() => {
            const response = getAIResponse(normalizedMessage);
            addAIMessage(response);
            
            // Reset processing state
            state.isProcessing = false;
            sendBtn.disabled = false;
            messageInput.disabled = false;
            messageInput.focus();
        }, 300); // Small delay to feel natural
        
    } else {
        // Thinking mode: simulate reasoning process
        showThinkingIndicator(normalizedMessage);
        
        // Simulate thinking time (3-5 seconds)
        const thinkingTime = 3000 + Math.random() * 2000;
        
        setTimeout(() => {
            // Hide thinking indicator
            hideThinkingIndicator();
            
            // Get and display the response
            const responseData = getAIResponse(normalizedMessage, true);
            addAIMessage(responseData.response, true);
            
            // Reset processing state
            state.isProcessing = false;
            sendBtn.disabled = false;
            messageInput.disabled = false;
            messageInput.focus();
        }, thinkingTime);
    }
}

// Show thinking indicator with steps
function showThinkingIndicator(userMessage) {
    const responseData = getAIResponse(userMessage.toLowerCase().trim(), true);
    
    // Clear previous steps
    thinkingSteps.innerHTML = '';
    
    // Add steps for thinking mode
    if (responseData.steps && Array.isArray(responseData.steps)) {
        responseData.steps.forEach((step, index) => {
            const stepElement = document.createElement('div');
            stepElement.className = `thinking-step ${index === 0 ? 'text-blue-600 font-medium' : 'text-gray-500'}`;
            stepElement.innerHTML = `<i class="fas fa-cog fa-spin mr-2" style="font-size: 0.7rem;"></i> ${step}`;
            thinkingSteps.appendChild(stepElement);
            
            // Animate steps sequentially
            setTimeout(() => {
                stepElement.classList.remove('text-gray-500');
                stepElement.classList.add('text-blue-600', 'font-medium');
            }, index * 800);
        });
    }
    
    // Show the thinking indicator
    thinkingIndicator.classList.remove('hidden');
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Hide thinking indicator
function hideThinkingIndicator() {
    thinkingIndicator.classList.add('hidden');
}

// Get AI response based on message and mode
function getAIResponse(message, isThinkingMode = false) {
    // Check for exact matches in templates
    if (isThinkingMode) {
        for (const key in responseTemplates.thinking) {
            if (message.includes(key)) {
                return responseTemplates.thinking[key];
            }
        }
        
        // Default thinking response if no match
        return {
            steps: [
                "Analyzing your query for key concepts...",
                "Retrieving relevant information from knowledge base...",
                "Structuring information for comprehensive response...",
                "Formulating detailed answer..."
            ],
            response: "I've analyzed your question about \"" + message + "\". Based on my knowledge, this appears to be a complex topic that would benefit from a multi-faceted explanation. In a real AI system, I would break this down into component parts, analyze each aspect, and synthesize a comprehensive response that addresses the core of your inquiry.\n\nThis simulation demonstrates how a thinking AI would approach your question with deliberate analysis rather than providing an immediate, surface-level answer."
        };
    } else {
        // Instant mode - try to find the best match
        let bestMatch = null;
        let bestMatchLength = 0;
        
        for (const key in responseTemplates.instant) {
            if (message.includes(key) && key.length > bestMatchLength) {
                bestMatch = responseTemplates.instant[key];
                bestMatchLength = key.length;
            }
        }
        
        if (bestMatch) {
            return bestMatch;
        }
        
        // Default instant responses if no match
        const defaultResponses = [
            "I can provide a quick answer to that. In a real AI system, I'd analyze your query and retrieve the most relevant information from my knowledge base.",
            "Based on my understanding, that's an interesting question. An immediate response would involve parsing your query, matching it to known patterns, and generating a concise answer.",
            "For a question like that, an instant AI response would typically involve keyword matching and retrieving the most relevant pre-existing information from the knowledge database.",
            "I have information on AI, science, nature, philosophy, and space topics. Could you try rephrasing or asking about one of these domains?"
        ];
        
        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }
}

// Show category questions
function showCategoryQuestions(category) {
    if (!questionCategories[category]) return;
    
    const categoryData = questionCategories[category];
    const questions = categoryData.questions;
    const categoryColor = categoryData.color;
    
    // Add a system message with the category questions
    let questionHTML = `<div class="text-center mb-4">
        <h4 class="font-bold text-gray-800 mb-2">${categoryData.name} Questions</h4>
        <div class="flex flex-wrap gap-2 justify-center">`;
    
    questions.forEach(q => {
        questionHTML += `<button class="category-question px-3 py-2 bg-${categoryColor}-100 hover:bg-${categoryColor}-200 text-${categoryColor}-700 text-sm rounded-lg transition-colors mb-1">${q}</button>`;
    });
    
    questionHTML += `</div></div>`;
    
    const messageElement = document.createElement('div');
    messageElement.className = 'bg-gray-50 rounded-2xl p-4 mb-6 mx-auto max-w-2xl text-center message-enter';
    messageElement.innerHTML = questionHTML;
    
    chatContainer.appendChild(messageElement);
    chatContainer.scrollTop = chatContainer.scrollHeight;
    
    // Add event listeners to the new question buttons
    setTimeout(() => {
        document.querySelectorAll('.category-question').forEach(button => {
            button.addEventListener('click', (e) => {
                messageInput.value = e.target.textContent;
                messageInput.focus();
            });
        });
    }, 100);
}

// Clear chat history
function clearChat() {
    if (state.isProcessing) {
        alert("Please wait for the current response to complete before clearing the chat.");
        return;
    }
    
    // Clear conversation history
    state.conversationHistory = [];
    
    // Clear chat container and add welcome message
    addWelcomeMessage();
    
    // Add a system message
    addSystemMessage("Chat history cleared. You can continue the conversation.");
}

// Toggle voice input feature
function toggleVoiceInput() {
    state.isVoiceEnabled = !state.isVoiceEnabled;
    
    if (state.isVoiceEnabled) {
        voiceToggleCircle.style.transform = 'translateX(1.5rem)';
        voiceToggle.style.backgroundColor = '#4f46e5';
        addSystemMessage("Voice input simulation enabled. Click the microphone icon to simulate voice input.");
    } else {
        voiceToggleCircle.style.transform = 'translateX(0)';
        voiceToggle.style.backgroundColor = '#d1d5db';
        addSystemMessage("Voice input simulation disabled.");
    }
}

// Simulate voice input
function simulateVoiceInput() {
    if (!state.isVoiceEnabled) {
        addSystemMessage("Please enable voice input first using the toggle in the control panel.");
        return;
    }
    
    if (state.isProcessing) {
        addSystemMessage("Please wait for the current response to complete before using voice input.");
        return;
    }
    
    // Categories of sample questions
    const sampleQuestions = [
        "What is artificial intelligence?",
        "Explain quantum computing",
        "How do bees make honey?",
        "What is consciousness?",
        "How do black holes form?",
        "What is deep learning?",
        "Explain photosynthesis",
        "What is the meaning of life?",
        "What is dark matter?",
        "How do vaccines work?"
    ];
    
    const randomQuestion = sampleQuestions[Math.floor(Math.random() * sampleQuestions.length)];
    
    // Show voice input simulation
    addSystemMessage("Voice input detected: \"" + randomQuestion + "\"");
    
    // Set the question in the input field and submit
    messageInput.value = randomQuestion;
    
    // Small delay to simulate processing
    setTimeout(() => {
        handleMessageSubmit(new Event('submit'));
    }, 500);
}

// Utility function to escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);