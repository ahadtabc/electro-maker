/*
======================================================================
   Product Carousel Logic
======================================================================
*/
document.addEventListener("DOMContentLoaded", function () {
    const track = document.querySelector('.product-track'); 
    const prevBtn = document.getElementById('carouselPrevBtn');
    const nextBtn = document.getElementById('carouselNextBtn');

    if (track && prevBtn && nextBtn) {
        const firstCard = track.firstElementChild;
        let cardWidth = firstCard ? firstCard.offsetWidth + 16 : 276; 
        let scrollPosition = 0;

        nextBtn.addEventListener('click', () => {
            const maxScroll = track.scrollWidth - track.clientWidth;
            
            if (scrollPosition < maxScroll) {
                scrollPosition += cardWidth;
                
                if (scrollPosition > maxScroll) {
                    scrollPosition = maxScroll;
                }
                
                track.style.transform = `translateX(-${scrollPosition}px)`;
            }
        });

        prevBtn.addEventListener('click', () => {
            if (scrollPosition > 0) {
                scrollPosition -= cardWidth;
                
                if (scrollPosition < 0) {
                    scrollPosition = 0;
                }
                
                track.style.transform = `translateX(-${scrollPosition}px)`;
            }
        });
    }
});
