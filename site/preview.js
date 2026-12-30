for (const preview of document.querySelectorAll(".preview")) {
  const frame = preview.querySelector("iframe");
  const buttons = preview.querySelectorAll("[data-width]");

  let previousWidth = 0;

  function resizeFrame() {
    const doc = frame.contentDocument;

    if (!doc?.body) return;

    frame.style.height = "1px";

    const height = Math.max(
      doc.body.scrollHeight,
      doc.documentElement.scrollHeight,
    );

    frame.style.height = `${height}px`;
  }

  frame.addEventListener("load", resizeFrame);

  for (const button of buttons) {
    button.addEventListener("click", () => {
      preview.dataset.width = button.dataset.width;

      for (const item of buttons) {
        item.setAttribute(
          "aria-pressed",
          String(item === button),
        );
      }

      requestAnimationFrame(resizeFrame);
    });
  }

  const observer = new ResizeObserver(() => {
    const width = frame.getBoundingClientRect().width;

    if (width !== previousWidth) {
      previousWidth = width;
      resizeFrame();
    }
  });

  observer.observe(frame);
}