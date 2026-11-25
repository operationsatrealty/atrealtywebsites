/**
 * Content pages: /wattle-downs, /south-auckland, /testimonials,
 * /appraisal and /appraisal/wattle-downs.
 *
 * Copy lives in this file (from the "SAM WEBSITE" brief, Nov 2026).
 * Community photos live in assets/community/ and are optimised at build time.
 */

import fs from "node:fs/promises";
import path from "node:path";
import { siteHeader, siteFooter } from "./layout.mjs";

const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const STARS = `<div class="stars" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>`;

const REVIEW_URLS = {
  google: "https://www.google.com/search?q=Sam+Steel+Brett+Norris+Ray+White+Manurewa+reviews",
  rma: "https://www.ratemyagent.co.nz/real-estate-agent/sam-steel-abn6e/reviews",
};

/* ------------------------------------------------------------------ */
/* shared copy                                                         */
/* ------------------------------------------------------------------ */

const reasons = (market) => [
  ["Communication you can count on", "You're never left wondering what's happening. We keep you informed at every stage, provide regular feedback after open homes and viewings, and are always available when you need us."],
  ["Honest advice you can trust", "We believe in transparency from day one. From accurate market appraisals to honest feedback and clear expectations, our advice is always focused on your best interests."],
  ["Local knowledge that makes a difference", `We know the ${market} market. Our understanding of local suburbs, buyer demand and property values allows us to position your home strategically and confidently.`],
  ["Experience that delivers", "With over 40 years of combined real estate experience, we bring proven strategies, strong negotiation skills and the knowledge needed to navigate the market and achieve the best possible result."],
  ["A smoother, stress-free experience", "Selling can be overwhelming. We take pride in making the process straightforward, managing the details, guiding you through every decision and taking the pressure off wherever possible."],
  ["We go above and beyond", "Our clients consistently describe us as professional, approachable, reliable and hardworking. We don't believe in simply listing your property, we believe in going the extra mile to get the job done right."],
];

const HIGHLIGHTS = [
  "Exceptional communication and regular updates",
  "Honest advice and realistic market expectations",
  "Outstanding local knowledge",
  "Professionalism and genuine dedication",
  "Strong negotiation and excellent sale outcomes",
  "A seamless and stress-free selling experience",
];

const WD_QUALITIES = [
  ["Clear communication &amp; honesty", "Sam and Brett set realistic appraisals from day one and guide clients transparently through every stage of the campaign."],
  ["Stress-free support", "They take on the heavy lifting, such as organising contractors for pre-sale prep for time-poor sellers. Clients also praise their ability to seamlessly run campaigns, manage multi-offer scenarios, and secure great results even in changing markets."],
  ["Local market expertise", "Recognised by clients as a top specialist in Wattle Downs, Manurewa and surrounding South Auckland neighbourhoods."],
];

