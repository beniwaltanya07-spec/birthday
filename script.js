// ===== QUOTES DATA =====
const quotes = [
    { text: "You are my sunshine, my only sunshine. You make me happy when skies are grey. 4.5 years and still falling for you every day.", author: "— Tanya for Ashmit 💖" },
    { text: "In a sea of people, my eyes will always search for you. Happy Birthday, my Baby!", author: "— Your Mithi 💕" },
    { text: "I fell in love with you not because of who you are, but because of who I become when I am with you.", author: "— Roy Croft" },
    { text: "You are my favourite notification, my favourite good morning, my favourite everything.", author: "— Tanya 🌸" },
    { text: "A year older, more handsome, more amazing — and still all mine. Happy Birthday, Baby!", author: "— Your Ladu 🍬" },
    { text: "The best love is the kind that awakens the soul and makes us reach for more. That's what you do to me.", author: "— Nicholas Sparks" },
    { text: "Tum mile toh zindagi mil gayi. Happy Birthday, mere Baby — aaj tumhara din hai! 🎉", author: "— Tanya 💗" },
    { text: "Every moment I spend with you becomes a memory I treasure forever. 4.5 years of treasures.", author: "— Your Mithi 🌸" },
];

// ===== DOM READY =====
document.addEventListener('DOMContentLoaded', () => {
    createHearts();
    createPetals();
    createStars();
    createHeroSparkles();
    initCountdown();
    initQuotes();
    initNavScroll();
    initTimeline();
    initWishCards();
    initSurprise();
    initMusicBtn();
    initNavToggle();
    initEnvelope();
});

// ===== FLOATING HEARTS =====
function createHearts() {
    const container = document.getElementById('heartsBg');
    const emojis = ['💖', '💕', '💗', '💓', '💞', '🌸', '✨', '💫'];
    for (let i = 0; i < 22; i++) {
        const h = document.createElement('div');
        h.className = 'fh';
        h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        const dur = (6 + Math.random() * 8).toFixed(1);
        const delay = (Math.random() * 10).toFixed(1);
        h.style.cssText = `left:${Math.random() * 100}%;--d:${dur}s;--delay:${delay}s;font-size:${.8 + Math.random() * .8}rem`;
        container.appendChild(h);
    }
}

// ===== SAKURA PETALS =====
function createPetals() {
    const container = document.getElementById('sakuraBg');
    for (let i = 0; i < 18; i++) {
        const p = document.createElement('div');
        p.className = 'petal';
        const dur = (8 + Math.random() * 8).toFixed(1);
        const delay = (Math.random() * 12).toFixed(1);
        p.style.cssText = `left:${Math.random() * 100}%;--d:${dur}s;--delay:${delay}s`;
        container.appendChild(p);
    }
}

// ===== STARS =====
function createStars() {
    const container = document.getElementById('starsBg');
    const starEmojis = ['⭐', '✨', '💫', '🌟'];
    for (let i = 0; i < 20; i++) {
        const s = document.createElement('div');
        s.className = 'star';
        s.textContent = starEmojis[Math.floor(Math.random() * starEmojis.length)];
        const dur = (2 + Math.random() * 4).toFixed(1);
        const delay = (Math.random() * 5).toFixed(1);
        s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;--d:${dur}s;--delay:${delay}s`;
        container.appendChild(s);
    }
}

// ===== HERO SPARKLES =====
function createHeroSparkles() {
    const container = document.getElementById('heroSparkles');
    if (!container) return;
    const items = ['✨', '💖', '🌸', '⭐', '💕'];
    for (let i = 0; i < 14; i++) {
        const s = document.createElement('span');
        s.textContent = items[Math.floor(Math.random() * items.length)];
        s.style.cssText = `position:absolute;font-size:${1 + Math.random()}rem;left:${Math.random() * 100}%;top:${Math.random() * 100}%;opacity:${.3 + Math.random() * .4};animation:twinkle ${2 + Math.random() * 3}s ease-in-out ${Math.random() * 3}s infinite`;
        container.appendChild(s);
    }
}

// ===== COUNTDOWN =====
function initCountdown() {
    const birthday = new Date('2026-07-30T00:00:00');
    const daysEl = document.getElementById('cdays');
    const hoursEl = document.getElementById('chours');
    const minsEl = document.getElementById('cmins');
    const secsEl = document.getElementById('csecs');
    const msgEl = document.getElementById('birthdayMsg');
    const cdEl = document.getElementById('countdown');

    function update() {
        const now = new Date();
        const diff = birthday - now;

        if (diff <= 0) {
            cdEl.style.display = 'none';
            msgEl.style.display = 'block';
            launchConfetti(60);
            return;
        }

        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);

        daysEl.textContent = String(d).padStart(2, '0');
        hoursEl.textContent = String(h).padStart(2, '0');
        minsEl.textContent = String(m).padStart(2, '0');
        secsEl.textContent = String(s).padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
}

// ===== QUOTES CAROUSEL =====
let currentQuote = 0;

function initQuotes() {
    const qText = document.getElementById('qText');
    const qAuthor = document.getElementById('qAuthor');
    const qDots = document.getElementById('qDots');
    const qPrev = document.getElementById('qPrev');
    const qNext = document.getElementById('qNext');

    // Create dots
    quotes.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'q-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Quote ${i + 1}`);
        dot.addEventListener('click', () => showQuote(i));
        qDots.appendChild(dot);
    });

    function showQuote(idx) {
        currentQuote = (idx + quotes.length) % quotes.length;
        qText.style.opacity = '0';
        qAuthor.style.opacity = '0';
        setTimeout(() => {
            qText.textContent = quotes[currentQuote].text;
            qAuthor.textContent = quotes[currentQuote].author;
            qText.style.transition = 'opacity .4s';
            qAuthor.style.transition = 'opacity .4s';
            qText.style.opacity = '1';
            qAuthor.style.opacity = '1';
        }, 250);
        document.querySelectorAll('.q-dot').forEach((d, i) => {
            d.classList.toggle('active', i === currentQuote);
        });
    }

    qPrev.addEventListener('click', () => showQuote(currentQuote - 1));
    qNext.addEventListener('click', () => showQuote(currentQuote + 1));

    showQuote(0);
    setInterval(() => showQuote(currentQuote + 1), 5000);
}

