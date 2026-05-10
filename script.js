const images = document.querySelectorAll(".photo-gallery .column .photo img");

const lightbox = document.getElementById("lightbox");
const lightboximage = document.getElementById("lightbox-img");

const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

function showImage() {
  lightboximage.src = images[currentIndex].src;
}

let currentIndex = 0;
images.forEach((images, index) => {
  images.addEventListener("click", () => {
    currentIndex = index;
    showImage();
    lightbox.style.display = "flex";
  });
});

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex >= images.length) {
    currentIndex = 0;
  }
  showImage();
});

prevBtn.addEventListener("click", () => {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }
  showImage();
});
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});
