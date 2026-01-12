let allLinks = document.querySelectorAll(".header ul a");
let drop = document.querySelector(".dropdown");
let icon = document.querySelector(".icon");
let spa = document.querySelector(".spa");
let i = document.querySelector(".scroll-to-top i");
const year = document.querySelector(".year");
const currentYear = new Date().getFullYear();

function scrollToSomeWhere(element) {
  element.forEach((ele) => {
    ele.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelector(e.target.dataset.section).scrollIntoView({
        behavior: "smooth",
      });
    });
  });
}
scrollToSomeWhere(allLinks);

// Open Nav
icon.addEventListener("click", (e) => {
  e.stopPropagation();
  drop.classList.toggle("open");
  spa.classList.toggle("wid");
});

// Close Nav
document.addEventListener("click", () => {
  drop.classList.remove("open");
  spa.classList.remove("wid");
});

// Scroll To Top Button
window.onscroll = function () {
  if (scrollY >= 600) {
    i.style.cssText = `
    right: 20px; opacity: 1;
    `;
  } else {
    i.style.cssText = `
    right: -40px;
    opacity: 0;
    `;
  }
};
i.onclick = function () {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
};

// Set Current Year
year.textContent = currentYear;
