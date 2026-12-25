// --- MEVCUT KODLARINIZ (Arayüz Kontrolleri) ---

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    // "active" class'ını ekleyip çıkararak menüyü göster/gizle
    navLinks.classList.toggle('active');
});

// Kayıt Modal Kontrolü
const modal = document.getElementById('registerModal');
const closeBtn = document.querySelector('.close-modal');

if (modal && closeBtn) {
    closeBtn.onclick = () => modal.style.display = "none";
    window.onclick = (event) => { if (event.target == modal) modal.style.display = "none"; }
}

// Scroll (Kaydırma) Animasyonu
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active-scroll');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
    observer.observe(el);
});

// Haberler Slider Kontrolü
const slider = document.getElementById('newsSlider');
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');

if (slider && nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
        slider.scrollBy({ left: 330, behavior: 'smooth' });
    });

    prevBtn.addEventListener('click', () => {
        slider.scrollBy({ left: -330, behavior: 'smooth' });
    });
}

// Galeri Slayt Gösterisi
const gallerySlider = document.getElementById('gallerySlider');
const galNextBtn = document.getElementById('galNext');
const galPrevBtn = document.getElementById('galPrev');

if (gallerySlider && galNextBtn && galPrevBtn) {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.gallery-slide');
    const totalSlides = slides.length;
    let slideInterval;

    function updateGallery() {
        gallerySlider.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateGallery();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateGallery();
    }

    galNextBtn.addEventListener('click', () => {
        nextSlide();
        resetInterval(); // Butona tıklanınca sayacı sıfırla ki hemen ardından tekrar kaymasın
    });

    galPrevBtn.addEventListener('click', () => {
        prevSlide();
        resetInterval();
    });

    function startInterval() {
        slideInterval = setInterval(nextSlide, 3500); // 3.5 saniyede bir değiştir
    }

    function resetInterval() {
        clearInterval(slideInterval);
        startInterval();
    }

    // Otomatik geçişi başlat
    startInterval();
}

// Ana Sayfa Hero Slider Kontrolü
const mainHeroSlider = document.getElementById('mainHeroSlider');
const heroNextBtn = document.getElementById('heroNext');
const heroPrevBtn = document.getElementById('heroPrev');

if (mainHeroSlider && heroNextBtn && heroPrevBtn) {
    let currentHeroSlide = 0;
    const heroSlides = document.querySelectorAll('.hero-slide');
    const totalHeroSlides = heroSlides.length;
    let heroSlideInterval;

    function updateHeroSlider() {
        mainHeroSlider.style.transform = `translateX(-${currentHeroSlide * 100}%)`;
    }

    function nextHeroSlide() {
        currentHeroSlide = (currentHeroSlide + 1) % totalHeroSlides;
        updateHeroSlider();
    }

    function prevHeroSlide() {
        currentHeroSlide = (currentHeroSlide - 1 + totalHeroSlides) % totalHeroSlides;
        updateHeroSlider();
    }

    heroNextBtn.addEventListener('click', () => {
        nextHeroSlide();
        resetHeroInterval();
    });

    heroPrevBtn.addEventListener('click', () => {
        prevHeroSlide();
        resetHeroInterval();
    });

    function startHeroInterval() {
        heroSlideInterval = setInterval(nextHeroSlide, 5000); // 5 saniyede bir otomatik geçiş
    }

    function resetHeroInterval() {
        clearInterval(heroSlideInterval);
        startHeroInterval();
    }

    startHeroInterval();
}

// =================================================================
// --- YENİ EKLENEN KISIM: JSON VE LOCALSTORAGE VERİ TABANI BAĞLANTISI ---
// =================================================================

const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');

// 1. KAYIT OLMA ENTEGRASYONU
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Sayfanın yenilenmesini engeller

        const email = document.getElementById('regEmail').value.trim();
        const password = document.getElementById('regPassword').value;

        // Mevcut kullanıcı listesini JSON olarak local'den al, yoksa boş dizi aç
        let users = JSON.parse(localStorage.getItem('webUsers')) || [];

        // Bu e-posta ile daha önce kayıt olunmuş mu kontrol et
        const isUserExists = users.some(user => user.email === email);

        if (isUserExists) {
            alert('Bu e-posta adresi zaten kayıtlı!');
            return;
        }

        // Yeni kullanıcı verisini JSON objesi yapısında diziye ekle
        users.push({
            email: email,
            password: password // Not: Gerçek projelerde burası backend'de şifrelenmelidir.
        });

        // Güncel listeyi string'e (JSON) çevirip lokal veri tabanına yaz
        localStorage.setItem('webUsers', JSON.stringify(users));

        alert('Başarıyla kaydoldunuz! Şimdi giriş yapabilirsiniz.');
        registerForm.reset();
        
        // Kayıt başarılıysa modal penceresini kapat (varsa)
        if (modal) modal.style.display = "none";
        
        window.location.href = "girisyap.html"; // Kayıt olduktan sonra giriş sayfasına yönlendir
    });
}

// İLETİŞİM FORMU (demo: mesaj hiçbir yere gönderilmez)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Teşekkürler! Bu bir demo sitedir, mesajınız gönderilmedi.');
        contactForm.reset();
    });
}

// 2. GİRİŞ YAPMA ENTEGRASYONU
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;

        // Kayıtlı kullanıcı listesini çek ve JSON'dan JavaScript nesnesine dönüştür
        let users = JSON.parse(localStorage.getItem('webUsers')) || [];

        // E-posta ve şifre eşleşmesini kontrol et
        const matchedUser = users.find(user => user.email === email && user.password === password);

        if (matchedUser) {
            alert('Giriş başarılı! Hoş geldiniz.');
            loginForm.reset();
            
            // İleride kullanmak üzere aktif giriş yapan kullanıcıyı session'da tutabilirsiniz:
            sessionStorage.setItem('currentUser', JSON.stringify({ email: matchedUser.email }));
            
            // Giriş sonrası modalı kapatmak isterseniz:
            if (modal) modal.style.display = "none";
            
            window.location.href = "index.html"; // Giriş yaptıktan sonra anasayfaya yönlendir
        } else {
            alert('Hatalı e-posta veya şifre girdiniz!');
        }
    });
}

// =================================================================
// --- OTURUM KONTROLÜ (Giriş Yapmış Kullanıcıyı Sağ Üstte Gösterme) ---
// =================================================================
document.addEventListener('DOMContentLoaded', () => {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const authSections = document.querySelectorAll('.auth-section');

    if (currentUser && authSections.length > 0) {
        // E-postanın '@' işaretinden önceki kısmını kullanıcı adı olarak al (örn: ornek@example.com → ornek)
        const username = currentUser.email.split('@')[0];

        authSections.forEach(section => {
            section.innerHTML = `
                <div class="user-greeting"><i class="fas fa-user-circle"></i> Hoş geldin, ${username}</div>
                <a href="#" class="btn-login logout-btn">Çıkış Yap</a>
            `;
        });

        // Çıkış yapma (Logout) işlemi
        document.querySelectorAll('.logout-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                sessionStorage.removeItem('currentUser'); // Oturumu temizle
                window.location.href = 'index.html'; // Çıkış yapınca anasayfaya at
            });
        });
    }
});