const TESTIMONIALS = [
  {
    title: "A personalised, professional and skilled duo",
    quote: "When it came time to sell my property in Wattle Downs, engaging Sam & Brett was an easy decision. To put it simply, I didn't consider any other agents or agencies. These two know Wattle Downs like the back of their hands, and that local knowledge shines through in everything they do.",
    who: "Brandon McCorkindale",
    where: "10 Bluewater Place, Wattle Downs",
  },
  { title: "Honesty & communication", quote: "Sam and Brett were a pleasure to deal with, they weren't pushy. They showed a great deal of knowledge about the local market and gave honest feedback.", who: "Diane & Roy Bull" },
  { title: "Achieving multiple offers", quote: "Sam & Brett provided outstanding service and succeeded in securing multiple offers in a highly challenging market. They took the time to listen to our needs and provided us with in-depth market knowledge and valuable advice.", who: "Vendor review", where: "3 Kimptonfields Court, Wattle Downs" },
  { title: "Professionalism & support", quote: "We're grateful to Sam and Brett for their assistance in selling our house. They are top notch agents with exceptional communication and professionalism in all they do. They relieved the pressure and stress.", who: "Aroha" },
  { title: "Going the extra mile", quote: "Sam provided me with a very accurate market appraisal and his competent and knowledgeable manner made dealing with him a pleasure. I highly recommend him to both buyers and sellers as someone who will go the extra mile to achieve a good result!", who: "Verified RateMyAgent review" },
  { title: "The perfect pair", quote: "These two are the best in the business. Always go above and beyond to get the best result. Can always rely on them to be open and honest throughout the process. Thank you as always guys.", who: "Vendor review" },
  { title: "Great communication", quote: "Walked us through the process. We hadn't moved for 22 years. Things had changed. Both Sam and Brett were amazing.", who: "Vendor review", where: "11 Greta Banks Place, Wattle Downs" },
  { title: "Great outcome", quote: "We honestly can't imagine going through this process with anyone else. Sam, your professionalism, dedication, excellent communication and commitment made the entire experience smooth and stress-free. Your hard work and expertise resulted in an outcome that exceeded our expectations.", who: "Vendor review" },
  { title: "A team you can trust", quote: "Right from the introduction and appraisal of our home, we felt at ease and were confident that they would do their utmost to get us the best possible deal. Great communicators who after each open home and private viewing gave us feedback to keep us informed. They also gave us guidance during the negotiations that at the end led the sale of our home.", who: "Vendor review" },
  { title: "Exceptional support", quote: "Sam had been very supportive throughout the whole process. On days when we were feeling a bit down in the dumps, Sam encouraged us to keep positive. After 22 years things have changed so much. We have found it quite stressful at times. We have now sold and have bought our new retirement home.", who: "Dorothy Falk" },
  { title: "7 Balmore Place, Wattle Downs", quote: "I had a fantastic experience working with Sam Steel to sell my home. He gave me clear advice on how much to spend on marketing and where it would make the biggest difference. He also listened when I explained how time poor I was and took the stress off my hands by organising all the contractors himself. Sam was professional, supportive and kept me informed throughout the process.", who: "Nat", where: "Vendor, 7 Balmore Place" },
  {
    title: "Excellent communication and market knowledge",
    quote: "We couldn't be happier with our experience selling our home with Sam Steel and Brett Norris at Ray White. From our very first meeting, their exceptional market knowledge and strategic approach made all the difference. They kept us fully informed throughout the entire campaign and were brilliant at managing open homes and buyer negotiations. Thanks to their hard work, we got a great result.",
    who: "Vendor review",
    where: "RateMyAgent",
  },
  { title: "Multiple offers and a smooth sale", quote: "We had an absolutely fantastic experience working with Sam and Brett. From the very beginning, they were a pleasure to deal with, never pushy, incredibly patient, and always willing to help and guide us through the process. After our first open home, we received multiple offers, and within less than three weeks, our house was sold.", who: "Vendor review", where: "RateMyAgent" },
  { title: "Honest advice and a successful auction", quote: "At the point in which we first started thinking of selling our house, we had contact with a couple agencies and agents. We found Sam and Brett very approachable and knowledgeable about the local area. Their approach was based around supporting us, regardless of what direction we were thinking of taking at the time. Eventually, we made the decision to go to auction. We ended up with a SOLD sticker on within three weeks of putting our much loved home on the market.", who: "Vendor review", where: "RateMyAgent" },
  { title: "First home sale experience", quote: "Great down to earth team that made the experience of selling our first home positive and relaxing.", who: "Vendor review", where: "RateMyAgent" },
  { title: "Going above and beyond", quote: "Sam and Brett guided us through every step of the process of selling our home with confidence, honesty and professionalism and instantly put us at ease. Their communication was clear and consistent from day one and thanks to their expertise, we received multiple offers. What stood out most was how genuinely they cared – not just about the sale, but about us.", who: "Vendor review", where: "RateMyAgent" },
  { title: "A great experience from start to finish", quote: "Sam and Brett are experienced, driven agents who care about both vendors and purchasers. Communication was easy and any issues would be addressed right away. We highly recommend Sam and Brett!", who: "Vendor", where: "1/59 Kelvin Road, Papakura" },
];

