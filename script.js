/*
  ===========================================================================
  Galaxy Games — مدیریت مرکزی اطلاعات بازی‌ها و محتوای سایت
  ===========================================================================
*/

const games = [
  {
    id: "hashashin-army-of-shadows",
    name: "حشاشین (Hashashin: Army of Shadows)",
    genre: "اکشن / پیکسلی (در انتظار تکمیل جزئیات منبع)",
    shortDescription: "آیکون و لینک صفحه مایکت این بازی در پروژه ثبت شده است؛ توضیحات کامل پس از تکمیل متن صفحه منبع نمایش داده می‌شود.",
    fullDescription: "صفحه اختصاصی این بازی برای نمایش اطلاعات استخراج‌شده از لینک مایکت آماده شده است.",
    icon: "assets/game-hashashin-icon.png",
    screenshots: [],
    features: [
      "ثبت‌شده از لینک مایکت در داده‌های مرکزی بازی",
      "نمایش در کهکشان تعاملی و بخش غیرتعاملی «بازی‌های ما»"
    ],
    platforms: ["Android (مطابق لینک مایکت)"],
    downloadUrl: "https://myket.ir/app/com.DefaultCompany.HashashinArmyofShadowsBetaVersion",
    downloadLabel: "مشاهده در مایکت",
    // موقعیت ثابت سیاره در کهکشان (فقط حرکت نرم بالا و پایین)
    x: 20,
    y: 44,
    floatDuration: 4.2,
    floatDelay: 0,
    size: 80,
    mobileSize: 58
  },
  {
    id: "galaxy-game-2",
    name: "بازی دوم (در انتظار ثبت نام رسمی)",
    genre: "سبک بازی در انتظار ثبت",
    shortDescription: "آیکون اختصاصی این بازی در کهکشان و بخش «بازی‌های ما» قرار گرفته است؛ نام و توضیحات کامل پس از اعلام شما ثبت می‌شود.",
    fullDescription: "این بازی با آیکون ارسالی در ساختار مرکزی games تعریف شده است. لینک مستقیم دریافت/نصب هنوز ثبت نشده است.",
    icon: "assets/game-unnamed-icon.png",
    screenshots: [],
    features: [
      "آیکون اختصاصی متصل به سیاره و کارت بازی",
      "آماده دریافت توضیحات، ویژگی‌ها و لینک دانلود واقعی"
    ],
    platforms: ["نامشخص — در انتظار تکمیل"],
    downloadUrl: "",
    downloadLabel: "لینک دانلود هنوز ثبت نشده است",
    x: 80,
    y: 54,
    floatDuration: 4.9,
    floatDelay: 0.7,
    size: 78,
    mobileSize: 56
  }
];

/*
  آمار استودیو — نمونه‌های فرضی (Placeholder)
*/
const studioStats = [
  { id: "published-games", isSample: true, icon: "✧", label: "تعداد بازی‌های منتشرشده", target: 2, suffix: "", decimals: 0, format: "normal" },
  { id: "played-hours", isSample: true, icon: "◷", label: "مجموع ساعت بازی‌شده (نمونه)", target: 1450, suffix: "+", decimals: 0, format: "normal" },
  { id: "downloads", isSample: true, icon: "↧", label: "تعداد دانلودها (نمونه)", target: 3200, suffix: "+", decimals: 0, format: "normal" },
  { id: "avg-rating", isSample: true, icon: "✦", label: "میانگین امتیاز بازی‌ها (نمونه)", target: 4.6, suffix: "", decimals: 1, format: "normal" }
];

/* اعضای تیم و معرفی استودیو */
const teamMembers = [
  {
    name: "بنیان‌گذار و توسعه‌دهنده مستقل",
    role: "طراحی بازی، کدنویسی و هویت بصری",
    bio: "ساخت تجربه‌های بازی مستقل با تمرکز بر ایده، فضاسازی و گیم‌پلی."
  }
];

