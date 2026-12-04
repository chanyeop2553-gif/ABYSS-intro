const categories = [
    { id: "graphic", label: "GRAPHIC DESIGN", count: "04" },
    { id: "video", label: "VIDEO PRODUCTION", count: "02" },
    { id: "motion", label: "MOTION & TITLE", count: "02" },
    { id: "web", label: "WEB & DEVELOPMENT", count: "02" },
    { id: "docs", label: "PROJECT DOCUMENTATION", count: "01" },
];

const projects = [
    {
        slug: "graphic-artwork",
        category: "graphic",
        title: "일러스트 아트웍",
        description: "[작품 설명 입력 영역]",
        kind: "ILLUSTRATION",
    },
    {
        slug: "banner-ad",
        category: "graphic",
        title: "배너 광고 디자인",
        description: "[작품 설명 입력 영역]",
        kind: "BANNER DESIGN",
    },
    {
        slug: "event-page",
        category: "graphic",
        title: "이벤트 페이지 디자인",
        description: "[작품 설명 입력 영역]",
        kind: "EDITORIAL",
    },
    {
        slug: "graphic-study",
        category: "graphic",
        title: "추가 디자인 작품",
        description: "[작품 설명 입력 영역]",
        kind: "GRAPHIC",
    },
    {
        slug: "video-project",
        category: "video",
        title: "영상 프로젝트",
        description: "[작품 설명 입력 영역]",
        kind: "VIDEO",
    },
    {
        slug: "promo-film",
        category: "video",
        title: "광고 및 홍보 영상",
        description: "[작품 설명 입력 영역]",
        kind: "PROMOTION",
    },
    {
        slug: "motion-graphic",
        category: "motion",
        title: "모션그래픽",
        description: "[작품 설명 입력 영역]",
        kind: "MOTION",
    },
    {
        slug: "intro-title",
        category: "motion",
        title: "인트로 및 타이틀 영상",
        description: "[작품 설명 입력 영역]",
        kind: "TITLE SEQUENCE",
    },
    {
        slug: "web-project",
        category: "web",
        title: "웹 프로젝트",
        description: "[작품 설명 입력 영역]",
        kind: "WEB DESIGN",
    },
    {
        slug: "coding-work",
        category: "web",
        title: "코딩 작업물",
        description: "[작품 설명 입력 영역]",
        kind: "DEVELOPMENT",
    },
    {
        slug: "project-document",
        category: "docs",
        title: "작품 기획서 및 관련 자료",
        description: "[작품 설명 입력 영역]",
        kind: "DOCUMENTATION",
    },
];

const categoryById = Object.fromEntries(categories.map((item) => [item.id, item]));
const app = document.querySelector("#app");
const navLinks = [...document.querySelectorAll("[data-nav]")];
const mainBackgroundVideo = document.querySelector("#main-background-video");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let activeCategory = "all";
let cinematicIntroCleanup = null;

mainBackgroundVideo?.addEventListener("error", () => {
    if (document.body.classList.contains("is-main")) {
        document.body.classList.add("is-background-video-unavailable");
    }
});