// Newest first. Photos are in assets/community/.
const MOMENTS = [
  { date: "2026-10-31", title: "Halloween in Wattle Downs", photos: ["2026-10-halloween-1", "2026-10-halloween-2", "2026-10-halloween-3"],
    text: ["Absolutely love how this community gets so involved with Halloween each year!", "Over 500 goodie bags given out and we cannot wait to celebrate again next year. Thank you Wattle Downs."] },
  { date: "2026-09-04", title: "Reremoana School Father's Day Breakfast", photos: ["2026-09-fathers-day-breakfast"],
    text: ["A fantastic morning celebrating the dads, father figures, and role models in kids' lives at Reremoana School, Wattle Downs.", "We were proud to sponsor the breakfast and appreciate all the helpers who made the event possible. Wishing all the dads, father figures and role models a happy Father's Day."] },
  { date: "2026-08-09", title: "A donation to Wattle Downs Golf Course", photos: ["2026-08-golf-course-donation"],
    text: ["Due for a well needed upgrade! Proudly donated to our local Wattle Downs Golf Course.", "It was our way of saying thanks to this incredible community for all the ongoing support."] },
  { date: "2026-07-11", title: "Ray White Manurewa free sausage sizzle", photos: ["2026-07-sausage-sizzle-1", "2026-07-sausage-sizzle-2"],
    text: ["A fantastic turnout at the Ray White Manurewa FREE Sausage Sizzle!", "It was our way of saying thanks to this incredible community. Thank you to all who participated and came along."] },
  { date: "2026-06-07", title: "Wattle Downs Pink Ribbon Fundraiser", photos: ["2026-06-pink-ribbon-1", "2026-06-pink-ribbon-2"],
    text: ["A massive thank you to the Wattle Downs Golf Course and to all who helped set up and put on the event. Another fantastic year raising funds and awareness for breast cancer.", "Thank you to everyone who attended and helped donate prizes for the raffles."] },
  { date: "2025-10-31", title: "Halloween 2025", photos: ["2025-10-halloween-1", "2025-10-halloween-2"],
    text: ["Another fantastic Halloween celebrated in Wattle Downs. It's such a pleasure seeing the community come together and enjoy an evening of spooky fun.", "Thank you to all who attended. A special thank you to Made By May and Crust And Craft for the incredible food, drink and ice creams."] },
  { date: "2025-10-02", title: "Blue Ribbon at Wattle Downs Golf Course", photos: ["2025-10-blue-ribbon-1", "2025-10-blue-ribbon-2"],
    text: ["Another incredible event put on at our local Wattle Downs Golf Course. Thank you so much to the entire team for putting this together. We are proud to sponsor and support such an incredible cause and cannot wait to help out again next year.", "Thank you to all who attended and made a donation."] },
  { date: "2025-08-06", title: "Reremoana School Father's Day Breakfast", photos: ["2025-08-fathers-day-breakfast"],
    text: ["An incredible morning celebrating Reremoana School's annual Father's Day breakfast.", "We were proud sponsors and grateful to be a part of the incredible event the school puts on each year to show gratitude to all the fathers and father figures in young children's lives. Thank you to all who participated and helped make the event come together."] },
  { date: "2025-05-26", title: "Sweet Louise fundraiser quiz", photos: ["2025-05-sweet-louise-quiz"],
    text: ["We were lucky enough to be a proud sponsor of the Reremoana School Sweet Louise charity quiz. A massive thank you to all who took part and got involved in organising the event, and to everyone who donated goods to help such an important cause."] },
];

