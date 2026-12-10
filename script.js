document.addEventListener("DOMContentLoaded", () => {
  // 1. Scroll reveal animations
  const revealElements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -30px 0px",
    }
  );

  revealElements.forEach((el) => observer.observe(el));

  // 2. Editor toolbar icon active state
  const toolButtons = document.querySelectorAll(".tool-icon");
  const editorStatus = document.getElementById("editorStatus");

  const toolMessages = [
    "Select mode active — Everything starts with an idea.",
    "Layout grid snapped — Responsive columns ready.",
    "Typography selected — Inter & JetBrains Mono active.",
    "Components ready — Reusable blocks synced.",
  ];

  toolButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      toolButtons.forEach((item) => item.classList.remove("active"));
      btn.classList.add("active");
      if (editorStatus && toolMessages[index]) {
        editorStatus.textContent = toolMessages[index];
      }
    });
  });

  // 3. Preview & Publish buttons inside editor mockup
  const previewBtn = document.getElementById("previewBtn");
  const publishBtn = document.getElementById("publishBtn");
  const editorCanvas = document.getElementById("editorCanvas");

  if (previewBtn && editorCanvas) {
    previewBtn.addEventListener("click", () => {
      const isPreview = editorCanvas.classList.toggle("preview-mode");
      previewBtn.textContent = isPreview ? "Edit" : "Preview";
      if (editorStatus) {
        editorStatus.textContent = isPreview
          ? "Live preview mode enabled."
          : "Everything starts with an idea.";
      }
    });
  }

  if (publishBtn && editorStatus) {
    publishBtn.addEventListener("click", () => {
      const originalText = publishBtn.textContent;
      publishBtn.textContent = "Published ✓";
      editorStatus.textContent = "Homepage published successfully.";

      setTimeout(() => {
        publishBtn.textContent = originalText;
      }, 1800);
    });
  }

  // 4. Pricing plan selection feedback
  const planButtons = document.querySelectorAll(".select-plan-btn");

  planButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const planName = button.getAttribute("data-plan") || "Selected";
      const prevText = button.textContent;
      button.textContent = `${planName} selected ✓`;

      setTimeout(() => {
        button.textContent = prevText;
      }, 1600);
    });
  });
});