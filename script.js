document.addEventListener("DOMContentLoaded", () => {
  const lyricsBody = document.querySelector(".lyrics-body");

  if (lyricsBody) {
    // Find all annotated spans
    const annotatedSpans = lyricsBody.querySelectorAll("span[data-annotation]");

    annotatedSpans.forEach((span) => {
      const annotationKey = span.dataset.annotation;
      const tooltipText = annotations[annotationKey];

      if (tooltipText) {
        // Create the tooltip element
        const tooltip = document.createElement("span");
        tooltip.classList.add("tooltip");
        tooltip.textContent = tooltipText;

        // Append the tooltip to the span
        span.appendChild(tooltip);
      }
    });
  }
});
