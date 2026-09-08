
const $ = id => document.getElementById(id);

function make(tag, className = "", text = "") {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== "") el.textContent = text;
  return el;
}

function renderWorkCard(item, index) {
  const card = make("article", "work-card");
  if (index === 0) card.classList.add("featured");

  let media;
  if (item.image && item.image.trim()) {
    media = document.createElement("img");
    media.className = "work-image";
    media.src = item.image;
    media.alt = item.title || "Portfolio work example";
  } else {
    media = make("div", index === 0 ? "media-placeholder" : "media-placeholder compact");
    media.append(
      make("span", "", item.bannerTitle || item.category || ""),
      make("strong", "", item.title || ""),
      make("small", "", item.bannerText || "")
    );
  }

  const copy = make("div", "work-copy");
  copy.append(
    make("span", "tag", item.category || ""),
    make("h3", "", item.title || ""),
    make("p", "", item.description || "")
  );

  card.append(media, copy);
  return card;
}

async function loadPortfolio() {
  try {
    const response = await fetch("./content.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();

    document.title = data.site?.title || document.title;
    $("meta-description").content = data.site?.metaDescription || "";
    $("brand-initials").textContent = data.site?.brandInitials || "KV";

    $("hero-eyebrow").textContent = data.hero.eyebrow;
    $("hero-headline").textContent = data.hero.headline;
    $("hero-intro").textContent = data.hero.intro;
    $("hero-primary").textContent = data.hero.primaryCta.label;
    $("hero-primary").href = data.hero.primaryCta.href;
    $("hero-secondary").textContent = data.hero.secondaryCta.label;
    $("hero-secondary").href = data.hero.secondaryCta.href;

    const stats = $("stats");
    stats.innerHTML = "";
    data.stats.forEach(stat => {
      const card = make("div", "impact-card");
      card.append(make("span", "metric", stat.value), make("span", "label", stat.label));
      stats.appendChild(card);
    });
    stats.style.gridTemplateColumns = `repeat(${Math.min(data.stats.length, 4)}, 1fr)`;

    $("work-kicker").textContent = data.workSection.kicker;
    $("work-title").textContent = data.workSection.title;
    $("work-intro").textContent = data.workSection.intro;
    const grid = $("work-grid");
    grid.innerHTML = "";
    data.workSection.items.forEach((item, i) => grid.appendChild(renderWorkCard(item, i)));

    $("about-kicker").textContent = data.about.kicker;
    $("about-title").textContent = data.about.title;
    const about = $("about-copy");
    about.innerHTML = "";
    data.about.paragraphs.forEach(p => about.appendChild(make("p", "", p)));

    $("experience-kicker").textContent = data.experienceSection.kicker;
    $("experience-title").textContent = data.experienceSection.title;
    const exp = $("experience-list");
    exp.innerHTML = "";
    data.experience.forEach(item => {
      const row = make("article", "timeline-item");
      const meta = make("div", "timeline-meta");
      meta.append(make("span", "", item.dates), make("span", "", item.location));
      const details = make("div");
      details.append(
        make("h3", "", item.role),
        make("h4", "", item.company),
        make("p", "", item.description)
      );
      row.append(meta, details);
      exp.appendChild(row);
    });

    $("skills-kicker").textContent = data.skillsSection.kicker;
    $("skills-title").textContent = data.skillsSection.title;
    const skills = $("skills-list");
    skills.innerHTML = "";
    data.skills.forEach(skill => skills.appendChild(make("span", "", skill)));

    $("contact-kicker").textContent = data.contact.kicker;
    $("contact-title").textContent = data.contact.title;
    $("contact-text").textContent = data.contact.text;
    $("contact-email").textContent = data.contact.emailLabel;
    $("contact-email").href = `mailto:${data.contact.email}`;
    $("contact-linkedin").textContent = data.contact.linkedinLabel;
    $("contact-linkedin").href = data.contact.linkedin;

    $("footer-left").textContent = data.footer.left;
    $("footer-right").textContent = data.footer.right;
    $("year").textContent = new Date().getFullYear();
  } catch (err) {
    console.error(err);
    document.body.insertAdjacentHTML(
      "afterbegin",
      '<div class="content-error">Could not load content.json. This usually happens when opening index.html directly from your computer. Use GitHub Pages or a local server.</div>'
    );
  }
}

loadPortfolio();
