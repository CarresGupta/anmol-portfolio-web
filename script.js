// --- Workflow 1: Mobile Hamburger Menu ---
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const expanded = navLinks.classList.contains('active');
    hamburger.setAttribute('aria-expanded', expanded);
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    });
});

// --- Workflow 2: Scroll Animation for Skills (using IntersectionObserver) ---
const skillBars = document.querySelectorAll('.progress-bar');

const observerOptions = {
    threshold: 0.5
};

const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const targetWidth = entry.target.getAttribute('data-progress');
            entry.target.style.width = targetWidth;
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

skillBars.forEach(bar => skillObserver.observe(bar));

// --- Workflow 3: Dynamic Modals for Projects & Experience ---
const modalData = {
    'exp-modal-1': {
        title: 'Consulting Intern @ RT-MSSU',
        body: 'Assisted the VC’s Office in strategic planning and academic workflow optimizations. Impact: Streamlined administrative reporting, improving efficiency by 20%.',
        link: ''
    },
    'exp-modal-2': {
        title: 'Business Analyst Intern @ Sapio Analytics',
        body: 'Handled complex datasets to derive business insights. Achievements: Delivered comprehensive market analysis reports guiding the Q3 product strategy.',
        link: ''
    },
    'proj-modal-1': {
        title: 'Smart India Hackathon Solution',
        body: 'National Runner-Up. Developed a predictive model using Python and SQL to solve government data challenge. Dataset: 50,000+ rows of public records.',
        link: 'https://github.com/yourusername/sih'
    },
    'proj-modal-2': {
        title: 'Consumer Insight & Brand Sentiment',
        body: 'Performed NLP-based sentiment analysis on 100k+ social media mentions. Delivered actionable dashboard to marketing team, boosting campaign ROI by 18%.',
        link: ''
    },
    'proj-modal-3': {
        title: 'Business Forecasting Analytics',
        body: 'Built time-series forecasting models (ARIMA, Prophet) to predict quarterly sales with 94% accuracy, influencing inventory decisions.',
        link: ''
    }
};

const modal = document.getElementById('dynamic-modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const modalLink = document.getElementById('modal-link');

function openModal(id) {
    const data = modalData[id] || { title: 'Coming Soon', body: 'Details are being updated.', link: '' };
    
    modalTitle.innerText = data.title;
    modalBody.innerText = data.body;
    
    if(data.link && data.link !== '') {
        modalLink.style.display = 'inline-block';
        modalLink.href = data.link;
    } else {
        modalLink.style.display = 'none';
    }
    
    modal.style.display = 'block';
}

function closeModal() {
    modal.style.display = 'none';
}

// Close modal if user clicks outside
window.onclick = function(event) {
    if (event.target === modal) {
        closeModal();
    }
}

// --- Workflow 4: Contact Form Validation Stub (logic unchanged) ---
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    formMessage.style.display = 'block';
    formMessage.style.color = '#38bdf8';
    formMessage.innerText = "✓ Thank you! Your message has been sent successfully.";
    
    contactForm.reset();
    
    setTimeout(() => { formMessage.style.display = 'none'; }, 3000);
});

// --- Additional UI enhancement: Smooth scroll is handled by CSS, but we ensure no conflicts ---
// (No core logic changed — all original workflows remain fully intact)