/* مقالات اختصاصی نوشته‌شده برای استودیو */
const articles = [
  {
    category: "طراحی بازی",
    icon: "✦",
    title: "چطور از یک ایده کوچک به یک بازی مستقل برسیم؟",
    summary: "همیشه لازم نیست اولین نسخه یک بازی بزرگ و پرجزئیات باشد؛ شروع با یک هسته گیم‌پلی سرگرم‌کننده و گسترش مرحله‌به‌مرحله آن، بهترین مسیر برای تیم‌های مستقل است."
  },
  {
    category: "هنر و گرافیک",
    icon: "◈",
    title: "چرا پیکسل‌آرت هنوز در دنیای بازی‌ها جذاب است؟",
    summary: "پیکسل‌آرت فقط یک محدودیت فنی قدیمی نیست؛ یک زبان بصری ماندگار است که به استودیوهای کوچک اجازه می‌دهد با جزئیات محدود، اتمسفری قوی و به‌یادماندنی بسازند."
  },
  {
    category: "روایت و فضاسازی",
    icon: "✧",
    title: "ساخت هویت سینمایی در بازی‌های موبایلی",
    summary: "ترکیب نورپردازی درست، رنگ‌بندی حساب‌شده و طراحی رابط کاربری هماهنگ می‌تواند حتی روی صفحه‌نمایش کوچک موبایل حس یک تجربه سینمایی و ماجراجویانه را منتقل کند."
  },
  {
    category: "تجربه بازیکن",
    icon: "◎",
    title: "نقش سکوت و ریتم در درگیر نگه داشتن بازیکن",
    summary: "در بازی‌های اکشن و معمایی، داشتن لحظات آرام بین چالش‌های سخت باعث می‌شود هر اتفاق مهم ضرب‌آهنگ و تأثیر احساسی بیشتری روی بازیکن داشته باشد."
  },
  {
    category: "توسعه و انتشار",
    icon: "♫",
    title: "اهمیت بازخورد بازیکنان در نسخه‌های آزمایشی",
    summary: "انتشار نسخه بتا به توسعه‌دهنده کمک می‌کند نقاط قوت و ضعف گیم‌پلی را از نگاه واقعی بازیکنان بشناسد و پیش از انتشار نهایی، تجربه بازی را صیقل دهد."
  },
  {
    category: "طراحی رابط کاربری",
    icon: "✶",
    title: "UI خوب آن است که بدون شلوغی مسیر را نشان دهد",
    summary: "یک رابط کاربری تمیز و خوانا باعث می‌شود بازیکن به‌جای درگیر شدن با منوها، تمام تمرکزش را روی دنیای بازی و لذت بردن از مکانیک‌ها بگذارد."
  }
];

function getGameDetailUrl(gameId) {
  return `game.html?id=${encodeURIComponent(gameId)}`;
}

// ۰. انیمیشن کهکشان و پیام تشکر (فقط هنگام کلیک روی دکمه حمایت مالی پخش می‌شود)
const donateButton = document.getElementById("donateButton");
const donateOverlay = document.getElementById("donateGalaxyOverlay");
const introWarpField = document.getElementById("introWarpField");
const donateOverlayClose = document.getElementById("donateOverlayClose");
let donateTimer = null;

function playDonateGalaxyThanks() {
  if (!donateOverlay) return;
  if (donateTimer) clearTimeout(donateTimer);

  donateOverlay.classList.remove("is-leaving");
  donateOverlay.hidden = false;
  donateOverlay.style.display = "grid";
  donateOverlay.setAttribute("aria-hidden", "false");

  if (introWarpField) {
    introWarpField.innerHTML = "";
    const directions = [
      { sx: "-55vw", sy: "-28vh", ex: "58vw", ey: "26vh", delay: "0.05s", dur: "1.65s" },
      { sx: "56vw", sy: "-22vh", ex: "-58vw", ey: "30vh", delay: "0.22s", dur: "1.6s" },
      { sx: "-48vw", sy: "32vh", ex: "54vw", ey: "-28vh", delay: "0.35s", dur: "1.7s" },
      { sx: "46vw", sy: "30vh", ex: "-52vw", ey: "-24vh", delay: "0.48s", dur: "1.6s" }
    ];
    directions.forEach((dir, idx) => {
      const game = games[idx % games.length];
      const fly = document.createElement("div");
      fly.className = "intro-flying-game";
      fly.style.setProperty("--start-x", dir.sx);
      fly.style.setProperty("--start-y", dir.sy);
      fly.style.setProperty("--end-x", dir.ex);
      fly.style.setProperty("--end-y", dir.ey);
      fly.style.setProperty("--delay", dir.delay);
      fly.style.setProperty("--dur", dir.dur);
      fly.innerHTML = `<img src="${game.icon}" alt="">`;
      introWarpField.appendChild(fly);
    });
  }

  donateTimer = setTimeout(closeDonateOverlay, 3200);
}

