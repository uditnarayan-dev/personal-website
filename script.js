// Scroll Spy Logic (Highlight active nav)
window.addEventListener("scroll", () => {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-links li a");
  
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      if (pageYOffset >= sectionTop) {
        current = section.getAttribute("id");
      }
    });
  
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href").includes(current)) {
        link.classList.add("active");
      }
    });
  });
  
  // ✅ Typing Animation Code (moved outside)

  const typingElement = document.getElementById("typing");
  const phrases = [
    "Future DevOps Pro 🚀",
    "Cloud Enthusiast ☁️",
    "CI/CD Builder 🛠️",
    "Linux & Docker Fan 🐧🐳"
  ];
  
  let index = 0;
  let charIndex = 0;
  let isDeleting = false;
  let isPaused = false;
  
  function type() {
    const currentPhrase = phrases[index];
  
    if (isPaused) {
      return; // If paused, skip this cycle
    }
  
    if (isDeleting) {
      charIndex--;
      typingElement.textContent = currentPhrase.substring(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        index = (index + 1) % phrases.length;
      }
    } else {
      charIndex++;
      typingElement.textContent = currentPhrase.substring(0, charIndex);
      if (charIndex === currentPhrase.length) {
        // Pause before deleting
        isPaused = true;
        setTimeout(() => {
          isPaused = false;
          isDeleting = true;
          type(); // Resume immediately after pause
        }, 2000); // 2-second pause
        return;
      }
    }
  
    setTimeout(type, isDeleting ? 50 : 120);
  }
  
  type();
  

  // Start the animation
  