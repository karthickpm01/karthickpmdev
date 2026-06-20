/* ================= Project Cards ================= */
const projects = [
    {
        title: "JobHunt AI",
        badge: "LIVE",
        badgeColor: "#fca311",
        badgeText: "#000",
        tech: "React 18 | Gemini AI | Supabase | Python | Razorpay",
        points: [
            "AI-powered cover letter generator, resume tailoring and interview prep tool. Built solo in 6 days.",
            "Integrated Gemini AI with Supabase auth and Razorpay payment processing. 98.9% gross margin per user.",
            "Live at job-hunt-ai.netlify.app — real users, real payments, real product."
        ],
        link: "https://job-hunt-ai.netlify.app"
    },
    {
        title: "Clarix Co Ltd — Company Website",
        badge: "LIVE",
        badgeColor: "#fca311",
        badgeText: "#000",
        tech: "HTML5 | CSS3 | JavaScript | Python | Gemini AI | Netlify",
        points: [
            "Full company website for Clarix Co Ltd — a registered UK technology studio. Live at clarixcoltd.netlify.app.",
            "AI chatbot powered by Gemini 2.5 Flash via Netlify serverless function. Real-time responses.",
            "6-page site: Home, Work, Services, Blog, About, Contact — with Calendly and Formsubmit integration."
        ],
        link: "https://clarixcoltd.netlify.app"
    },
    {
        title: "Build Planet Zero",
        badge: "CLIENT",
        badgeColor: "#22c55e",
        badgeText: "#fff",
        tech: "HTML5 | CSS3 | JavaScript | Python | AI Chatbot",
        points: [
            "Full website for a net-zero construction company based in Newcastle, UK — real client, live project.",
            "Custom AI chatbot, quote request system and admin panel built into the site.",
            "Delivered on time with full mobile responsiveness and SEO optimisation."
        ]
    },
    {
        title: "London Success Academy",
        badge: "CLIENT",
        badgeColor: "#22c55e",
        badgeText: "#fff",
        tech: "HTML5 | CSS3 | JavaScript | Supabase | Netlify",
        points: [
            "Business coaching platform for a London-based mentor — booking system, testimonials and course listings.",
            "Integrated Calendly booking, contact form and Supabase for lead storage.",
            "Built from scratch, delivered within the agreed timeline."
        ]
    },
    {
        title: "EstateX",
        badge: "WEB DEV",
        badgeColor: "#3b82f6",
        badgeText: "#fff",
        tech: "JavaScript | Python | Supabase | Redis / Upstash | Netlify",
        points: [
            "Premium UK real estate platform — 9 pages, 70+ properties with advanced filtering and search.",
            "Python serverless functions handle property queries and lead generation with Redis rate limiting.",
            "Full property listing system with floor plans, virtual tour placeholders and agent contact forms."
        ]
    },
    {
        title: "MediCore",
        badge: "HEALTHCARE",
        badgeColor: "#8b5cf6",
        badgeText: "#fff",
        tech: "HTML5 | CSS3 | JavaScript | Python | Supabase | Twilio",
        points: [
            "Digital health platform — doctor directory, patient portal and smart appointment booking system.",
            "Twilio SMS integration for appointment reminders and health alerts. WCAG 2.1 AA accessible.",
            "Full patient dashboard with health metric tracking and prescription history."
        ]
    },
    {
        title: "Lumière Beauty",
        badge: "E-COMMERCE",
        badgeColor: "#ec4899",
        badgeText: "#fff",
        tech: "HTML5 | CSS3 | JavaScript | Supabase | Netlify",
        points: [
            "Luxury skincare e-commerce platform — 40+ SKUs, beauty quiz, ingredient glossary and routine builder.",
            "Full cart and checkout flow with Supabase auth, wishlists and order history.",
            "Mobile-first design with smooth animations and premium luxury brand aesthetics."
        ]
    }
];

