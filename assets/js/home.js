"use strict";
(() => {
  const announcement = document.querySelector("#rr-icra-announcement");
  if (announcement && typeof announcement.showModal === "function") {
    announcement.querySelectorAll("[data-announcement-close]").forEach((button) => {
      button.addEventListener("click", () => announcement.close());
    });
    announcement.showModal();
  }
  const region = document.querySelector("#rr-timeline");
  const controls = document.querySelector(".rr-history-controls");
  if (!region || !controls) return;
  const previous = controls.querySelector("[data-timeline-prev]");
  const next = controls.querySelector("[data-timeline-next]");
  const update = () => {
    previous.disabled = region.scrollLeft <= 2;
    next.disabled = region.scrollLeft + region.clientWidth >= region.scrollWidth - 2;
  };
  controls.hidden = false;
  const scroll = (direction) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    region.scrollBy({left: direction * Math.max(248, region.clientWidth * 0.75), behavior: reduced ? "auto" : "smooth"});
  };
  previous.addEventListener("click", () => scroll(-1));
  next.addEventListener("click", () => scroll(1));
  region.addEventListener("scroll", update, {passive: true});
  window.addEventListener("resize", update);
  update();
})();