const esc = (value) =>
    String(value).replace(
        /[&<>"']/g,
        (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char],
    );
const pageTop = (label, number) =>
    `<div class="page-topline"><span class="eyebrow">${label}</span><span class="page-number">THE ABYSS &nbsp; / &nbsp; ${number}</span></div>`;
const placeholder = (label, extra = "") =>
    `<div class="placeholder ${extra}" role="img" aria-label="${esc(label)} 이미지 영역">${esc(label)}</div>`;
const sectionHead = (kicker, title, copy = "") =>
    `<div class="section-heading"><div><span class="section-kicker">${kicker}</span><h2>${title}</h2></div>${copy ? `<p>${copy}</p>` : ""}</div>`;

function homePage() {
    return `<div class="page-shell hero-shell">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-orbit" aria-hidden="true"></div>
      <div class="hero-copy">
        <span class="eyebrow">PERSONAL PORTFOLIO &nbsp; / &nbsp; SHARK × NINJA</span>
        <h1 id="hero-title">THE ABYSS<span class="hero-title-sub">A JOURNEY INTO THE DEEP</span></h1>
        <p class="hero-welcome">WELCOME TO MY ABYSS, WHERE YOU MEET THE REAL ME.</p>
        <div class="hero-bottom">
          <a class="text-link" href="#/work">EXPLORE THE ABYSS <span aria-hidden="true">↗</span></a>
          <p class="hero-note">[나의 세계와 작업을 소개하는<br />짧은 문구 입력 영역]</p>
        </div>
      </div>
      <span class="scroll-cue">SCROLL TO EXPLORE ↓</span>
    </section>
    <section>${sectionHead("01 / ENTER THE ABYSS", "Explore the portfolio", "[페이지별 소개 문구 입력 영역]")}
      <div class="content-grid">
        ${[
            ["ABOUT", "나를 소개하는 공간", "#/about"],
            ["PROFILE", "이력과 역량", "#/profile"],
            ["MY WORK", "작업과 프로젝트", "#/work"],
        ]
            .map(
                ([title, desc, href], index) =>
                    `<a class="panel panel-pad info-card" href="${href}"><span class="panel-label"><span>0${index + 1} / ${title}</span><span aria-hidden="true">↗</span></span><h3>${title}</h3><p>${desc} [설명 입력 영역]</p></a>`,
            )
            .join("")}
      </div>
    </section>
  </div>`;
}

function aboutPage() {
    return `<div class="page-shell">${pageTop("02 / ABOUT", "01 — 06")}
    <div class="content-grid">
      <section class="panel about-intro"><span class="section-kicker">WHO AM I?</span><h1 style="font-size:clamp(42px,6vw,74px);margin-top:22px">[이름 또는<br />소개 제목]</h1><p class="lead">[나의 소개와 성격, 가치관을 적을 영역]</p><p class="panel-copy">[소개 문단 입력 영역 — 문구는 추후 확정]</p></section>
      <div class="panel about-image">${placeholder("PROFILE / CONCEPT IMAGE", "placeholder-tall")}</div>
      ${[
          ["01", "SHARK", "집중력과 집념을 표현할 텍스트 영역", "SHARK IMAGE"],
          ["02", "NINJA", "민첩함과 섬세함을 표현할 텍스트 영역", "NINJA IMAGE"],
          ["03", "MY PHILOSOPHY", "작업 철학과 태도를 표현할 텍스트 영역", "PHILOSOPHY VISUAL"],
      ]
          .map(
              ([n, title, copy, image]) =>
                  `<article class="panel panel-pad info-card"><span class="panel-label"><span>${n} / CONCEPT</span><span>TEXT + IMAGE</span></span>${placeholder(image)}<h3 style="margin-top:20px">${title}</h3><p>[${copy}]</p></article>`,
          )
          .join("")}
    </div>
  </div>`;
}

function profilePage() {
    const rows = (items) =>
        `<div class="timeline">${items.map((label) => `<div class="timeline-row"><span class="timeline-date">[기간 / 연도]</span><div class="timeline-content"><strong>${label}</strong><span>[상세 정보 입력 영역]</span></div></div>`).join("")}</div>`;
    return `<div class="page-shell">${pageTop("03 / PROFILE", "02 — 06")}${sectionHead("PROFILE ARCHIVE", "[프로필 제목 입력 영역]", "[이력서와 프로필 소개 문구 입력 영역]")}
    <div class="content-grid profile-grid">
      <section class="panel panel-pad"><span class="panel-label"><span>01 / PERSONAL INFO</span><span>PROFILE</span></span>${rows(["이름 / Name", "연락처 / Contact", "거주 지역 / Location"])}</section>
      <section class="panel panel-pad"><span class="panel-label"><span>02 / EDUCATION</span><span>ACADEMIC</span></span>${rows(["학교 / 과정", "전공 / 학습 분야"])}</section>
      <section class="panel panel-pad"><span class="panel-label"><span>03 / EXPERIENCE</span><span>CAREER</span></span>${rows(["경험 / 프로젝트", "담당 역할"])}</section>
      <section class="panel panel-pad"><span class="panel-label"><span>04 / CERTIFICATION</span><span>RECORD</span></span>${rows(["자격 / 수상", "발급 기관 / 설명"])}</section>
      <section class="panel panel-pad"><span class="panel-label"><span>05 / SKILLS</span><span>CAPABILITIES</span></span><p class="panel-copy">[보유 기술과 숙련도 입력 영역]</p><div class="skill-list">${["[DESIGN TOOL]", "[VIDEO TOOL]", "[DEVELOPMENT]", "[SKILL]"].map((x) => `<span class="skill-chip">${x}</span>`).join("")}</div></section>
      <section class="panel panel-pad"><span class="panel-label"><span>06 / RESUME</span><span>DOCUMENT</span></span><div class="resume-row"><p>[이력서 파일 또는 다운로드 링크 영역]</p><span class="card-index">PDF / —</span></div><div class="placeholder" style="margin-top:20px">RESUME PREVIEW / FILE PLACEHOLDER</div></section>
    </div>
  </div>`;
}

function workCard(project, index) {
    const category = categoryById[project.category];
    return `<a class="work-card" href="#/work/${encodeURIComponent(project.slug)}" aria-label="${esc(project.title)} 상세 페이지">
    ${placeholder(`PROJECT ${String(index + 1).padStart(2, "0")} / IMAGE`, "work-thumb")}
    <div class="work-card-body"><div class="work-meta"><span>${category.label}</span><span>${String(index + 1).padStart(2, "0")}</span></div><h3>${esc(project.title)}</h3><p>${esc(project.description)}</p><div class="card-cta"><span>VIEW PROJECT</span><span aria-hidden="true">↗</span></div></div>
  </a>`;
}

function workPage() {
    const shown =
        activeCategory === "all"
            ? projects
            : projects.filter((project) => project.category === activeCategory);
    return `<div class="page-shell">${pageTop("04 / MY WORK", "03 — 06")}${sectionHead("SELECTED WORKS", "작업 아카이브", "[작업 분야와 포트폴리오를 소개하는 문구 입력 영역]")}
    <div class="category-list" role="group" aria-label="작품 카테고리 필터">
      <button class="category-button" type="button" data-category="all" aria-pressed="${activeCategory === "all"}">ALL WORKS <span> / ${String(projects.length).padStart(2, "0")}</span></button>
      ${categories.map((category) => `<button class="category-button" type="button" data-category="${category.id}" aria-pressed="${activeCategory === category.id}">${category.label}<span> / ${category.count}</span></button>`).join("")}
    </div>
    <div class="work-grid" aria-live="polite">${shown.length ? shown.map(workCard).join("") : '<p class="empty-state">이 카테고리에 등록된 작업이 없습니다.</p>'}</div>
  </div>`;
}

function detailPage(slug) {
    const project = projects.find((item) => item.slug === slug);
    if (!project)
        return `<div class="page-shell">${pageTop("WORK DETAIL", "04 — 06")}<h1>작품을 찾을 수 없습니다.</h1><a class="button-link" href="#/work">MY WORK로 돌아가기 ↗</a></div>`;
    const category = categoryById[project.category];
    const idx = projects.indexOf(project);
    const prev = projects[(idx - 1 + projects.length) % projects.length];
    const next = projects[(idx + 1) % projects.length];
    return `<div class="page-shell">${pageTop("05 / WORK DETAIL", `PROJECT ${String(idx + 1).padStart(2, "0")}`)}
    <a class="back-link" href="#/work">← &nbsp; BACK TO MY WORK</a>
    <section class="detail-hero"><div><span class="eyebrow">${category.label}</span><h1 style="font-size:clamp(42px,7vw,82px);margin-top:22px">${esc(project.title)}</h1><p class="lead">[작품을 소개하는 문구 입력 영역]</p><div class="detail-meta"><span>ROLE / [역할]</span><span>YEAR / [연도]</span><span>TOOLS / [도구]</span></div></div><div class="detail-visual">${placeholder("PROJECT COVER IMAGE / VIDEO", "placeholder-tall")}</div></section>
    <section class="detail-section">${sectionHead("01 / PROJECT OVERVIEW", "PROJECT OVERVIEW", "[프로젝트 개요 입력 영역]")}<div class="panel panel-pad"><p class="panel-copy">[프로젝트의 배경, 목표, 담당 범위와 결과를 입력할 영역]</p></div></section>
    <section class="detail-section">${sectionHead("02 / PROCESS", "DESIGN PROCESS", "[작업 과정과 주요 단계를 설명할 영역]")}<div class="content-grid"><div>${placeholder("PROCESS IMAGE 01")}</div><div class="panel panel-pad"><span class="panel-label">PROCESS NOTE</span><h3>[단계 제목]</h3><p class="panel-copy">[조사, 기획, 제작, 개선 과정 입력 영역]</p></div></div></section>
    <section class="detail-section">${sectionHead("03 / CAPABILITIES", "TOOLS & SKILLS", "[사용한 도구와 역량을 입력할 영역]")}<div class="skill-list">${["[TOOL 01]", "[TOOL 02]", "[SKILL 01]"].map((x) => `<span class="skill-chip">${x}</span>`).join("")}</div></section>
    <section class="detail-section">${sectionHead("04 / DOCUMENT", "PROJECT DOCUMENT", "[기획서 및 관련 자료를 연결할 영역]")}<div class="panel panel-pad resume-row"><p>[문서 파일 또는 미리보기 영역]</p><span class="card-index">PDF / LINK</span></div></section>
    <div class="resume-row" style="margin-top:56px"><a class="back-link" href="#/work/${encodeURIComponent(prev.slug)}">← PREVIOUS PROJECT</a><a class="back-link" href="#/work/${encodeURIComponent(next.slug)}">NEXT PROJECT →</a></div>
  </div>`;
}

function contactPage() {
    return `<div class="page-shell">${pageTop("06 / CONTACT", "05 — 06")}${sectionHead("FINAL ENCOUNTER", "CLOSING MESSAGE", "[방문자에게 전할 마무리 문구 입력 영역]")}
    <div class="contact-grid"><div class="panel panel-pad"><span class="panel-label"><span>WORK PHILOSOPHY</span><span>NOTE</span></span><h3>[나의 작업 철학 제목]</h3><p class="panel-copy">[함께 일할 때의 태도와 일하는 방식을 소개할 영역]</p><div class="placeholder placeholder-wide" style="margin-top:24px">CLOSING VISUAL PLACEHOLDER</div><div class="contact-info" style="margin-top:24px"><div class="contact-item"><span>CONTACT INFORMATION / EMAIL</span><strong>[이메일 주소 입력 영역]</strong></div><div class="contact-item"><span>CONTACT INFORMATION / SOCIAL</span><strong>[링크 또는 연락처 입력 영역]</strong></div></div></div>
      <section class="panel panel-pad"><span class="panel-label"><span>CONTACT FORM</span><span>FORM / WIREFRAME</span></span><p class="panel-copy">[문의 안내 문구 입력 영역]</p><form class="form-grid" id="contact-form"><label>NAME<input name="name" autocomplete="name" placeholder="[이름 입력]" required /></label><label>EMAIL<input name="email" type="email" autocomplete="email" placeholder="[이메일 입력]" required /></label><label>MESSAGE<textarea name="message" placeholder="[메시지 입력]" required></textarea></label><button class="text-link" type="submit">SEND MESSAGE <span aria-hidden="true">↗</span></button><p class="form-note" id="form-note" aria-live="polite">폼은 와이어프레임이며 실제 메시지는 전송되지 않습니다.</p></form></section>
    </div>
  </div>`;
}

function currentRoute() {
    const path = decodeURIComponent(location.hash.replace(/^#\/?/, "")).split("/").filter(Boolean);
    if (!path.length || path[0] === "main") return { page: "main" };
    if (path[0] === "work" && path[1]) return { page: "detail", slug: path[1] };
    return { page: path[0] };
}

function startCinematicIntro() {
    const heroCopy = app.querySelector(".hero-copy");
    const gsap = window.gsap;
    if (!heroCopy || !gsap || prefersReducedMotion.matches) return null;

    const intro = document.createElement("div");
    intro.className = "cinematic-intro";
    intro.setAttribute("aria-hidden", "true");

    const sharkVideo = document.createElement("video");
    sharkVideo.className = "cinematic-intro__shark";
    sharkVideo.autoplay = false;
    sharkVideo.muted = true;
    sharkVideo.defaultMuted = true;
    sharkVideo.playsInline = true;
    sharkVideo.preload = "auto";
    sharkVideo.setAttribute("muted", "");
    sharkVideo.setAttribute("playsinline", "");
    sharkVideo.setAttribute("aria-hidden", "true");
    sharkVideo.tabIndex = -1;
    sharkVideo.src = "./asset/video/abyss/megalodon-approach.mp4";
    sharkVideo.load();

    const colorGrade = document.createElement("div");
    colorGrade.className = "cinematic-intro__color-grade";
    const light = document.createElement("div");
    light.className = "cinematic-intro__light";
    const veil = document.createElement("div");
    veil.className = "cinematic-intro__veil";

    const revealTargets = [
        document.querySelector(".site-header"),
        app,
        document.querySelector(".site-footer"),
    ].filter(Boolean);

    intro.append(sharkVideo, colorGrade, light, veil);
    document.body.append(intro);
    document.body.classList.add("is-cinematic-intro");

    const backgroundOverlay = document.querySelector(".main-background-overlay");
    let disposed = false;
    let timeline;

    const cleanup = () => {
        if (disposed) return;
        disposed = true;
        timeline?.kill();
        sharkVideo.pause();
        sharkVideo.removeAttribute("src");
        sharkVideo.load();
        intro.remove();
        document.body.classList.remove("is-cinematic-intro");
        document.body.classList.remove("is-cinematic-intro-reveal");
        gsap.set(revealTargets, { clearProps: "opacity,visibility" });

        if (mainBackgroundVideo) gsap.set(mainBackgroundVideo, { opacity: 0.88 });
        if (backgroundOverlay) gsap.set(backgroundOverlay, { opacity: 0.36 });
    };

    const fadeUnavailableShark = () => {
        if (!disposed) gsap.to(sharkVideo, { autoAlpha: 0, duration: 0.3, overwrite: true });
    };

    sharkVideo.addEventListener("error", fadeUnavailableShark);
    sharkVideo.addEventListener("ended", () => sharkVideo.pause(), { once: true });

    const playSharkVideo = () => {
        if (disposed) return;
        sharkVideo.autoplay = true;
        const playback = sharkVideo.play();
        if (playback?.catch) playback.catch(fadeUnavailableShark);
    };

    gsap.set(sharkVideo, { autoAlpha: 0, scale: 1.06 });
    gsap.set(light, { opacity: 0 });
    gsap.set(veil, { opacity: 0.5 });

    if (mainBackgroundVideo) gsap.set(mainBackgroundVideo, { opacity: 0.48 });
    if (backgroundOverlay) gsap.set(backgroundOverlay, { opacity: 0.66 });

    timeline = gsap.timeline({ onComplete: cleanup });

    timeline.to(mainBackgroundVideo, { opacity: 0.88, duration: 3, ease: "power2.out" }, 0);
    timeline.to(backgroundOverlay, { opacity: 0.36, duration: 3, ease: "power2.out" }, 0);
    timeline.to(veil, { opacity: 0.28, duration: 3, ease: "power2.out" }, 0);
    timeline.to(light, { opacity: 0.72, duration: 3, ease: "sine.out" }, 0);

    timeline.call(playSharkVideo, [], 3);
    timeline.to(sharkVideo, { autoAlpha: 0.82, scale: 1, duration: 1.1, ease: "power2.out" }, 3);
    timeline.to(sharkVideo, { scale: 1.025, duration: 3.9, ease: "none" }, 4.1);

    // 별도 암전 없이 영상에 포함된 암전 구간을 그대로 보여준다.
    timeline.to(sharkVideo, { autoAlpha: 0, duration: 0.8, ease: "power1.out" }, 11);
    timeline.to(light, { opacity: 0, duration: 1.2, ease: "power3.out" }, 11);
    timeline.to(veil, { opacity: 0, duration: 1.6, ease: "power3.out" }, 11);
    timeline.to(colorGrade, { opacity: 0, duration: 1.6, ease: "power3.out" }, 11);

    timeline.call(() => document.body.classList.add("is-cinematic-intro-reveal"), [], 11);
    timeline.fromTo(
        revealTargets,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 2, ease: "power3.out" },
        11,
    );

    return cleanup;
}

function render() {
    if (cinematicIntroCleanup) {
        cinematicIntroCleanup();
        cinematicIntroCleanup = null;
    }
    const route = currentRoute();
    const isMainPage = route.page === "main";
    document.body.classList.toggle("is-main", isMainPage);
    if (mainBackgroundVideo) {
        const source = mainBackgroundVideo.querySelector("source");
        if (isMainPage && source?.dataset.src) {
            if (!source.src) {
                source.src = source.dataset.src;
                mainBackgroundVideo.load();
            }
            const playback = mainBackgroundVideo.play();
            if (playback?.then) {
                playback
                    .then(() => document.body.classList.remove("is-background-video-unavailable"))
                    .catch(() => document.body.classList.add("is-background-video-unavailable"));
            }
        } else {
            mainBackgroundVideo.pause();
            if (source?.hasAttribute("src")) {
                source.removeAttribute("src");
                mainBackgroundVideo.load();
            }
        }
    }
    const pages = {
        main: homePage,
        about: aboutPage,
        profile: profilePage,
        work: workPage,
        contact: contactPage,
    };
    app.innerHTML =
        route.page === "detail" ? detailPage(route.slug) : (pages[route.page] || homePage)();
    navLinks.forEach((link) => {
        const active =
            route.page === "detail" ? link.dataset.nav === "work" : link.dataset.nav === route.page;
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
    });
    app.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
    if (isMainPage) cinematicIntroCleanup = startCinematicIntro();
}

document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    app.innerHTML = workPage();
});

