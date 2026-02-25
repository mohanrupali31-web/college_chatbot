// Elements
const chatbox = document.getElementById('chatbox');
const chatInput = document.getElementById('msgInput');
const sendBtn = document.getElementById('sendBtn');

// Responses (exactly as in courses.html and institutional heads)
const botResponses = {
    'hello': 'Welcome to Changu Kana Thakur College! 🎓',
    'hi': 'Hello! How can I help you today?',
    
    'courses': `Here are the courses we offer:

🎓 Undergraduate Programs
- B.Sc(IT)
- B.Sc(CS)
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

    'institutional heads': `
1️⃣ Sanstha Level: Hon'ble Shri. Ramsheth Thakur (Ex. M.P & Chairman, J.B.S.P Sanstha)
2️⃣ College Level: Prof. (Dr.) Sanjay K. Patil (Principal)`,

    'contact': '📧 admission@cktcollege.edu.in | 📞 (022)27464193 / (022)27455760 | Panvel, Maharashtra. Full details in Contact section!',

    'admission': `Admissions are open! Email admission@cktcollege.edu.in or call +91-9876543210.
<a href="https://enrollonline.co.in/Registration/Apply/CKT" target="_blank">Apply Online</a>`,

    'campus': 'Modern campus with advanced labs, library,maker space, sports,cultural,gymkhana facilities!',
    'fees':'B.Sc / B.Com / B.A/ M.Sc / M.Com / M.A: Fees vary per course.',
    'default': 'I can help with courses, institutional heads, contact, admissions, or campus info. Type one keyword.'
};

// Helper to get bot reply
function getBotResponse(message) {
    const msg = message.toLowerCase();
    for (let key in botResponses) {
        if (msg.includes(key)) return botResponses[key];
    }
    return botResponses['default'];
}

function addMessage(text, isUser) {
    const div = document.createElement('div');
    div.className = isUser ? 'msg user' : 'msg bot';
    div.innerHTML = text;

    const messages = document.getElementById('messages');
    const typingIndicator = document.getElementById('typingIndicator');

    // Insert BEFORE typing indicator
    messages.insertBefore(div, typingIndicator);

    messages.scrollTop = messages.scrollHeight;
}


// Send handler
function handleSend() {
    const message = chatInput.value.trim();
    if (!message) return;
    addMessage(message, true);
    chatInput.value = '';
    setTimeout(() => {
        addMessage(getBotResponse(message), false);
    }, 300);
}

// Event listeners
sendBtn.onclick = handleSend;
chatInput.onkeypress = (e) => { if (e.key === 'Enter') handleSend(); };
