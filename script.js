
// Small progressive enhancements. Edit the content in index.html to personalize the site.
document.getElementById("year").textContent = new Date().getFullYear();

// Keep in-page navigation smooth and close to the sticky header.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") {
      event.preventDefault();
      return;
    }

    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
      history.replaceState(null, "", targetId);
    }
  });
});

// Avoid dead project-card links until real project URLs are added.
document.querySelectorAll(".project-card").forEach((card) => {
  if (card.getAttribute("href") === "#") {
    card.addEventListener("click", (event) => event.preventDefault());
  }
});