function renderProjects() {
    const container = document.getElementById('react-projects-root');
    if (!container) return;

    const grid = document.createElement('div');
    grid.id = 'projects-grid';
    grid.style.cssText = [
        'display:grid',
        'grid-template-columns:repeat(3,1fr)',
        'gap:28px',
        'width:100%',
        'max-width:1300px',
        'margin:0 auto',
        'padding:0 20px',
        'box-sizing:border-box'
    ].join(';');

    projects.forEach((proj, i) => {
        const isLast = i === projects.length - 1;

        const card = document.createElement('div');
        card.className = 'project-card-custom';
        card.style.cssText = [
            'background:#0f0f0f',
            'border:1px solid #1e1e1e',
            'border-top:4px solid #fca311',
            'border-radius:12px',
            'padding:24px',
            'box-shadow:0 4px 12px rgba(0,0,0,0.4)',
            'color:#ffffff',
            'text-align:left',
            'display:flex',
            'flex-direction:column',
            'transition:transform 0.3s ease,box-shadow 0.3s ease,border-color 0.3s ease',
            'box-sizing:border-box',
            'position:relative',
            'overflow:hidden'
        ].join(';');

        if (isLast) {
            card.style.gridColumn = '1 / -1';
            card.style.maxWidth = '44%';
            card.style.margin = '0 auto';
            card.style.width = '100%';
        }

        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px)';
            card.style.boxShadow = '0 12px 30px rgba(252,163,17,0.2)';
            card.style.borderColor = 'rgba(252,163,17,0.4)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = '0 4px 12px rgba(0,0,0,0.4)';
            card.style.borderColor = '#1e1e1e';
        });

        /* Badge */
        const badge = document.createElement('span');
        badge.textContent = proj.badge;
        badge.style.cssText = [
            `background:${proj.badgeColor}`,
            `color:${proj.badgeText}`,
            'font-size:0.75rem',
            'font-weight:800',
            'padding:3px 10px',
            'border-radius:4px',
            'letter-spacing:0.06em',
            'display:inline-block',
            'margin-bottom:10px',
            'align-self:flex-start'
        ].join(';');

        const title = document.createElement('h3');
        title.textContent = proj.title;
        title.style.cssText = 'font-size:1.3rem;color:#fff;margin-bottom:6px;font-weight:800;line-height:1.25;letter-spacing:-0.01em';

        const tech = document.createElement('span');
        tech.textContent = proj.tech;
        tech.style.cssText = [
            'font-size:0.8rem',
            'color:#888',
            'font-style:italic',
            'margin-bottom:12px',
            'display:block',
            'border-bottom:1px solid #1e1e1e',
            'padding-bottom:10px',
            'font-weight:400'
        ].join(';');

        const ul = document.createElement('ul');
        ul.style.cssText = 'padding-left:16px;color:#eee;flex:1;margin:0';

        proj.points.forEach(point => {
            const li = document.createElement('li');
            li.textContent = point;
            li.style.cssText = 'margin-bottom:8px;font-size:0.91rem;line-height:1.6;color:#bbb';
            ul.appendChild(li);
        });

        card.appendChild(badge);
        card.appendChild(title);
        card.appendChild(tech);
        card.appendChild(ul);

        /* Live link */
        if (proj.link) {
            const link = document.createElement('a');
            link.href = proj.link;
            link.target = '_blank';
            link.textContent = 'Visit live site →';
            link.style.cssText = [
                'display:inline-block',
                'margin-top:14px',
                'font-size:0.85rem',
                'color:#fca311',
                'font-weight:700',
                'border-bottom:1px solid rgba(252,163,17,0.3)',
                'padding-bottom:2px',
                'transition:opacity 0.2s',
                'align-self:flex-start'
            ].join(';');
            link.onmouseenter = () => link.style.opacity = '0.7';
            link.onmouseleave = () => link.style.opacity = '1';
            card.appendChild(link);
        }

        grid.appendChild(card);
    });

    container.appendChild(grid);

    /* Responsive styles */
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 1024px) {
            #projects-grid { grid-template-columns: repeat(2, 1fr) !important; }
            #projects-grid .project-card-custom:last-child { grid-column: 1 / -1 !important; max-width: 55% !important; margin: 0 auto !important; }
        }
        @media (max-width: 768px) {
            #projects-grid { grid-template-columns: 1fr !important; padding: 0 !important; }
            #projects-grid .project-card-custom:last-child { grid-column: 1 / -1 !important; max-width: 100% !important; margin: 0 !important; }
        }
    `;
    document.head.appendChild(style);
}

document.addEventListener('DOMContentLoaded', renderProjects);


/* ================= Nav ================= */
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

if (menuIcon) {
    menuIcon.onclick = () => {
        menuIcon.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    };
}

let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');
        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => links.classList.remove('active'));
            const activeLink = document.querySelector('header nav a[href*=' + id + ']');
            if (activeLink) activeLink.classList.add('active');
        }
    });
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);
    if (menuIcon) menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};


/* ================= ScrollReveal ================= */
ScrollReveal({ reset: true, distance: '80px', duration: 2000, delay: 200 });
ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.home-img, .services-container, .project-card-custom, .skills-grid, .footer', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1, .about-image', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .about-text', { origin: 'right' });


/* ================= Typed.js ================= */
const typed = new Typed('.multiple-text', {
    strings: [
        'Full Stack Developer',
        'AI Engineer',
        'React Developer',
        'Python Developer',
        'Web App Builder'
    ],
    typeSpeed: 90,
    backSpeed: 80,
    backDelay: 1200,
    loop: true
});


/* ================= Counter Animation ================= */
function animateCounter(el, target, duration) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
        start += step;
        if (start >= target) {
            el.textContent = target;
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(start);
        }
    }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            document.querySelectorAll('.stat-number').forEach(el => {
                const target = parseInt(el.dataset.target);
                if (target) animateCounter(el, target, 1200);
            });
            statsObserver.disconnect();
        }
    });
}, { threshold: 0.5 });

const statsEl = document.querySelector('.about-stats');
if (statsEl) statsObserver.observe(statsEl);


/* ================= Contact Form Toggle ================= */
window.toggleForm = (type) => {
    const msgForm = document.getElementById('contact-form');
    const aptContainer = document.getElementById('appointment-container');

    if (!msgForm || !aptContainer) return;

    if (type === 'msg') {
        msgForm.style.display = 'block';
        aptContainer.style.display = 'none';
    } else {
        msgForm.style.display = 'none';
        aptContainer.style.display = 'block';
    }
};

document.addEventListener('DOMContentLoaded', () => {
    window.toggleForm('msg');
});


/* ================= Form Submission ================= */
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button[type="submit"]');
        const originalText = btn.innerText;
        btn.innerText = 'Sending...';
        btn.disabled = true;

        const formData = new FormData(e.target);
        try {
            await fetch('https://formsubmit.co/ajax/varuv4672@gmail.com', {
                method: 'POST',
                body: formData
            });
            let statusMsg = document.getElementById('form-status');
            if (!statusMsg) {
                statusMsg = document.createElement('p');
                statusMsg.id = 'form-status';
                e.target.appendChild(statusMsg);
            }
            statusMsg.innerText = "Message sent! I'll reply within 24 hours.";
            statusMsg.style.display = 'block';
            statusMsg.style.color = '#fca311';
            e.target.reset();
            setTimeout(() => { statusMsg.style.display = 'none'; }, 5000);
        } catch {
            alert('Something went wrong. Please try again or email hello@clarixco.co.uk');
        } finally {
            btn.innerText = originalText;
            btn.disabled = false;
        }
    });
}


/* ================= Chatbot ================= */
const chatBox = document.getElementById('chat-box');
const chatToggleBtn = document.getElementById('chat-toggle-btn');
const closeChatBtn = document.getElementById('close-chat');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const chatBody = document.getElementById('chat-body');

if (chatToggleBtn) {
    chatToggleBtn.addEventListener('click', () => {
        chatBox.classList.toggle('hidden');
        if (!chatBox.classList.contains('hidden')) chatInput.focus();
    });
}
if (closeChatBtn) {
    closeChatBtn.addEventListener('click', () => chatBox.classList.add('hidden'));
}

const kb = {
    about: {
        text: "<b>Karthick P M</b> is a <b>Full Stack Developer & AI Engineer</b> based in London, UK.<br><br>UK Masters graduate with 2+ years experience. 20+ production projects delivered across the UK, India and the USA."
    },
    frontend: {
        text: "<b>Frontend skills:</b><br>• HTML5 & CSS3 — 95%<br>• JavaScript ES6+ — 88%<br>• React 18 — 87%<br>• Responsive Design — 94%<br>• Tailwind CSS — 82%<br>• Bootstrap — 80%"
    },
    backend: {
        text: "<b>Backend skills:</b><br>• Python — 85%<br>• Serverless Functions — 86%<br>• REST APIs — 88%<br>• Node.js — 72%<br>• Supabase Auth — 87%<br>• Netlify Functions — 88%"
    },
    database: {
        text: "<b>Database skills:</b><br>• SQL & PostgreSQL — 87%<br>• Supabase — 88%<br>• Redis / Upstash — 78%<br>• Database Design — 82%"
    },
    ai: {
        text: "<b>AI & Automation:</b><br>• Gemini AI / OpenAI — 86%<br>• LLM Integration — 85%<br>• Prompt Engineering — 84%<br>• n8n Automation — 80%<br>• Voice Agents — 75%"
    },
    projects: {
        text: "<b>Key projects:</b><br>1. <b>JobHunt AI</b> — Live AI SaaS<br>2. <b>Build Planet Zero</b> — UK Client<br>3. <b>London Success Academy</b> — UK Client<br>4. <b>EstateX</b> — Real estate platform<br>5. <b>MediCore</b> — Healthcare<br>6. <b>Lumière Beauty</b> — E-commerce<br>7. <b>Clarix Co</b> — Company website",
        extra: "<a href='#portfolio' onclick='closeChat()' class='chat-link-btn'>View All Projects</a>"
    },
    contact: {
        text: "Email: <b>hello@clarixco.co.uk</b><br>LinkedIn: linkedin.com/in/karthickpm7728<br>GitHub: github.com/karthickpm01<br>Available for full-time & contract roles.",
        extra: "<a href='#contact' onclick='closeChat()' class='chat-link-btn'>Go to Contact</a>"
    },
    hire: {
        text: "Karthick is <b>open to work</b> — available for full-time, contract or remote roles in the UK.<br><br>Right to Work in UK ✓ | Available immediately | UK Masters Graduate",
        extra: "<a href='#contact' onclick='closeChat()' class='chat-link-btn'>Contact Karthick</a>"
    },
    tools: {
        text: "<b>Tools & platforms:</b><br>• GitHub, Netlify, Vercel<br>• Figma, VS Code<br>• Twilio, Razorpay<br>• Calendly, n8n"
    },
    default: {
        text: "I can tell you about Karthick's <b>Frontend</b>, <b>Backend</b>, <b>Database</b> or <b>AI skills</b>, his <b>Projects</b>, or how to <b>Hire him</b>. What would you like to know?"
    }
};

function getSmartResponse(input) {
    input = input.toLowerCase();
    if (input.includes('react') || input.includes('html') || input.includes('css') || input.includes('tailwind') || input.includes('bootstrap') || input.includes('frontend') || input.includes('front end')) return kb.frontend;
    if (input.includes('python') || input.includes('node') || input.includes('api') || input.includes('serverless') || input.includes('backend') || input.includes('back end')) return kb.backend;
    if (input.includes('sql') || input.includes('database') || input.includes('supabase') || input.includes('redis') || input.includes('postgres')) return kb.database;
    if (input.includes('ai') || input.includes('gemini') || input.includes('openai') || input.includes('llm') || input.includes('automation') || input.includes('n8n')) return kb.ai;
    if (input.includes('tool') || input.includes('github') || input.includes('netlify') || input.includes('vercel') || input.includes('figma')) return kb.tools;
    if (input.includes('project') || input.includes('work') || input.includes('portfolio') || input.includes('jobhunt') || input.includes('estatex') || input.includes('medicore')) return kb.projects;
    if (input.includes('contact') || input.includes('email') || input.includes('reach') || input.includes('linkedin')) return kb.contact;
    if (input.includes('hire') || input.includes('available') || input.includes('job') || input.includes('role') || input.includes('recruit') || input.includes('work')) return kb.hire;
    if (input.includes('skill') || input.includes('stack') || input.includes('technology') || input.includes('tech')) return kb.frontend;
    if (input.includes('who') || input.includes('karthick') || input.includes('about') || input.includes('bio')) return kb.about;
    return kb.default;
}

function sendMessage() {
    const userText = chatInput.value.trim();
    if (!userText) return;
    addMessage(userText, 'user-msg');
    chatInput.value = '';

    const typingDiv = document.createElement('div');
    typingDiv.classList.add('bot-msg', 'typing');
    typingDiv.innerHTML = '<span></span><span></span><span></span>';
    chatBody.appendChild(typingDiv);
    chatBody.scrollTop = chatBody.scrollHeight;

    setTimeout(() => {
        chatBody.removeChild(typingDiv);
        const response = getSmartResponse(userText);
        addMessage(response.text, 'bot-msg');
        if (response.extra) {
            const btnDiv = document.createElement('div');
            btnDiv.innerHTML = response.extra;
            chatBody.appendChild(btnDiv);
        }
        chatBody.scrollTop = chatBody.scrollHeight;
    }, 900);
}

function addMessage(htmlContent, className) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add(className);
    msgDiv.innerHTML = htmlContent;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

if (closeChatBtn) {
    window.closeChat = () => chatBox.classList.add('hidden');
    chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });
    sendBtn.addEventListener('click', sendMessage);
    window.sendSuggestion = (text) => { chatInput.value = text; sendMessage(); };
}