// Get elements
const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");

const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const filterButtons = document.querySelectorAll(".filter-btn");


// Store visible gallery images
let visibleItems = [];

let currentIndex = 0;


// =========================
// UPDATE VISIBLE ITEMS
// =========================

function updateVisibleItems() {

    visibleItems = Array.from(galleryItems).filter(item => {
        return item.style.display !== "none";
    });
}


// =========================
// OPEN LIGHTBOX
// =========================

function openLightbox(index) {

    updateVisibleItems();

    currentIndex = index;

    const selectedItem = visibleItems[currentIndex];

    const image = selectedItem.querySelector("img");
    const title = selectedItem.querySelector("h3");
    const category = selectedItem.querySelector("p");

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    lightboxTitle.textContent = title.textContent;
    lightboxCategory.textContent = category.textContent;

    lightbox.classList.add("active");

    // Prevent background scrolling
    document.body.style.overflow = "hidden";
}


// =========================
// CLOSE LIGHTBOX
// =========================

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "auto";
}


// =========================
// NEXT IMAGE
// =========================

function showNext() {

    if (visibleItems.length === 0) return;

    currentIndex++;

    if (currentIndex >= visibleItems.length) {
        currentIndex = 0;
    }

    openLightbox(currentIndex);
}


// =========================
// PREVIOUS IMAGE
// =========================

function showPrevious() {

    if (visibleItems.length === 0) return;

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleItems.length - 1;
    }

    openLightbox(currentIndex);
}


// =========================
// GALLERY IMAGE CLICK
// =========================

galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        updateVisibleItems();

        const index = visibleItems.indexOf(item);

        openLightbox(index);
    });

});


// =========================
// BUTTON EVENTS
// =========================

closeBtn.addEventListener("click", closeLightbox);

nextBtn.addEventListener("click", showNext);

prevBtn.addEventListener("click", showPrevious);


// =========================
// CLOSE WHEN CLICKING OUTSIDE
// =========================

lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


// =========================
// KEYBOARD NAVIGATION
// =========================

document.addEventListener("keydown", function(event) {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "ArrowRight") {
        showNext();
    }

    if (event.key === "ArrowLeft") {
        showPrevious();
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

});


// =========================
// CATEGORY FILTER
// =========================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active class
        button.classList.add("active");

        const filter = button.getAttribute("data-filter");

        galleryItems.forEach(item => {

            const category = item.getAttribute("data-category");

            if (filter === "all" || category === filter) {

                item.style.display = "block";

            } else {

                item.style.display = "none";

            }

        });

        updateVisibleItems();

    });

});


// Initial update
updateVisibleItems();