const LONG_DATE = new Intl.DateTimeFormat("en-NZ", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/* ------------------------------------------------------------------ */
/* fragments                                                           */
/* ------------------------------------------------------------------ */

const reasonsHtml = (market) =>
  `<div class="reasons">
      ${reasons(market)
        .map(
          ([h, p], i) => `<div class="reason reveal"><span class="reason__num">0${i + 1}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`
        )
        .join("\n      ")}
    </div>`;

const reviewLinks = `<div class="review-links">
        <a class="btn btn--outline" href="${REVIEW_URLS.google}" target="_blank" rel="noopener">Google reviews</a>
        <a class="btn btn--outline" href="${REVIEW_URLS.rma}" target="_blank" rel="noopener">RateMyAgent reviews</a>
      </div>`;

function proofHtml({ signoffTitle = "" } = {}) {
  return `<section class="band band--paper">
  <div class="wrap proof">
    <div class="reveal">
      <p class="eyebrow">Don't just take our word for it</p>
      <h2>Our clients regularly highlight:</h2>
      <ul class="ticks">
        ${HIGHLIGHTS.map((h) => `<li>${esc(h)}</li>`).join("\n        ")}
      </ul>
      <p style="margin-top:24px">See what our clients have to say and read our reviews on Google and RateMyAgent.co.nz.</p>
      ${reviewLinks}
    </div>
    <div class="signoff reveal">
      ${signoffTitle ? `<p class="eyebrow">${signoffTitle}</p>` : ""}
      <p class="big">When you choose Sam &amp; Brett, you're choosing a team that genuinely cares about your property, your experience and your result.</p>
      <p class="big"><em>Let's make your next move a great one.</em></p>
      <p class="who">Sam Steel &amp; Brett Norris &middot; Ray White Manurewa</p>
    </div>
  </div>
</section>`;
}

function alsoHtml({ title, text, links }) {
  return `<section class="also">
  <div class="wrap">
    <div>
      <h2>${title}</h2>
      <p>${text}</p>
    </div>
    <div class="links">
      ${links.map(([href, label]) => `<a class="btn btn--ghost" href="${href}">${label}</a>`).join("\n      ")}
    </div>
  </div>
</section>`;
}

function closingHtml({ eyebrow = "Get in touch", title, text, primary, secondary }) {
  return `<section class="closing">
  <div class="wrap">
    <p class="eyebrow">${eyebrow}</p>
    <h2>${title}</h2>
    <p>${text}</p>
    <div class="actions">
      <a class="btn btn--yellow" href="${primary[0]}">${primary[1]}</a>
      ${secondary ? `<a class="btn btn--ghost" href="${secondary[0]}">${secondary[1]}</a>` : ""}
    </div>
  </div>
</section>`;
}

const tcard = (t, tag = "h2") =>
  `<figure class="tcard2">${STARS}<${tag}>${esc(t.title)}</${tag}><blockquote>&ldquo;${esc(t.quote)}&rdquo;</blockquote><figcaption>${esc(t.who)}${t.where ? `<span>${esc(t.where)}</span>` : ""}</figcaption></figure>`;

function heroHtml({ kick, h1, tag, img, alt, actions = [] }) {
  return `<section class="chero">
  <div class="chero__media"><img src="${img}" alt="${esc(alt)}" fetchpriority="high"></div>
  <div class="wrap">
    <p class="kick">${kick}</p>
    <h1>${h1}</h1>
    ${tag ? `<p class="tag">${tag}</p>` : ""}
    ${actions.length ? `<div class="actions">${actions.map(([href, label, c]) => `<a class="btn ${c}" href="${href}">${label}</a>`).join("")}</div>` : ""}
  </div>
</section>`;
}

/* ------------------------------------------------------------------ */
/* page shell                                                          */
/* ------------------------------------------------------------------ */

function shell(ctx, { route, title, description, active, ogImage, crumbs, body, extraHead = "", extraScripts = "" }) {
  const url = `${ctx.SITE_ORIGIN}${route}`;
  const graph = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: "en-NZ",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [{ name: "Home", item: `${ctx.SITE_ORIGIN}/` }, ...crumbs].map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: c.item,
      })),
    },
    ...(ctx.extraSchema ?? []),
  ];
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");

  return `<!DOCTYPE html>
<html lang="en-NZ">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ctx.SITE_ORIGIN}/${ogImage}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${json}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700;900&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css">
<link rel="icon" type="image/png" href="/assets/favicon.png">
<link rel="apple-touch-icon" href="/assets/favicon.png">
${extraHead}
</head>
<body>
${siteHeader({ active })}

<main>
${body}
</main>

${siteFooter()}

<script src="/script.js"></script>
${extraScripts}
</body>
</html>`;
}

function agentSchema(ctx, areaServed) {
  return {
    "@type": "RealEstateAgent",
    name: "Sam Steel & Brett Norris – Ray White Manurewa",
    url: `${ctx.SITE_ORIGIN}/`,
    telephone: "+64 21 0226 9245",
    email: "sam.steel@raywhite.com",
    areaServed: areaServed.map((name) => ({ "@type": "Place", name: `${name}, Auckland, New Zealand` })),
    address: {
      "@type": "PostalAddress",
      streetAddress: "182 Great South Road",
      addressLocality: "Manurewa",
      addressRegion: "Auckland",
      postalCode: "2102",
      addressCountry: "NZ",
    },
  };
}

