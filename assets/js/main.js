// offcanvas menu functionality
const openBtn = document.getElementById("openCanvas");
const closeBtn = document.getElementById("closeCanvas");
const offcanvas = document.getElementById("offcanvas");
const overlay = document.getElementById("overlay");

function openOffcanvas() {
	offcanvas.classList.remove("-translate-x-full");
	overlay.classList.remove("hidden");
	document.body.classList.add("overflow-hidden");
}

function closeOffcanvas() {
	offcanvas.classList.add("-translate-x-full");
	overlay.classList.add("hidden");
	document.body.classList.remove("overflow-hidden");
}

openBtn.addEventListener("click", openOffcanvas);
closeBtn.addEventListener("click", closeOffcanvas);
overlay.addEventListener("click", closeOffcanvas);

document.addEventListener("keydown", (e) => {
	if (e.key === "Escape") closeOffcanvas();
});

// header search Toggle functionality
const wrapper = document.getElementById("searchWrapper");
const toggleBtn = document.getElementById("searchToggle");
const input = document.getElementById("searchInput");

toggleBtn.addEventListener("click", (e) => {
	e.stopPropagation();

	input.classList.toggle("w-[180px]");
	input.classList.toggle("opacity-100");
	input.classList.toggle("pointer-events-auto");

	if (input.classList.contains("w-[180px]")) {
		input.focus();
	}
});

// outside click close
document.addEventListener("click", (e) => {
	if (!wrapper.contains(e.target)) {
		input.classList.remove("w-[180px]", "opacity-100", "pointer-events-auto");
	}
});

//language  menu header functionality
const langBtn = document.getElementById("langBtn");
const langMenu = document.getElementById("langMenu");
const langImg = document.getElementById("langImg");
const langText = document.getElementById("langText");

langBtn.addEventListener("click", () => {
	langMenu.classList.toggle("hidden");
});

function changeLang(text, img) {
	langText.textContent = text;
	langImg.src = img;
	langMenu.classList.add("hidden");
}

// Swiper initialization for campus slider
var swiper = new Swiper(".campusSwiper", {
	autoHeight: true,
	speed: 1000,
	spaceBetween: 20,
	navigation: {
		nextEl: ".swiper-button-next",
		prevEl: ".swiper-button-prev",
	},
	// 🟢 Autoplay
	autoplay: {
		delay: 2000,
		disableOnInteraction: false,
	},
});
