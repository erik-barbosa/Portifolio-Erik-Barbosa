document.addEventListener('DOMContentLoaded', function () {
    const swiper = new Swiper(".mySwiper", {
        slidesPerView: 3,
        spaceBetween: 30,
        loop: false,
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        breakpoints: {
            0: {
                slidesPerView: 1,
                spaceBetween: 16,
            },
            768: {
                slidesPerView: 2,
                spaceBetween: 24,
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 30,
            }
        }
    });

    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY >= 200) {
            header.style.background = '#191919';
        } else {
            header.style.background = 'transparent';
        }
    });
});
