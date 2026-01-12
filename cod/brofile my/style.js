// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    once: true
});

// Navbar Scroll Effect
window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        document.querySelector('.navbar').classList.add('scrolled');
    } else {
        document.querySelector('.navbar').classList.remove('scrolled');
    }
});

// Typewriter Effect
var typed = new Typed('.typewriter', {
    strings: ['Web Developer', 'Front-End Engineer', 'Creative Thinker', 'Problem Solver'],
    typeSpeed: 70,
    backSpeed: 50,
    loop: true
});

function sendToWhatsApp() {
    // 1. نجيب البيانات من الخانات
    const name = document.getElementById('userName').value;
    const email = document.getElementById('userEmail').value;
    const message = document.getElementById('userMessage').value;
    
    // 2. رقم تليفونك بالكود الدولي (مهم جداً)
    const phoneNumber = "201068061560"; 

    // 3. نجهز نص الرسالة اللي هيوصلك
    const finalMessage = `*New Inquiry from Portfolio* %0A%0A` +
                         `*Name:* ${name} %0A` +
                         `*Email:* ${email} %0A` +
                         `*Message:* ${message}`;

    // 4. نفتح رابط واتساب
    const url = `https://wa.me/${phoneNumber}?text=${finalMessage}`;
    
    // نفتح الرابط في صفحة جديدة
    window.open(url, '_blank').focus();
}