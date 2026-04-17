document.addEventListener("DOMContentLoaded", () => {
  const lyricsBody = document.querySelector(".lyrics-body");

  if (lyricsBody) {
    lyricsBody.addEventListener("click", (event) => {
      const target = event.target;
      const annotationKey = target.dataset.annotation;

      if (annotationKey) {
        // Close any currently open tooltips
        const openTooltips = lyricsBody.querySelectorAll(".tooltip.show");
        openTooltips.forEach((tt) => tt.classList.remove("show"));

        // Check if there's already a tooltip for this element
        let tooltip = target.querySelector(".tooltip");

        if (!tooltip) {
          // Create and append the tooltip if it doesn't exist
          const tooltipText = annotations[annotationKey];
          if (!tooltipText) return;

          tooltip = document.createElement("span");
          tooltip.classList.add("tooltip");

          if (tooltipText.startsWith("http")) {
            const link = document.createElement("a");
            link.href = tooltipText;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "View Reference";
            tooltip.appendChild(link);
          } else {
            tooltip.textContent = tooltipText;
          }

          target.appendChild(tooltip);
        }

        // Show the tooltip
        setTimeout(() => tooltip.classList.add("show"), 10);
      } else if (!event.target.closest(".tooltip")) {
        // If the click is outside an annotation or a tooltip, close all tooltips
        const openTooltips = lyricsBody.querySelectorAll(".tooltip.show");
        openTooltips.forEach((tt) => tt.classList.remove("show"));
      }
    });
  }
});
