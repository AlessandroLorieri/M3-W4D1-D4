document.getElementById("searchIcon").addEventListener("click", () => {
    document.getElementById("searchInput").classList.toggle("d-none");
    document.getElementById("searchInput").focus();
});


document.getElementById("searchIconMobile").addEventListener("click", () => {
    document.getElementById("searchInputMobile").classList.toggle("d-none");
    document.getElementById("searchInputMobile").focus();
});

const swiper = new Swiper(".mySwiper", {
    slidesPerView: "auto",
    spaceBetween: 1,
    grabCursor: true, 
    freeMode: true,  
    breakpoints: {
        1200: { slidesPerView: 6 },
        990: { slidesPerView: 6}, 
        768: { slidesPerView: 4 }, 
        480: { slidesPerView: 2 }  
    }
});