// ===== NAV SCROLL =====
function initNavScroll() {
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(s => {
            if (window.scrollY >= s.offsetTop - 120) current = s.id;
        });
        links.forEach(l => {
            l.classList.toggle('active', l.getAttribute('href') === '#' + current);
        });
    });
}

// ===== TIMELINE ANIMATION =====
function initTimeline() {
    const items = document.querySelectorAll('.tl-item');
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.25 });
    items.forEach(i => obs.observe(i));
}

// ===== WISH CARDS ANIMATION =====
function initWishCards() {
    const cards = document.querySelectorAll('.wish-card');
    const obs = new IntersectionObserver((entries) => {
        entries.forEach((e, idx) => {
            if (e.isIntersecting) {
                setTimeout(() => e.target.classList.add('visible'), idx * 100);
            }
        });
    }, { threshold: 0.15 });
    cards.forEach(c => obs.observe(c));
}

// ===== ENVELOPE =====
function openEnvelope() {
    const wrap = document.getElementById('envelopeWrap');
    const letter = document.getElementById('letterWrap');
    if (!wrap.classList.contains('opened')) {
        wrap.classList.add('opened');
        setTimeout(() => {
            letter.classList.add('show');
            letter.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 700);
    }
}

// ===== SURPRISE MODAL =====
function initSurprise() {
    const btn = document.getElementById('surpriseBtn');
    const modal = document.getElementById('surpriseModal');
    const close = document.getElementById('modalClose');

    btn.addEventListener('click', () => {
        modal.classList.add('show');
        launchConfetti(80);
    });

    close.addEventListener('click', () => modal.classList.remove('show'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('show'); });
}

// ===== CONFETTI =====
function launchConfetti(count = 50) {
    const colors = ['#ff6b9d', '#ffa5c8', '#ffd700', '#ff69b4', '#e84580', '#ffb6d5', '#ff85b5'];
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const c = document.createElement('div');
            c.className = 'confetti-piece';
            c.style.cssText = `
        left:${Math.random() * 100}vw;
        top:-10px;
        background:${colors[Math.floor(Math.random() * colors.length)]};
        animation-duration:${2 + Math.random() * 2}s;
        animation-delay:${Math.random() * .5}s;
        transform:rotate(${Math.random() * 360}deg);
        width:${6 + Math.random() * 8}px;
        height:${6 + Math.random() * 8}px;
        border-radius:${Math.random() > 0.5 ? '50%' : '2px'}
      `;
            document.body.appendChild(c);
            setTimeout(() => c.remove(), 4000);
        }, i * 40);
    }
}

// ===== MUSIC BUTTON =====
function initMusicBtn() {
    const btn = document.getElementById('musicBtn');
    let playing = false;
    const notes = ['🎵', '🎶', '🎼'];
    let ni = 0;
    btn.addEventListener('click', () => {
        playing = !playing;
        btn.classList.toggle('playing', playing);
        if (playing) {
            btn.textContent = notes[ni++ % notes.length];
            // Visual feedback — pulse rapidly
            btn.style.background = 'linear-gradient(135deg,#e84580,#ff6b9d)';
        } else {
            btn.textContent = '🎵';
            btn.style.background = '';
        }
    });
}

// ===== NAV TOGGLE =====
function initNavToggle() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    toggle.addEventListener('click', () => links.classList.toggle('open'));
    document.querySelectorAll('.nav-link').forEach(l => {
        l.addEventListener('click', () => links.classList.remove('open'));
    });
}

// ===== CHAR CARD HOVER SPARKLE =====
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.char-card, .couple-center-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            const sparkle = document.createElement('span');
            sparkle.textContent = '✨';
            sparkle.style.cssText = `position:absolute;top:10px;right:20px;font-size:1.5rem;z-index:10;animation:twinkle .8s ease-in-out forwards;pointer-events:none`;
            card.appendChild(sparkle);
            setTimeout(() => sparkle.remove(), 900);
        });
    });
});
