
document.addEventListener("DOMContentLoaded", async () => {
  // Load the shared navigation
  try {
    const response = await fetch("nav.html");

    if (!response.ok) {
      throw new Error("Could not load navigation");
    }

    const navHTML = await response.text();
    const mountPoint =
      document.querySelector("#site-header") ||
      document.querySelector("header");

    if (mountPoint) {
      mountPoint.outerHTML = navHTML;
    }
  } catch (error) {
    console.error("Navigation loading failed:", error);
  }

  // Automatically update the footer year
  const yearElement = document.querySelector("[data-current-year]");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Smooth scrolling for internal navigation links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
          ? "auto"
          : "smooth",
        block: "start",
      });

      history.replaceState(null, "", targetId);
    });
  });

  // Matcha's Most Wanted carousel controls
  const mostWantedTrack = document.querySelector("#most-wanted-track");
  const mostWantedPrev = document.querySelector("#most-wanted-prev");
  const mostWantedNext = document.querySelector("#most-wanted-next");

  if (mostWantedTrack && mostWantedPrev && mostWantedNext) {
    const scrollCarousel = (direction) => {
      const firstCard = mostWantedTrack.querySelector(".most-wanted-card");

      if (!firstCard) return;

      const trackStyles = window.getComputedStyle(mostWantedTrack);
      const gap = parseFloat(trackStyles.columnGap) || 0;
      const distance = firstCard.getBoundingClientRect().width + gap;

      mostWantedTrack.scrollBy({
        left: direction * distance,
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
          ? "auto"
          : "smooth",
      });
    };

    mostWantedPrev.addEventListener("click", () => {
      scrollCarousel(-1);
    });

    mostWantedNext.addEventListener("click", () => {
      scrollCarousel(1);
    });
  }
});