/* ------------------------------------------------------------------ */
/* pages                                                               */
/* ------------------------------------------------------------------ */

function wattleDownsPage(ctx, img) {
  const featured = [TESTIMONIALS[0], TESTIMONIALS[11]];
  const moments = MOMENTS.map((m) => {
    const photos = m.photos
      .map((p, i) => `<img src="/${img.community[p]}" alt="${esc(m.title)}${m.photos.length > 1 ? ` (photo ${i + 1})` : ""}" loading="lazy">`)
      .join("");
    return `<article class="moment reveal">
        <div class="moment__photos" data-n="${m.photos.length}">${photos}</div>
        <div class="moment__body">
          <time datetime="${m.date}">${LONG_DATE.format(new Date(m.date))}</time>
          <h3>${esc(m.title)}</h3>
          ${m.text.map((t) => `<p>${esc(t)}</p>`).join("\n          ")}
        </div>
      </article>`;
  }).join("\n      ");

  const body = `${heroHtml({
    kick: "Wattle Downs real estate",
    h1: "Why more Wattle Downs homeowners are choosing Sam Steel &amp; Brett Norris",
    tag: "Together, Sam and Brett offer over 40 years of combined real estate experience. They have sold over 150 homes across Wattle Downs and have over 130 five-star reviews.",
    img: `/${img.wattleHero}`,
    alt: "Aerial view of Wattle Downs, South Auckland",
    actions: [["/appraisal/wattle-downs", "Request a Wattle Downs appraisal", "btn--yellow"], ["/testimonials", "Read our reviews", "btn--ghost"]],
  })}

<section class="figures" aria-label="Sam and Brett in numbers">
  <div class="figure"><strong>40+</strong><span>Years combined experience</span></div>
  <div class="figure"><strong>150+</strong><span>Homes sold in Wattle Downs</span></div>
  <div class="figure"><strong>130+</strong><span>Five-star reviews</span></div>
</section>

<section class="band">
  <div class="wrap">
    <p class="eyebrow">What our clients say</p>
    <h2>Our clients in Wattle Downs highlight:</h2>
    <div class="qualities">
      ${WD_QUALITIES.map(([h, p]) => `<div class="quality reveal"><h3>${h}</h3><p>${esc(p)}</p></div>`).join("\n      ")}
    </div>
    <p class="lede">Sellers and buyers comment on Sam Steel and Brett Norris' professionalism, local knowledge of Wattle Downs and dedication to getting great results.</p>
  </div>
</section>

<section class="band band--paper">
  <div class="wrap">
    <p class="eyebrow">Featured Wattle Downs client reviews</p>
    <h2>Local knowledge, <em>straightforward</em> process.</h2>
    <p class="lede">Local homeowners emphasise how deeply the team understand Wattle Downs and how straightforward they make the process.</p>
    <div class="featured-reviews">
      ${featured
        .map((t) => `<figure class="freview reveal">${STARS}<blockquote>&ldquo;${esc(t.quote)}&rdquo;</blockquote><figcaption>${esc(t.who)}<span>${esc(t.where ?? "")}</span></figcaption></figure>`)
        .join("\n      ")}
    </div>
    <p class="source">Sourced from RateMyAgent. <a href="/testimonials" style="text-decoration:underline">Read more testimonials</a></p>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <p class="eyebrow">Why homeowners choose us</p>
    <h2>Six reasons Wattle Downs sellers trust us.</h2>
    ${reasonsHtml("Wattle Downs and South Auckland")}
  </div>
</section>

${proofHtml()}

<section class="band" id="community">
  <div class="wrap">
    <p class="eyebrow">Part of the community</p>
    <h2>Recent community moments</h2>
    <p class="lede">We don't just sell homes in Wattle Downs — we're proud to give back to the community that supports us. Here are a few of the local events we've been part of.</p>
    <div class="moments">
      ${moments}
    </div>
  </div>
</section>

${alsoHtml({
    title: "Also serving Manurewa &amp; South Auckland",
    text: "Sam and Brett continue to support their clients in Manurewa, where they have a proven history of successful property sales.",
    links: [["/south-auckland", "South Auckland"], ["/sold", "Recent sales"]],
  })}

${closingHtml({
    eyebrow: "Thinking of selling in Wattle Downs?",
    title: "Find out what your Wattle Downs home is <em>worth.</em>",
    text: "Get an honest, obligation-free appraisal from the agents who know Wattle Downs best.",
    primary: ["/appraisal/wattle-downs", "Request an appraisal"],
    secondary: ["/#contact", "Get in touch"],
  })}`;

  return shell(
    { ...ctx, extraSchema: [agentSchema(ctx, ["Wattle Downs", "Manurewa"])] },
    {
      route: "/wattle-downs",
      title: "Wattle Downs Real Estate Agents | Sam Steel & Brett Norris · Ray White",
      description: "Sam Steel & Brett Norris have sold over 150 homes in Wattle Downs, with 130+ five-star reviews and 40+ years' combined experience. Ray White Manurewa.",
      active: "wattle-downs",
      ogImage: img.wattleHero,
      crumbs: [{ name: "Wattle Downs", item: `${ctx.SITE_ORIGIN}/wattle-downs` }],
      body,
    }
  );
}