document.addEventListener("submit", (event) => {
    if (event.target.id !== "contact-form") return;
    event.preventDefault();
    const note = document.querySelector("#form-note");
    if (note)
        note.textContent = "입력 확인 완료 — 와이어프레임 단계라 메시지는 전송되지 않았습니다.";
});

window.addEventListener("hashchange", render);
render();

const bubbleLayer = document.querySelector(".bubble-layer");
const randomBetween = (min, max) => min + Math.random() * (max - min);
const randomInt = (min, max) => Math.floor(randomBetween(min, max + 1));

function randomBubbleSize() {
    return Math.random() < 0.78 ? randomBetween(3, 8) : randomBetween(9, 14);
}

function createBubble(container, className, options = {}) {
    const bubble = document.createElement("span");
    bubble.className = [className, options.variant && `bubble--${options.variant}`]
        .filter(Boolean)
        .join(" ");
    bubble.style.setProperty(
        "--bubble-x",
        `${randomBetween(options.minX ?? 0, options.maxX ?? 100)}%`,
    );
    bubble.style.setProperty(
        "--bubble-size",
        `${options.weightedSize ? randomBubbleSize() : randomBetween(options.minSize ?? 4, options.maxSize ?? 10)}px`,
    );
    bubble.style.setProperty(
        "--bubble-duration",
        `${randomBetween(options.minDuration ?? 7, options.maxDuration ?? 13)}s`,
    );
    const swayRange = options.swayRange;
    bubble.style.setProperty(
        "--bubble-drift-a",
        `${randomBetween(swayRange === undefined ? -16 : -swayRange * 0.5, swayRange === undefined ? 16 : swayRange * 0.5)}px`,
    );
    bubble.style.setProperty(
        "--bubble-drift-b",
        `${randomBetween(swayRange === undefined ? -24 : -swayRange * 0.7, swayRange === undefined ? 24 : swayRange * 0.7)}px`,
    );
    bubble.style.setProperty(
        "--bubble-drift-c",
        `${randomBetween(swayRange === undefined ? -20 : -swayRange * 0.6, swayRange === undefined ? 20 : swayRange * 0.6)}px`,
    );
    const sway = randomBetween(
        swayRange === undefined ? -34 : -swayRange,
        swayRange === undefined ? 34 : swayRange,
    );
    bubble.style.setProperty("--bubble-drift-end", `${sway}px`);
    bubble.style.setProperty(
        "--bubble-opacity",
        randomBetween(options.minOpacity ?? 0.32, options.maxOpacity ?? 0.5).toFixed(2),
    );
    container.append(bubble);
    bubble.addEventListener("animationend", () => bubble.remove(), { once: true });
    if (options.maxCount) {
        const ambientBubbles = container.querySelectorAll(".bubble");
        if (ambientBubbles.length > options.maxCount) ambientBubbles[0].remove();
    }
    return bubble;
}

