window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  const section1 = document.querySelector(".otter-one");
  const text1 = document.querySelector(".otter-text");
  const section2 = document.querySelector(".otter-two");
  const text2 = document.querySelector(".otter-two-text");

  // Navbar border on scroll
  if (window.scrollY > 0) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  const navbarHeight = navbar.offsetHeight;
  const windowHeight = window.innerHeight;

  // Helper function to handle sticky text animation
  const handleTextVisibility = (section, text) => {
    const rect = section.getBoundingClientRect();
    const sectionTop = rect.top;
    const sectionBottom = rect.bottom;

    const imageIsStuck = sectionTop <= navbarHeight && sectionBottom > windowHeight / 1.5;
    const leavingSection = sectionBottom <= windowHeight / 1.5;

    if (imageIsStuck) {
      text.classList.add("visible");
      text.classList.remove("hidden");
    } else if (leavingSection) {
      text.classList.add("hidden");
      text.classList.remove("visible");
    } else {
      text.classList.remove("visible", "hidden");
    }
  };

  // Apply same scroll logic to both sections
  handleTextVisibility(section1, text1);
  handleTextVisibility(section2, text2);
});
