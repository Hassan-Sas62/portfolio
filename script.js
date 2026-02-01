// ------------ Scroll Reveal ------------
ScrollReveal().reveal('.home-text', { delay: 200, origin: 'bottom', distance: '50px', duration: 1000 });
ScrollReveal().reveal('.about-text, .about-img', { delay: 200, origin: 'bottom', distance: '50px', duration: 1000 });
ScrollReveal().reveal('.skill-box, .box, .row', { delay: 200, origin: 'bottom', distance: '50px', duration: 1000 });
ScrollReveal().reveal('.contact-text', { delay: 200, origin: 'bottom', distance: '50px', duration: 1000 });

// ------------ Bouton scroll top ------------
let topBtn = document.querySelector('.top');

window.addEventListener('scroll', function() {
    if(window.scrollY > 300){
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener('click', function(e){
    e.preventDefault();
    window.scrollTo({top: 0, behavior: 'smooth'});
});

