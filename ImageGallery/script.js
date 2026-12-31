const items = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

let currentImages = [];
let currentIndex = 0;

function filterImages(category) {
    items.forEach(item => {
        if (category === "all" || item.dataset.category === category) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}

items.forEach(item => {
    item.querySelector("img").addEventListener("click", () => {
        currentImages = Array.from(document.querySelectorAll(".gallery-item"))
            .filter(element => element.style.display !== "none")
            .map(element => element.querySelector("img"));

        currentIndex = currentImages.indexOf(item.querySelector("img"));
        showImage();
        lightbox.style.display = "flex";
    });
});

function showImage() {
    lightboxImg.src = currentImages[currentIndex].src;
    lightboxImg.alt = currentImages[currentIndex].alt;
}

function changeImage(direction) {
    currentIndex = (currentIndex + direction + currentImages.length) % currentImages.length;
    showImage();
}

function closeLightbox() {
    lightbox.style.display = "none";
}

document.addEventListener("keydown", function(event) {
    if (lightbox.style.display === "flex") {
        if (event.key === "ArrowRight") changeImage(1);
        if (event.key === "ArrowLeft") changeImage(-1);
        if (event.key === "Escape") closeLightbox();
    }
});