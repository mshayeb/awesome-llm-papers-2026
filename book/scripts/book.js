document.addEventListener("DOMContentLoaded", () => {
  const printBtn = document.getElementById("btn-print-pdf");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  const links = Array.from(document.querySelectorAll(".toc-list a"));
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${id}`));
          }
        });
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
});