function closeDonateOverlay() {
  if (!donateOverlay) return;
  if (donateTimer) clearTimeout(donateTimer);
  donateOverlay.classList.add("is-leaving");
  setTimeout(() => {
    donateOverlay.hidden = true;
    donateOverlay.style.display = "none";
    donateOverlay.setAttribute("aria-hidden", "true");
  }, 850);
}

if (donateButton) {
  donateButton.addEventListener("click", () => {
    playDonateGalaxyThanks();
  });
}
if (donateOverlayClose) {
  donateOverlayClose.addEventListener("click", closeDonateOverlay);
}

// ۱. کهکشان تعاملی (حرکت آرام فقط به بالا و پایین) + لیست موبایل
const planetField = document.getElementById("planetField");
const mobileGameList = document.getElementById("mobileGameList");

if (planetField) {
  games.forEach((game) => {
    const btn = document.createElement("button");
    btn.className = "game-planet";
    btn.type = "button";
    btn.setAttribute("role", "listitem");
    btn.style.left = `${game.x}%`;
    btn.style.top = `${game.y}%`;
    btn.style.setProperty("--size", `${game.size || 78}px`);
    btn.style.setProperty("--mobile-size", `${game.mobileSize || 56}px`);
    btn.style.setProperty("--float-dur", `${game.floatDuration || 4.4}s`);
    btn.style.setProperty("--float-delay", `${game.floatDelay || 0}s`);
    btn.setAttribute("aria-label", `مشاهده صفحه اختصاصی ${game.name}`);
    btn.innerHTML = `
      <span class="planet-icon-wrap">
        <img src="${game.icon}" alt="آیکون ${game.name}">
      </span>
      <span class="planet-name">${game.name}</span>
    `;
    btn.addEventListener("click", () => {
      window.location.href = getGameDetailUrl(game.id);
    });
    planetField.appendChild(btn);

    if (mobileGameList) {
      const mBtn = document.createElement("button");
      mBtn.className = "mobile-game-item";
      mBtn.type = "button";
      mBtn.innerHTML = `<img src="${game.icon}" alt="آیکون ${game.name}"><span>${game.name}</span>`;
      mBtn.addEventListener("click", () => {
        window.location.href = getGameDetailUrl(game.id);
      });
      mobileGameList.appendChild(mBtn);
    }
  });
}

// ۲. بخش غیرتعاملی بازی‌های ما (Our Games)
const gamesGrid = document.getElementById("gamesGrid");
if (gamesGrid) {
  games.forEach((game) => {
    const card = document.createElement("article");
    card.className = "game-card";
    card.innerHTML = `
      <div class="game-card-top">
        <img class="game-card-icon" src="${game.icon}" alt="آیکون ${game.name}">
        <div>
          <h3>${game.name}</h3>
          <span class="game-genre-badge">${game.genre}</span>
        </div>
      </div>
      <p>${game.shortDescription}</p>
      <div class="game-card-actions">
        <a class="secondary-button" href="${getGameDetailUrl(game.id)}">مشاهده جزئیات <span>←</span></a>
      </div>
    `;
    gamesGrid.appendChild(card);
  });
}

// ۳. آمار استودیو با انیمیشن Count Up هنگام اسکرول
const statsGrid = document.getElementById("statsGrid");
if (statsGrid) {
  studioStats.forEach((stat) => {
    const card = document.createElement("article");
    card.className = "stat-card";
    card.dataset.sample = String(Boolean(stat.isSample));
    card.innerHTML = `
      <span class="stat-icon" aria-hidden="true">${stat.icon}</span>
      <strong class="counter"
        data-target="${stat.target}"
        data-suffix="${stat.suffix || ""}"
        data-decimals="${stat.decimals || 0}"
        data-format="${stat.format || "normal"}">۰</strong>
      <span>${stat.label}</span>
    `;
    statsGrid.appendChild(card);
  });

  function formatPersianNumber(value, compact) {
    if (compact && value >= 1000000) {
      return (value / 1000000).toLocaleString("fa-IR", { maximumFractionDigits: 1 }) + "M";
    }
    return Math.round(value).toLocaleString("fa-IR");
  }

  const counters = document.querySelectorAll(".counter");
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      if (el.dataset.done) return;
      el.dataset.done = "true";

      const target = Number(el.dataset.target);
      const duration = 1600;
      const start = performance.now();
      const decimals = Number(el.dataset.decimals || 0);
      const compact = el.dataset.format === "compact";
      const suffix = el.dataset.suffix || "";

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        const current = target * eased;
        let display = decimals
          ? current.toFixed(decimals).replace(".", "٫")
          : formatPersianNumber(current, compact);
        if (decimals) {
          display = display.replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
        }
        el.textContent = display + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.35 });

  counters.forEach((counter) => counterObserver.observe(counter));
}

