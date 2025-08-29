
  document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll(".section, .apartment-card, header, nav, footer");

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    }, { threshold: 0.2 });

    elements.forEach(el => {
      el.classList.add("fade-in");
      observer.observe(el);
    });
  });


    function validateForm(event) {
      event.preventDefault();
      const name = document.forms["contactForm"]["name"].value;
      const email = document.forms["contactForm"]["email"].value;
      const message = document.forms["contactForm"]["message"].value;
      if (name === "" || email === "" || message === "") {
        alert("All fields must be filled out.");
        return false;
      }
      if (!email.includes("@")) {
        alert("Please enter a valid email.");
        return false;
      }
      alert("Form submitted successfully!");
      document.forms["contactForm"].submit();
    }