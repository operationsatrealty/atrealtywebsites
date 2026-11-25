/**
 * Shared site chrome: header (with the Locations dropdown), mobile nav and footer.
 * Every page — the homepage template, sold, blog and the content pages — renders
 * its navigation from here, so a menu change only needs making once.
 */

export const PHONE_SAM = { href: "tel:+642102269245", label: "021 0226 9245" };

// `key` marks the active item; `children` makes a dropdown.
const NAV = [
  { key: "about", label: "About", href: "/#about" },
  {
    key: "locations",
    label: "Locations",
    children: [
      { key: "wattle-downs", label: "Wattle Downs", href: "/wattle-downs" },
      { key: "south-auckland", label: "South Auckland", href: "/south-auckland" },
    ],
  },
  { key: "listings", label: "For Sale", href: "/#listings" },
  { key: "sold", label: "Sold", href: "/sold" },
  { key: "testimonials", label: "Testimonials", href: "/testimonials" },
  { key: "blog", label: "Blog", href: "/blog" },
];

const isActive = (item, active) =>
  item.key === active || (item.children ?? []).some((c) => c.key === active);

const cls = (on, extra = "") => {
  const c = [extra, on ? "active" : ""].filter(Boolean).join(" ");
  return c ? ` class="${c}"` : "";
};

const aria = (on) => (on ? ' aria-current="page"' : "");

/**
 * @param {object} o
 * @param {string} [o.active]  key of the current page
 * @param {string} [o.logoSrc] path to the Ray White logo (relative on the homepage)
 * @param {boolean} [o.overHero] homepage: start transparent over the hero image
 */
export function siteHeader({ active = "", logoSrc = "/assets/raywhite-logo.png", overHero = false } = {}) {
  const items = NAV.map((item) => {
    if (!item.children) {
      return `<a href="${item.href}"${cls(item.key === active)}${aria(item.key === active)}>${item.label}</a>`;
    }
    const links = item.children
      .map((c) => `<a href="${c.href}"${cls(c.key === active)}${aria(c.key === active)}>${c.label}</a>`)
      .join("\n          ");
    return `<div class="nav-dd${isActive(item, active) ? " active" : ""}">
        <button type="button" class="nav-dd__btn" aria-expanded="false" aria-haspopup="true">${item.label}<svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>
        <div class="nav-dd__menu">
          ${links}
        </div>
      </div>`;
  }).join("\n      ");

  return `<a id="top"></a>

${mobileNav(active)}

<header class="site-header${overHero ? "" : " scrolled"}" id="header">
  <div class="wrap">
    <a href="/" class="brand" aria-label="Sam Steel &amp; Brett Norris, Ray White Manurewa">
      <img class="brand-logo" src="${logoSrc}" alt="Ray White">
      <span class="brand-txt">
        <span class="name">Sam Steel &amp; Brett Norris</span>
        <span class="sub">Ray White Manurewa</span>
      </span>
    </a>
    <nav class="nav" aria-label="Primary">
      ${items}
      <a href="/#contact" class="nav-cta">Get in Touch</a>
    </nav>
    <button class="burger" id="burger" aria-label="Open menu"><span></span><span></span><span></span></button>
  </div>
</header>`;
}

function mobileNav(active) {
  const rows = [`<a href="/">Home</a>`];
  for (const item of NAV) {
    if (!item.children) {
      rows.push(`<a href="${item.href}"${cls(item.key === active)}>${item.label}</a>`);
      continue;
    }
    rows.push(
      `<div class="mnav__group"><span class="mnav__label">${item.label}</span>` +
        item.children.map((c) => `<a href="${c.href}"${cls(c.key === active)}>${c.label}</a>`).join("") +
        `</div>`
    );
  }
  rows.push(`<a href="/#contact">Contact</a>`);
  rows.push(`<a href="${PHONE_SAM.href}" class="mnav__phone">${PHONE_SAM.label}</a>`);
  return `<nav class="mnav" id="mnav" aria-label="Mobile">
  <button class="mnav__close" id="mclose" aria-label="Close menu">&times;</button>
  ${rows.join("\n  ")}
</nav>`;
}

export function siteFooter() {
  return `<footer class="footer">
  <div class="wrap">
    <p>&copy; <span id="year">2026</span> Sam Steel &amp; Brett Norris, Ray White Manurewa. All rights reserved.</p>
    <nav>
      <a href="/">Home</a>
      <a href="/wattle-downs">Wattle Downs</a>
      <a href="/south-auckland">South Auckland</a>
      <a href="/sold">Sold</a>
      <a href="/testimonials">Testimonials</a>
      <a href="/blog">Blog</a>
      <a href="/#contact">Contact</a>
    </nav>
  </div>
</footer>`;
}