function southAucklandPage(ctx, img) {
  const body = `${heroHtml({
    kick: "South Auckland real estate",
    h1: "Why South Auckland homeowners are choosing Sam Steel &amp; Brett Norris",
    tag: "Two agents. Decades of experience. Exceptional results.",
    img: `/${img.mainHero}`,
    alt: "South Auckland home",
    actions: [["/appraisal", "Request an appraisal", "btn--yellow"], ["/testimonials", "Read our reviews", "btn--ghost"]],
  })}

<section class="band">
  <div class="wrap prose">
    <p class="eyebrow">Two agents, one goal</p>
    <h2>Choosing the right agents can make <em>all the difference.</em></h2>
    <p class="lede">Selling your home is one of the biggest financial decisions you'll make. Choosing the right agents can make all the difference.</p>
    <p>At Ray White, Sam Steel and Brett Norris combine decades of real estate experience, exceptional local knowledge and a genuine passion for helping people achieve the best possible outcome when selling their home.</p>
  </div>
</section>

<section class="band band--paper">
  <div class="wrap">
    <p class="eyebrow">Why South Auckland homeowners choose us</p>
    <h2>Six reasons sellers trust us.</h2>
    ${reasonsHtml("South Auckland")}
  </div>
</section>

${proofHtml().replace('class="band band--paper"', 'class="band"')}

${alsoHtml({
    title: "Also serving Wattle Downs &amp; Manurewa",
    text: "Sam and Brett continue to support their clients in Wattle Downs and Manurewa, where they have a proven history of successful property sales.",
    links: [["/wattle-downs", "Wattle Downs"], ["/sold", "Recent sales"]],
  })}

${closingHtml({
    eyebrow: "Thinking of selling?",
    title: "Let's talk about your <em>next move.</em>",
    text: "Sam and Brett offer honest, obligation-free appraisals across Manurewa, Wattle Downs, Hill Park and the wider South Auckland area.",
    primary: ["/appraisal", "Request an appraisal"],
    secondary: ["/#contact", "Get in touch"],
  })}`;

  return shell(
    { ...ctx, extraSchema: [agentSchema(ctx, ["South Auckland", "Manurewa", "Wattle Downs", "Hill Park", "Papakura"])] },
    {
      route: "/south-auckland",
      title: "South Auckland Real Estate Agents | Sam Steel & Brett Norris · Ray White",
      description: "Two agents, decades of experience, exceptional results. Sam Steel & Brett Norris of Ray White Manurewa help South Auckland homeowners sell with confidence.",
      active: "south-auckland",
      ogImage: img.mainHero,
      crumbs: [{ name: "South Auckland", item: `${ctx.SITE_ORIGIN}/south-auckland` }],
      body,
    }
  );
}

