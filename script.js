// Navigation aktif durumunu güncelle
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Hamburger menüsü
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    });

    // Menü öğesine tıklandığında menüyü kapat
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.style.display = 'none';
        });
    });
}

// Smooth scroll için tüm a taglarını dinle
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form gönderimi
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        
        // Form verilerini al
        const formData = new FormData(this);
        
        // Burada gerçek form gönderimine implement edebilir
        // veya email servisine bağlayabilirsiniz
        
        // Geçici olarak başarı mesajı göster
        const button = this.querySelector('button');
        const originalText = button.textContent;
        button.textContent = 'Gönderildi! ✓';
        button.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
            this.reset();
        }, 2000);
    });
}

// Navbar'ın arka planını scroll ettiğinde daha opak yap
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(15, 23, 42, 0.99)';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
    }
});

// Animasyon gözlemcisi
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Elementleri gözlemle
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

const skillCards = document.querySelectorAll('.skill-category');
skillCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

// Dinamik yıl güncelle
const year = new Date().getFullYear();
const footerText = document.querySelector('.footer p');
if (footerText) {
    footerText.textContent = `© ${year} Yusufcan Kadağan. Tüm hakları saklıdır.`;
}

// Parallax efekti
window.addEventListener('scroll', () => {
    const stars = document.querySelector('.stars');
    if (stars) {
        stars.style.transform = `translateY(${window.scrollY * 0.5}px)`;
    }
});

// İletişim bilgilerini güncelle
const contactForm_name = document.querySelector('.contact-form input[type="text"]');
const contactForm_email = document.querySelector('.contact-form input[type="email"]');
const contactForm_message = document.querySelector('.contact-form textarea');

// Form doğrulama
if (contactForm_email) {
    contactForm_email.addEventListener('blur', function () {
        if (!this.value.includes('@')) {
            this.style.borderColor = '#ef4444';
        } else {
            this.style.borderColor = '';
        }
    });
}

// Mobil menü stil ayarlaması
function setupMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (window.innerWidth <= 768) {
        if (navMenu) {
            navMenu.style.position = 'absolute';
            navMenu.style.top = '100%';
            navMenu.style.left = '0';
            navMenu.style.right = '0';
            navMenu.style.background = 'var(--dark-bg)';
            navMenu.style.flexDirection = 'column';
            navMenu.style.padding = '2rem';
            navMenu.style.borderBottom = '1px solid var(--border-color)';
            navMenu.style.display = 'none';
        }
    }
}

setupMobileMenu();
window.addEventListener('resize', setupMobileMenu);

// Kart veri yükleme simülasyonu
function loadProjectData() {
    // Burada API'den veri çekebilirsiniz
    console.log('Projeler yüklendi');
}

document.addEventListener('DOMContentLoaded', loadProjectData);

// Başarılı yükleme mesajı
console.log('Portfolio web sitesi başarıyla yüklendi! 🚀');
