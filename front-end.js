const yearTarget = document.getElementById("year");
if (yearTarget) {
	yearTarget.textContent = String(new Date().getFullYear());
}

const siteHeader = document.querySelector(".site-header");
const heroNav = document.getElementById("heroNav");
if (siteHeader) {
	const navPages = [
		["index.html", "Home"],
		["myStory.html", "My Story"],
		["viewDesigns.html", "View Designs"],
		["seasonalDesigns.html", "Seasonal Designs"],
		["buildYourOwn.html", "Build Your Own"],
		["charityInfo.html", "Charities We Support"],
	];

	const nav = document.createElement("nav");
	nav.className = "site-nav";
	nav.setAttribute("aria-label", "Main");

	navPages.forEach(([href, label]) => {
		const link = document.createElement("a");
		link.href = href;
		link.textContent = label;
		nav.appendChild(link);
	});

	(heroNav || siteHeader).appendChild(nav);
}

const categorySelect = document.getElementById("options");
if (categorySelect) {
	categorySelect.addEventListener("change", () => {
		window.location.href = categorySelect.value;
	});
}

const logoImg = document.querySelector(".logo");
if (logoImg) {
	logoImg.addEventListener("error", () => {
		logoImg.style.display = "none";

		const fallback = document.createElement("span");
		fallback.textContent = "Dots and Dazzle";
		fallback.style.fontSize = "1.4rem";
		fallback.style.fontWeight = "700";

		const link = document.querySelector(".logo-link");
		if (link) {
			link.appendChild(fallback);
		}
	});
}