let backgroundBubbleTimer;
const pendingAmbientBubbleTimers = new Set();
function randomBackgroundX(edgeOnly = false) {
    const side = Math.random() < 0.5;
    if (edgeOnly) return side ? randomBetween(3, 15) : randomBetween(85, 97);
    if (Math.random() < 0.7) return side ? randomBetween(4, 18) : randomBetween(82, 96);
    return randomBetween(72, 80);
}
function makeAmbientBubble(variant, x, options) {
    return createBubble(bubbleLayer, "bubble", {
        minX: x,
        maxX: x,
        variant,
        maxCount: 36,
        ...options,
    });
}
function createBubbleCluster() {
    const count = randomInt(3, 5);
    const centerX = randomBackgroundX(true);
    for (let index = 0; index < count; index += 1) {
        const timer = window.setTimeout(
            () => {
                pendingAmbientBubbleTimers.delete(timer);
                if (prefersReducedMotion.matches || document.hidden || !bubbleLayer) return;
                makeAmbientBubble("cluster", centerX + randomBetween(-1.8, 1.8), {
                    minSize: 3,
                    maxSize: 7,
                    minDuration: 11,
                    maxDuration: 18,
                    minOpacity: 0.28,
                    maxOpacity: 0.44,
                    swayRange: 22,
                });
            },
            index === 0 ? 0 : randomBetween(90, 260) * index,
        );
        pendingAmbientBubbleTimers.add(timer);
    }
}
function scheduleBackgroundBubble() {
    if (prefersReducedMotion.matches || !bubbleLayer) return;
    backgroundBubbleTimer = window.setTimeout(
        () => {
            if (!document.hidden) {
                const roll = Math.random();
                if (roll < 0.12) {
                    createBubbleCluster();
                } else if (roll < 0.17) {
                    const x = randomBackgroundX(true);
                    makeAmbientBubble("large", x, {
                        minSize: 28,
                        maxSize: 46,
                        minDuration: 22,
                        maxDuration: 30,
                        minOpacity: 0.16,
                        maxOpacity: 0.28,
                        swayRange: 18,
                    }).style.setProperty("--bubble-blur", `${randomBetween(0.35, 0.8)}px`);
                } else if (roll < 0.42) {
                    makeAmbientBubble("medium", randomBackgroundX(), {
                        minSize: 10,
                        maxSize: 19,
                        minDuration: 15,
                        maxDuration: 23,
                        minOpacity: 0.28,
                        maxOpacity: 0.44,
                        swayRange: 30,
                    });
                } else {
                    makeAmbientBubble("small", randomBackgroundX(), {
                        weightedSize: true,
                        minDuration: 10,
                        maxDuration: 18,
                        minOpacity: 0.32,
                        maxOpacity: 0.5,
                        swayRange: 38,
                    });
                }
            }
            scheduleBackgroundBubble();
        },
        randomBetween(360, 1120),
    );
}
function stopBackgroundBubbles() {
    window.clearTimeout(backgroundBubbleTimer);
    backgroundBubbleTimer = undefined;
    pendingAmbientBubbleTimers.forEach((timer) => window.clearTimeout(timer));
    pendingAmbientBubbleTimers.clear();
    bubbleLayer?.replaceChildren();
}

