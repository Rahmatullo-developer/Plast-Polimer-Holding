const menuCloseBtn = document.querySelector('#menu-close-button');
const menuOpenBtn = document.querySelector('#menu-open-button');
const navLinks = document.querySelectorAll('.nav__link');

// Menu open btn
menuOpenBtn.addEventListener('click', function() {
    document.body.classList.toggle('show__mobile-menu')
})

// Menu close btn
menuCloseBtn.addEventListener('click', function() {
    menuOpenBtn.click()
})

// Navlinks clicked
navLinks.forEach(link => {
    link.addEventListener('click', function() {
       menuOpenBtn.click() 
    })
});

// Swiper Js
const swiper = new Swiper('.slider__wrapper', {
  loop: true,
  grabCursor: true,
  spaceBetween: 25,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

    // Responsive breakPoints
    breakpoints: {
        0: {
            slidesPerView: 1
        },
        768: {
            slidesPerView: 2
        },
        1024: {
            slidesPerView: 3
        },
    }
});