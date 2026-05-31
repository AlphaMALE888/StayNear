/* ============================================================
   STAYNEAR — AI ASSISTANT CHAT
   Chat interface logic, typing animation, suggested prompts
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initAIChat();
});

function initAIChat() {
  const chatInput = document.querySelector('#ai-chat-input');
  const sendBtn = document.querySelector('#ai-send-btn');
  const chatMessages = document.querySelector('#chat-messages');
  const suggestedChips = document.querySelectorAll('.suggested-prompt');

  if (!chatInput || !chatMessages) return;

  // Send message on button click
  if (sendBtn) {
    sendBtn.addEventListener('click', () => {
      sendMessage();
    });
  }

  // Send on Enter
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  // Suggested prompts
  suggestedChips.forEach(chip => {
    chip.addEventListener('click', () => {
      chatInput.value = chip.textContent.trim();
      sendMessage();
    });
  });

  function sendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    // Add user message
    appendMessage('user', text);
    chatInput.value = '';
    chatInput.focus();

    // Hide suggested prompts after first message
    const suggestedSection = document.querySelector('.suggested-prompts');
    if (suggestedSection) suggestedSection.style.display = 'none';

    // Show typing indicator
    showTyping();

    // Simulate AI response
    setTimeout(() => {
      hideTyping();
      const response = getAIResponse(text);
      appendMessage('bot', response.text, response.cards);
    }, 1200 + Math.random() * 800);
  }

  function appendMessage(type, text, cards) {
    const wrapper = document.createElement('div');
    wrapper.className = `chat-message ${type}`;
    wrapper.style.animation = 'fadeInUp 0.3s ease';

    if (type === 'bot') {
      wrapper.innerHTML = `
        <div class="chat-avatar bot-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a4 4 0 0 1 4 4v1a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4z"/><path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/><circle cx="12" cy="6" r="1"/></svg>
        </div>
        <div class="chat-bubble bot">
          <p>${text}</p>
          ${cards ? renderRecommendationCards(cards) : ''}
        </div>
      `;
    } else {
      wrapper.innerHTML = `
        <div class="chat-bubble user">
          <p>${text}</p>
        </div>
      `;
    }

    chatMessages.appendChild(wrapper);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function showTyping() {
    const typing = document.createElement('div');
    typing.id = 'typing-indicator';
    typing.className = 'chat-message bot';
    typing.innerHTML = `
      <div class="chat-avatar bot-avatar">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a4 4 0 0 1 4 4v1a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4z"/><path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/></svg>
      </div>
      <div class="chat-bubble bot">
        <div class="typing-indicator">
          <span></span><span></span><span></span>
        </div>
      </div>
    `;
    chatMessages.appendChild(typing);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function hideTyping() {
    const typing = document.getElementById('typing-indicator');
    if (typing) typing.remove();
  }

  function renderRecommendationCards(cards) {
    return `<div class="chat-pg-cards">${cards.map(card => `
      <a href="pg-details.html" class="chat-pg-card">
        <div class="chat-pg-img" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);"></div>
        <div class="chat-pg-info">
          <h4>${card.name}</h4>
          <p>${card.location}</p>
          <span class="chat-pg-price">${card.price}</span>
        </div>
      </a>
    `).join('')}</div>`;
  }

  function getAIResponse(query) {
    const q = query.toLowerCase();

    if (q.includes('pg') && (q.includes('near') || q.includes('close') || q.includes('around'))) {
      return {
        text: "I found some great PGs near your preferred location! Here are my top recommendations based on your preferences:",
        cards: [
          { name: "Sunshine PG", location: "Koramangala, 0.5 km from Christ University", price: "₹8,500/mo" },
          { name: "Green Valley Residence", location: "BTM Layout, 1.2 km from Christ University", price: "₹7,200/mo" },
          { name: "Urban Nest PG", location: "HSR Layout, 2 km from Christ University", price: "₹9,000/mo" }
        ]
      };
    }

    if (q.includes('budget') || q.includes('cheap') || q.includes('affordable')) {
      return {
        text: "Here are some budget-friendly options that don't compromise on quality. All are verified and rated 4+ stars:",
        cards: [
          { name: "Comfort Stay PG", location: "Electronic City, Bangalore", price: "₹5,500/mo" },
          { name: "Student Hub", location: "Marathahalli, Bangalore", price: "₹6,000/mo" }
        ]
      };
    }

    if (q.includes('amenities') || q.includes('wifi') || q.includes('food') || q.includes('ac')) {
      return {
        text: "Great question! Most of our verified PGs offer Wi-Fi, meals (veg & non-veg options), laundry, power backup, and 24/7 security. Premium PGs also include AC rooms, gym access, and study rooms. Would you like me to find PGs with specific amenities?",
        cards: null
      };
    }

    if (q.includes('safe') || q.includes('security') || q.includes('verified')) {
      return {
        text: "Safety is our top priority! 🛡️ All PGs on StayNear go through a rigorous verification process including physical inspection, document verification, background checks, and regular quality audits. Look for the ✅ Verified badge on listings. We also have 24/7 support if you face any issues.",
        cards: null
      };
    }

    if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
      return {
        text: "Hello! 👋 I'm your StayNear AI assistant. I can help you find the perfect PG accommodation. You can ask me about PGs near specific locations, budget-friendly options, amenities, or anything else. What are you looking for?",
        cards: null
      };
    }

    return {
      text: "I'd be happy to help you with that! I can assist with finding PGs by location, comparing prices, checking amenities, verifying safety standards, and more. Could you tell me what area you're looking in and your monthly budget? That way I can give you the most relevant recommendations.",
      cards: null
    };
  }
}
