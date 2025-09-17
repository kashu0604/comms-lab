// used chatgpt to add sound player 
document.addEventListener("DOMContentLoaded", () => {
  const violin = document.getElementById("violin-icon");
  const violinSound = document.getElementById("violin-sound");

  violin.addEventListener("click", () => {
    // toggle sound
    if (violinSound.paused) {
      violinSound.play();
    } else {
      violinSound.pause();
    }
    // used chatgpt to add note and control its positioning on pause and play 

    // create a note
    const note = document.createElement("div");
    note.classList.add("note");
    note.textContent = "🎵";

    // position note at violin
    note.style.left = "50%";
    note.style.bottom = "0";
    note.style.transform = "translateX(-50%)";

    violin.parentElement.appendChild(note);

    // remove after animation
    setTimeout(() => note.remove(), 3000);
  });
});

const images = [
  'mb1.JPG',
  'mb2.JPG',
  'mb3.JPG',
  'mb4.JPG',
  'mb5.JPG',
  'mb6.JPG',
  'mb7.JPG'
];
let currentIndex = 0;
// function to update image in carousel-image
function showImage(index) {
  const img = document.getElementById('carousel-image'); // get img in carousel box
  img.src = images[index];  // updates img src to new image index being passed to function
}

// increments index by 1 to move to next image, and loops back to first image once index reaches last index in list
function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex); // updates image being displayed to show new image based on updated index
}

// decrements index by 1 to move to prev image, and loops back to last image once index reaches first index in list
function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);  // updates image being displayed to show new image based on updated index
} 