// ۴. اعضای تیم در بخش درباره ما
const teamGrid = document.getElementById("teamGrid");
if (teamGrid) {
  teamMembers.forEach((member) => {
    const item = document.createElement("div");
    item.className = "team-card";
    item.innerHTML = `
      <strong>${member.name}</strong>
      <span>${member.role}</span>
      <small>${member.bio}</small>
    `;
    teamGrid.appendChild(item);
  });
}

// ۶. مقالات نوشته‌شده برای استودیو
const articlesGrid = document.getElementById("articlesGrid");
if (articlesGrid) {
  articles.forEach((article) => {
    const card = document.createElement("article");
    card.className = "article-card";
    card.innerHTML = `
      <div class="article-cover" aria-hidden="true">${article.icon || "✦"}</div>
      <div class="article-content">
        <small>${article.category}</small>
        <h3>${article.title}</h3>
        <p>${article.summary}</p>
      </div>
    `;
    articlesGrid.appendChild(card);
  });
}

// رندر صفحه اختصاصی بازی (game.html)
const gameDetailContainer = document.getElementById("gameDetailContainer");
if (gameDetailContainer) {
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  const game = games.find((g) => g.id === requestedId) || games[0];

  if (game) {
    document.title = `${game.name} | Galaxy Games`;
    const screenshotsHtml = Array.isArray(game.screenshots) && game.screenshots.length > 0
      ? `<div class="gallery-grid">${game.screenshots.map((src) => `<img src="${src}" alt="تصویر محیط بازی ${game.name}">`).join("")}</div>`
      : `<p>تصویر اسکرین‌شاتی برای این بازی در پروژه ثبت نشده است.</p>`;

    const featuresHtml = Array.isArray(game.features) && game.features.length > 0
      ? `<ul class="feature-list">${game.features.map((f) => `<li>${f}</li>`).join("")}</ul>`
      : `<p>ویژگی‌های این بازی هنوز ثبت نشده است.</p>`;

    const platformsHtml = Array.isArray(game.platforms) && game.platforms.length > 0
      ? game.platforms.map((p) => `<span class="meta-pill">${p}</span>`).join("")
      : `<span class="meta-pill">پلتفرم نامشخص</span>`;

    const downloadHtml = game.downloadUrl
      ? `<a class="primary-button" href="${game.downloadUrl}" target="_blank" rel="noopener">${game.downloadLabel || "دانلود / نصب بازی"} <span>↗</span></a>`
      : `<span class="meta-pill">لینک دانلود یا نصب هنوز ثبت نشده است</span>`;

    gameDetailContainer.innerHTML = `
      <article class="game-detail-card">
        <div class="game-detail-header">
          <img class="game-detail-icon" src="${game.icon}" alt="آیکون ${game.name}">
          <div>
            <p class="eyebrow">GAME DOSSIER</p>
            <h1 style="margin:0;font-size:clamp(24px,3.2vw,36px);">${game.name}</h1>
            <div class="game-detail-meta">
              <span class="meta-pill">سبک: ${game.genre}</span>
              ${platformsHtml}
            </div>
          </div>
        </div>

        <div class="game-detail-section">
          <h2>توضیحات کامل</h2>
          <p>${game.fullDescription}</p>
        </div>

        <div class="game-detail-section">
          <h2>ویژگی‌های بازی</h2>
          ${featuresHtml}
        </div>

        <div class="game-detail-section">
          <h2>تصاویر بازی</h2>
          ${screenshotsHtml}
        </div>

        <div class="detail-actions">
          ${downloadHtml}
          <a class="secondary-button" href="index.html#universe">بازگشت به کهکشان بازی‌ها</a>
          <a class="secondary-button" href="index.html#our-games">بازگشت به بخش بازی‌های ما</a>
        </div>
      </article>
    `;
  }
}

// منوی موبایل و سال فوتر
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
