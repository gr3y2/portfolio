// Scroll Animation Setup
const animateOnScroll = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  };
  
  const observer = new IntersectionObserver(animateOnScroll, {
    threshold: 0.1
  });
  
  // Apply animation to all .animate elements
  document.querySelectorAll(".animate").forEach(el => observer.observe(el));
  
  // Smooth scroll for nav links
  document.querySelectorAll("nav a, .cta-button").forEach(link => {
    link.addEventListener("click", e => {
      const href = link.getAttribute("href");
      if (href.startsWith("#")) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });
  
  // Contact Form Validation
  const form = document.querySelector("form");
  const nameInput = document.querySelector("input[name='name']");
  const emailInput = document.querySelector("input[name='email']");
  const messageInput = document.querySelector("textarea");
  
  form.addEventListener("submit", function (e) {
    e.preventDefault();
  
    let isValid = true;
  
    if (nameInput.value.trim() === "") {
      alert("Please enter your name.");
      isValid = false;
    }
  
    if (!validateEmail(emailInput.value.trim())) {
      alert("Please enter a valid email address.");
      isValid = false;
    }
  
    if (messageInput.value.trim() === "") {
      alert("Please enter a message.");
      isValid = false;
    }
  
    if (isValid) {
      alert("Message sent successfully!");
      form.reset();
    }
  });
  
  function validateEmail(email) {
    const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    return pattern.test(email);
  }
  