// Elements
const chatbotBtn = document.querySelector('.chatbot-btn');
const chatbot = document.getElementById('chatbot');
const closeChat = document.querySelector('.close-chat');
const chatbox = document.getElementById('chatbox');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');

// Bot responses
const botResponses = {
    'hello': 'Welcome to Changu Kana Thakur College! 🎓',
    'hi': 'Hello! How can I help you today?',
    'courses': `Here are the courses we offer:

🎓 Undergraduate Programs
- B.Sc Information Technology (IT)
- B.Sc Computer Science (CS)
- Bachelor of Commerce (B.Com)
- Bachelor of Arts (B.A)
- B.Sc Biotechnology
- B.Sc Microbiology
- B.Sc Botany
- Bachelor of Management Studies (BMS)
- Interior Designing
- Zoology
- Political Science
- Rural Development
- Physical Education
- NSS / NCC Programs

🎓 Postgraduate Programs
- M.Sc Computer Science
- M.Sc Information Technology
- Master of Commerce (M.Com)
- Master of Arts (M.A)
- M.Sc Biotechnology
- M.Sc Microbiology
- M.Sc Analytical Chemistry

🔬 Research Programs
- Ph.D. in Business Policy & Administration
- Ph.D. in Hindi Literature
- Other Recognized Research Programs

📜 Diploma Programs
- Diploma in Financial Management
- Diploma in Interior Design`,

    'institutional heads': `Institutional Heads:
1️⃣ Sanstha Level: Hon'ble Shri. Ramsheth Thakur (Ex. M.P & Chairman, J.B.S.P Sanstha)
2️⃣ College Level: Prof. (Dr.) Sanjay K. Patil (Principal)`,

    'contact': '📧 admission@cktcollege.edu.in | 📞 (022)27464193 / (022)27455760 | Panvel, Maharashtra. Full details in Contact section!',
    'admission': 'Admissions are open! Email admission@cktcollege.edu.in or call +91-9876543210.',
    'campus': 'Modern campus with advanced labs, library, sports facilities!',
    'default': 'I can help with courses, institutional heads, contact, admissions, or campus info. Please type one of these keywords.'
};

// Get bot response
function getBotResponse(message) {
    const msg = message.toLowerCase();
    for (let key in botResponses) {
        if (msg.includes(key)) return botResponses[key];
    }
    return botResponses['default'];
}

// Add message to chatbox
function addMessage(text, isUser) {
    const div = document.createElement('div');
    div.className = isUser ? 'message user' : 'message bot';
    div.textContent = text;
    chatbox.appendChild(div);
    chatbox.scrollTop = chatbox.scrollHeight;
}

// Handle send button
function handleSend() {
    const message = chatInput.value.trim();
    if (!message) return;

    addMessage(message, true);
    chatInput.value = '';

    setTimeout(() => {
        const response = getBotResponse(message);
        addMessage(response, false);
    }, 500);
}

// Event listeners
chatbotBtn.onclick = () => chatbot.classList.add('active');
closeChat.onclick = () => chatbot.classList.remove('active');
sendBtn.onclick = handleSend;
chatInput.onkeypress = (e) => {
    if (e.key === 'Enter') handleSend();
};

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.onclick = (e) => {
        e.preventDefault();
        document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    };
});

