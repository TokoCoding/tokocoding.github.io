(() => {
  "use strict";

  const modal = document.createElement("dialog");
  modal.className = "im-modal";
  modal.setAttribute("aria-label", "Image preview");
  modal.innerHTML = `
    <img class="im-modal-image" alt="">
    <button type="button" class="im-modal-close" aria-label="Close">
      <i class="bi bi-x-lg" aria-hidden="true"></i>
    </button>
  `;
  document.body.append(modal);

  const modalImage = modal.querySelector(".im-modal-image");

  const openModal = (image) => {
    modalImage.src = image.currentSrc || image.src;
    modalImage.alt = image.alt;
    document.documentElement.classList.add("im-locked");
    modal.showModal();
  };

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-image-modal]");
    if (!trigger) return;
    const image = trigger.closest(".im-frame").querySelector("img");
    openModal(image);
  });

  modal.addEventListener("click", (event) => {
    if (event.target !== modalImage) modal.close();
  });

  modal.addEventListener("close", () => {
    document.documentElement.classList.remove("im-locked");
    modalImage.removeAttribute("src");
  });
})();