if (!prefersReducedMotion.matches) {
    scheduleBackgroundBubble();
    const navLinks = document.querySelectorAll(".global-nav a[data-nav]");
    const hoverBubbleStates = [];
    navLinks.forEach((link) => {
        const state = { link, active: false, timer: undefined, emit: undefined };
        state.emit = () => {
            if (!state.active || prefersReducedMotion.matches || !link.matches(":hover")) return;
            const bubbleCount = randomInt(1, 2);
            for (let index = 0; index < bubbleCount; index += 1) {
                createBubble(link, "nav-bubble", {
                    minX: 8,
                    maxX: 92,
                    minSize: 9,
                    maxSize: 14,
                    minDuration: 1.15,
                    maxDuration: 2.35,
                    minOpacity: 0.54,
                    maxOpacity: 0.7,
                });
            }
            state.timer = window.setTimeout(state.emit, randomBetween(400, 800));
        };
        hoverBubbleStates.push(state);
        link.addEventListener("pointerenter", () => {
            if (prefersReducedMotion.matches || state.active) return;
            state.active = true;
            state.emit();
        });
        link.addEventListener("pointerleave", () => {
            state.active = false;
            window.clearTimeout(state.timer);
            state.timer = undefined;
        });
    });
    prefersReducedMotion.addEventListener("change", (event) => {
        if (event.matches) {
            stopBackgroundBubbles();
            hoverBubbleStates.forEach((state) => {
                state.active = false;
                window.clearTimeout(state.timer);
                state.timer = undefined;
                state.link.querySelectorAll(".nav-bubble").forEach((bubble) => bubble.remove());
            });
        } else {
            scheduleBackgroundBubble();
            hoverBubbleStates.forEach((state) => {
                if (state.link.matches(":hover")) {
                    state.active = true;
                    state.emit();
                }
            });
        }
    });
} else {
    bubbleLayer?.remove();
}