function testimonialsPage(ctx, img) {
  const body = `${heroHtml({
    kick: "Client testimonials",
    h1: "What our clients <em>say.</em>",
    tag: "Honest advice, clear communication and great results — in our clients' own words.",
    img: `/${img.mainHero}`,
    alt: "South Auckland home sold by Sam and Brett",
  })}

<section class="band band--paper">
  <div class="wrap">
    <div class="reviews__head">
      <div>
        <p class="eyebrow">Verified reviews</p>
        <h2>Trusted by South Auckland families.</h2>
      </div>
      ${reviewLinks}
    </div>
    <div class="tgrid">
      ${TESTIMONIALS.map((t) => tcard(t)).join("\n      ")}
    </div>
    <p class="more-link">Read more about what our clients have to say on <a href="${REVIEW_URLS.google}" target="_blank" rel="noopener">Google</a> and <a href="${REVIEW_URLS.rma}" target="_blank" rel="noopener">RateMyAgent.co.nz</a>.</p>
  </div>
</section>

${closingHtml({
    title: "Ready to be our next <em>success story?</em>",
    text: "Get an honest, obligation-free appraisal and find out what your home could sell for.",
    primary: ["/appraisal", "Request an appraisal"],
    secondary: ["/#contact", "Get in touch"],
  })}`;

  return shell(ctx, {
    route: "/testimonials",
    title: "Client Testimonials | Sam Steel & Brett Norris · Ray White Manurewa",
    description: "Read what Wattle Downs, Manurewa and South Auckland homeowners say about selling with Sam Steel & Brett Norris of Ray White Manurewa.",
    active: "testimonials",
    ogImage: img.mainHero,
    crumbs: [{ name: "Testimonials", item: `${ctx.SITE_ORIGIN}/testimonials` }],
    body,
  });
}

function appraisalPage(ctx, img, { wattleDowns }) {
  const route = wattleDowns ? "/appraisal/wattle-downs" : "/appraisal";
  const intro = wattleDowns
    ? `<p class="lede">Selling your home is one of the biggest financial decisions you'll make. Choosing the right agents can make all the difference.</p>
      <p>When it comes to buying or selling property in Wattle Downs, Sam Steel and Brett Norris bring a wealth of local knowledge, a considered approach and a genuine commitment to achieving the best possible outcome for their clients.</p>
      <p>Sam and Brett offer over 40 years of combined real estate experience. They have sold over 150 homes across Wattle Downs and have over 130 five-star reviews.</p>
      <p style="margin-top:28px"><strong style="color:var(--ink)">Our clients in Wattle Downs highlight the following qualities in their reviews:</strong></p>
      <ul class="qlist">
        ${WD_QUALITIES.map(([h, p]) => `<li><strong>${h}</strong>${esc(p)}</li>`).join("\n        ")}
      </ul>`
    : `<p class="lede">Selling your home is one of the biggest financial decisions you'll make. Choosing the right agents can make all the difference.</p>
      <p>At Ray White, Sam Steel and Brett Norris combine decades of real estate experience, exceptional local knowledge and a genuine passion for helping people achieve the best possible outcome when selling their home.</p>
      <ul class="qlist">
        <li><strong>40+ years combined experience</strong>Proven strategies and strong negotiation skills.</li>
        <li><strong>130+ five-star reviews</strong>On Google and RateMyAgent.</li>
        <li><strong>Local specialists</strong>Wattle Downs, Manurewa, Hill Park and the wider South Auckland area.</li>
      </ul>`;

  const body = `${heroHtml({
    kick: wattleDowns ? "Free Wattle Downs appraisal" : "Free property appraisal",
    h1: wattleDowns ? "Selling in Wattle Downs? <em>Talk to the local specialists.</em>" : "Why sell with Sam &amp; Brett?",
    tag: "Two agents. Decades of experience. Exceptional results.",
    img: `/${wattleDowns ? img.wattleHero : img.mainHero}`,
    alt: wattleDowns ? "Aerial view of Wattle Downs" : "South Auckland home",
    actions: [["#appraisal-form", "Request your appraisal", "btn--yellow"]],
  })}

<section class="band">
  <div class="wrap appraise">
    <div class="prose reveal">
      <p class="eyebrow">${wattleDowns ? "Wattle Downs appraisals" : "Why sell with Sam &amp; Brett"}</p>
      <h2>Two agents. Decades of experience. <em>Exceptional results.</em></h2>
      ${intro}
    </div>
    <div class="cta__form" id="appraisal-form">
      <h2>Request your free appraisal</h2>
      <p>Honest, obligation-free advice on what your home could sell for.</p>
      ${ctx.formSlot}
    </div>
  </div>
</section>

<section class="band band--paper">
  <div class="wrap">
    <p class="eyebrow">Why homeowners choose us</p>
    <h2>Six reasons sellers trust us.</h2>
    ${reasonsHtml("South Auckland")}
  </div>
</section>

${proofHtml({ signoffTitle: "Two experienced agents. Twice the commitment." }).replace('class="band band--paper"', 'class="band"')}

${closingHtml({
    eyebrow: "Two experienced agents. Twice the commitment.",
    title: "Let's make your next move a <em>great one.</em>",
    text: "Request your obligation-free appraisal today, or call Sam on 021 0226 9245 or Brett on 027 498 8529.",
    primary: ["#appraisal-form", "Request an appraisal"],
    secondary: ["tel:+642102269245", "Call Sam"],
  })}`;

  return shell(
    { ...ctx, extraSchema: [agentSchema(ctx, wattleDowns ? ["Wattle Downs"] : ["South Auckland", "Manurewa", "Wattle Downs", "Hill Park"])] },
    {
      route,
      title: wattleDowns
        ? "Free Wattle Downs Property Appraisal | Sam Steel & Brett Norris · Ray White"
        : "Free Property Appraisal | Sam Steel & Brett Norris · Ray White Manurewa",
      description: wattleDowns
        ? "Request a free, obligation-free appraisal from Wattle Downs specialists Sam Steel & Brett Norris — 150+ Wattle Downs homes sold, 130+ five-star reviews."
        : "Request a free, obligation-free property appraisal from Sam Steel & Brett Norris of Ray White Manurewa — 40+ years' combined experience across South Auckland.",
      active: "",
      ogImage: wattleDowns ? img.wattleHero : img.mainHero,
      crumbs: wattleDowns
        ? [{ name: "Appraisal", item: `${ctx.SITE_ORIGIN}/appraisal` }, { name: "Wattle Downs", item: `${ctx.SITE_ORIGIN}${route}` }]
        : [{ name: "Appraisal", item: `${ctx.SITE_ORIGIN}${route}` }],
      body,
      extraScripts: ctx.formScript,
    }
  );
}

