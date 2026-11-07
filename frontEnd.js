const siteFooter = document.querySelector(".site-footer");
if (siteFooter) {
	siteFooter.innerHTML = `
		<div class="social-links">
			<a href="#" class="social-link" aria-label="Dots and Dazzle on TikTok">
				<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
					<path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9a7.3 7.3 0 0 0 4.3 1.4V7.3a4.3 4.3 0 0 1-3.2-1.5z"/>
				</svg>
			</a>
			<a href="#" class="social-link" aria-label="Dots and Dazzle on Instagram">
				<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
					<rect x="3" y="3" width="18" height="18" rx="5"/>
					<circle cx="12" cy="12" r="4"/>
					<circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
				</svg>
			</a>
		</div>
		<small>&copy; ${new Date().getFullYear()} Dots and Dazzle</small>
	`;
}

const siteHeader = document.querySelector(".site-header");
const heroNav = document.getElementById("heroNav");
if (siteHeader) {
	const navPages = [
		["index.html", "Home"],
		["my-story.html", "My Story"],
		["view-designs.html", "View Designs"],
		["seasonal-designs.html", "Seasonal Designs"],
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

	const current = location.pathname.split("/").pop() || "index.html";
	nav.querySelectorAll("a").forEach((a) => {
		if (a.getAttribute("href") === current) {
			a.setAttribute("aria-current", "page");
		}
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
