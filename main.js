// Placeholder for slider or future functionality
console.log("Portfolio page loaded");

// Example for contact form (can be improved with validation)
document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Message sent!");
});

// WORKS SECTION SLIDER
document.addEventListener("DOMContentLoaded", () => {
  let currentSlide = 0;
  const sliderTrack = document.querySelector(".slider-track");
  const slides = document.querySelectorAll(".work-set");
  const totalSlides = slides.length;

  function updateSlider() {
    const offset = -currentSlide * 100;
    sliderTrack.style.transform = `translateX(${offset}%)`;
  }

  document.querySelector(".nav-button.right").addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
  });

  document.querySelector(".nav-button.left").addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
  });
  
});


window.addEventListener("load", function () {
  const loader = document.getElementById("loading-screen");
  
  // Tunda selama 6000ms (6 detik) agar sinkron dengan progress bar
  setTimeout(() => {
    loader.style.opacity = "0";
    setTimeout(() => {
      loader.style.display = "none";
    }, 800);
  }, 5000); // <-- durasi total tampil
});


  // Optional: Dynamic typing text (jika tidak pakai CSS animation)
  const typingText = document.getElementById("typing-text");
  const text = "Loading Page....";
  let index = 0;

  function typeChar() {
    if (index < text.length) {
      typingText.innerHTML += text.charAt(index);
      index++;
      setTimeout(typeChar, 70);
    }
  }

  typeChar();

document.body.addEventListener("mousedown", () => {
  document.body.classList.add("clicked-cursor");
});
document.body.addEventListener("mouseup", () => {
  document.body.classList.remove("clicked-cursor");
});

let lastScrollTop = 0;
  const hero = document.querySelector('.hero');

  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > 100) {
      // Scroll down → sembunyikan
      hero.classList.add('scroll-hide');
    } else {
      // Scroll up → tampilkan
      hero.classList.remove('scroll-hide');
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  });

  if (window.innerWidth > 768) {
  // jalankan efek scroll hanya untuk desktop
}

 document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault(); // Mencegah reload halaman

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const mailto = `mailto:naromutajimav2@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`;

    window.location.href = mailto;
  });

  window.addEventListener("resize", () => {
  if (window.innerWidth <= 768) {
    // Ubah perilaku slider jika perlu
  }
});

if (window.innerWidth > 768) {
  // hanya jalankan efek scroll untuk desktop
}

document.addEventListener("DOMContentLoaded", () => {
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("navMenu");

    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("show");
    });
  });