import gsap from "gsap";

const cards = document.querySelectorAll(".cards li");
const cardCount = cards.length;
let currentIndex = 0;
const autoScrollDelay = 1000; // 1 second

// Update card positions and classes based on currentIndex
function updateCardPositions() {
  cards.forEach((card, index) => {
    card.classList.remove("active", "prev-1", "prev-2", "next-1", "next-2");

    // Calculate relative position from center
    let relativePos = index - currentIndex;

    // Handle wrapping
    if (relativePos > cardCount / 2) {
      relativePos -= cardCount;
    } else if (relativePos < -cardCount / 2) {
      relativePos += cardCount;
    }

    // Apply position classes
    switch (relativePos) {
      case -2:
        card.classList.add("prev-2");
        break;
      case -1:
        card.classList.add("prev-1");
        break;
      case 0:
        card.classList.add("active");
        break;
      case 1:
        card.classList.add("next-1");
        break;
      case 2:
        card.classList.add("next-2");
        break;
    }

    // Calculate horizontal positioning
    const horizontalOffset = relativePos * 140; // Card width + gap
    gsap.to(card, {
      x: horizontalOffset,
      duration: 0.5,
      ease: "power2.inOut",
    });
  });
}

// Navigate to next card
function nextCard() {
  stopAutoScroll();
  currentIndex = (currentIndex + 1) % cardCount;
  updateCardPositions();
  startAutoScroll();
}

// Navigate to previous card
function prevCard() {
  stopAutoScroll();
  currentIndex = (currentIndex - 1 + cardCount) % cardCount;
  updateCardPositions();
  startAutoScroll();
}

// Auto-scroll functionality
let autoScrollInterval;

function startAutoScroll() {
  autoScrollInterval = setInterval(() => {
    currentIndex = (currentIndex + 1) % cardCount;
    updateCardPositions();
  }, autoScrollDelay);
}

function stopAutoScroll() {
  clearInterval(autoScrollInterval);
}

// Event listeners
document.querySelector(".next").addEventListener("click", nextCard);
document.querySelector(".prev").addEventListener("click", prevCard);

// Initialize
updateCardPositions();
startAutoScroll();