/* ------------------------------------------------------------------ */
/* build                                                               */
/* ------------------------------------------------------------------ */

/**
 * Writes the content pages into OUT and returns their routes for the sitemap.
 * `image` is build.mjs's optimiser: it returns a site-root-relative path ("assets/…").
 */
export async function buildContentPages({ OUT, SITE_ORIGIN, image, formSlot, formScript }) {
  const img = {
    wattleHero: await image("assets/blog/wattle-downs-aerial.jpg", { width: 1800, quality: 74, name: "hero-wattle-downs" }),
    mainHero: "assets/website-hero.jpg",
    community: {},
  };
  for (const m of MOMENTS) {
    for (const p of m.photos) {
      img.community[p] = await image(`assets/community/${p}.jpg`, { width: m.photos.length === 1 ? 1100 : 800, quality: 78, name: `community-${p}` });
    }
  }

  const ctx = { SITE_ORIGIN, formSlot, formScript };
  const pages = [
    ["/wattle-downs", wattleDownsPage(ctx, img), "0.9"],
    ["/south-auckland", southAucklandPage(ctx, img), "0.9"],
    ["/testimonials", testimonialsPage(ctx, img), "0.8"],
    ["/appraisal", appraisalPage(ctx, img, { wattleDowns: false }), "0.8"],
    ["/appraisal/wattle-downs", appraisalPage(ctx, img, { wattleDowns: true }), "0.7"],
  ];

  for (const [route, html] of pages) {
    const dir = path.join(OUT, route);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, "index.html"), html);
  }
  console.log(`[build] Content pages: ${pages.map(([r]) => r).join(", ")}`);
  return pages.map(([route, , priority]) => ({ route, priority }));
}
