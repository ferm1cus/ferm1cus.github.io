document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".prose img").forEach((img) => {
    if (img.closest("a")) return;

    const link = document.createElement("a");
    link.href = img.currentSrc || img.src;
    img.parentNode.insertBefore(link, img);
    link.appendChild(img);
  });

  baguetteBox.run("article.prose");
});