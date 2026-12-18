// スライドの右側に、今どのスライドを見ているか分かるドットを表示する

const slides = document.querySelectorAll(".slide");
const nav = document.getElementById("slideNav");

slides.forEach((slide, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.setAttribute("aria-label", `スライド${index + 1}へ移動`);
  dot.addEventListener("click", () => {
    slide.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  nav.appendChild(dot);
});

const dots = nav.querySelectorAll("button");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const index = Array.from(slides).indexOf(entry.target);
        dots.forEach((dot) => dot.classList.remove("active"));
        dots[index].classList.add("active");
      }
    });
  },
  { threshold: 0.5 }
);

slides.forEach((slide) => observer.observe(slide));
