import './styles/38d310b04484773c.scss'
import './styles/hero-motion.scss'
import './styles/large-screens.scss'
import './styles/overrides.scss'
import './styles/own-overrides.scss'
import * as React from "react";
import {useEffect} from "react";
import Pricing from "./Components/Pricing";
import Scenarios from "./Components/Scenarios";
import Testimonials from "./Components/Testimonials";
import Integrations from "./Components/Integrations";
import ContactForm from "./Components/ContactForm";

export default function App() {
  useEffect(() => {
    // 1. Sticky Header
    const header = document.getElementById("header");
    if (header) {
      let queued = false;
      const update = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
        queued = false;
      };
      const onScroll = () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(update);
      };
      window.addEventListener("scroll", onScroll, {passive: true});
      update();
      return () => window.removeEventListener("scroll", onScroll);
    }
  }, []);

  useEffect(() => {
    // 2. Marquee RAF
    const track = document.querySelector(".dds-marquee-track");
    if (!track) return;
    const section = track.closest(".dds-marquee");
    const setVis = (v: boolean) => {
      if (section) section.classList.toggle("is-visible", v);
    };
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((es) => {
        es.forEach((e) => {
          setVis(e.isIntersecting);
        });
      }, {rootMargin: "100px"});
      observer.observe(track);
      return () => observer.disconnect();
    } else {
      setVis(true);
    }
  }, []);

  useEffect(() => {
    // 3. Section Reveal
    const targets = document.querySelectorAll("#hero, #logos, #process, #pricing, #use-cases, #scenarios, #compare, #testimonials, #features, #integrations, #roadmap, #faq, #contact, #cta, #footer");
    if (!targets.length) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    targets.forEach((el) => {
      el.classList.add("dds-reveal");
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          if (entry.target.id === "logos") {
            entry.target.classList.add("is-logos-revealed");
          }
          io.unobserve(entry.target);
        }
      });
    }, {threshold: 0.12, rootMargin: "0px 0px -8% 0px"});
    targets.forEach((el) => {
      io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  useEffect(() => {
    // 4. Menu Outside Close
    const handleOutsideClick = (e: MouseEvent) => {
      const t = document.getElementById("dds-main-toggle") as HTMLInputElement;
      if (!t || !t.checked) return;
      const target = e.target as HTMLElement;
      const inMenu = target.closest ? target.closest(".dds-main-menu") : null;
      if (inMenu) {
        if (target.closest("a")) t.checked = false;
        return;
      }
      if (target === t || (target.closest && target.closest(".dds-main-bar"))) return;
      t.checked = false;
    };
    document.addEventListener("click", handleOutsideClick, true);
    return () => document.removeEventListener("click", handleOutsideClick, true);
  }, []);

  useEffect(() => {
    // 5. Use Cases Autoplay
    const root = document.getElementById("use-cases");
    if (!root) return;
    const TAB_COUNT = 5;
    const DURATION = 8000;
    let tabIndex = 0;
    let pointIndex = 0;
    let rafId: number | null = null;
    let startTime: number | null = null;

    const sets = root.querySelectorAll(".dds-tabs-points-set");
    const mediaEls = root.querySelectorAll(".dds-tabs-media");

    const getPointsCount = (tIdx: number) => {
      const set = sets[tIdx];
      return set ? set.children.length : 0;
    };

    const activeCard = () => {
      const set = sets[tabIndex];
      return set ? set.children[pointIndex] : null;
    };

    const applyState = () => {
      const radio = document.getElementById("uc-tab-" + (tabIndex + 1)) as HTMLInputElement;
      if (radio) radio.checked = true;
      const tabGroup = root.querySelector(".dds-tabs-group");
      const activeTab = radio ? root.querySelector('label[for="' + radio.id + '"]') as HTMLElement : null;

      if (tabGroup && activeTab && window.matchMedia("(min-width: 768px) and (max-width: 1023px)").matches) {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const targetLeft = activeTab.offsetLeft - (tabGroup.clientWidth - activeTab.offsetWidth) / 2;
        tabGroup.scrollTo({left: Math.max(0, targetLeft), behavior: reduceMotion ? "auto" : "smooth"});
      }
      let activeMedia: string | null = null;
      for (let si = 0; si < sets.length; si++) {
        const cards = sets[si].children;
        const isCurrentSet = si === tabIndex;

        for (let ci = 0; ci < cards.length; ci++) {
          const isActive = isCurrentSet && ci === pointIndex;
          cards[ci].classList.toggle("dds-tabs-card--active", isActive);
          const fill = cards[ci].querySelector(".dds-tabs-card-progress-fill") as HTMLElement;
          if (fill) {
            fill.style.transform = "scaleX(0)";
            fill.style.backgroundPosition = "100% 0";
          }
          if (isActive) activeMedia = cards[ci].getAttribute("data-media");
        }
      }
      for (let mi = 0; mi < mediaEls.length; mi++) {
        mediaEls[mi].classList.toggle("dds-tabs-media--active", mediaEls[mi].getAttribute("data-media") === activeMedia);
      }
    };

    const tick = (ts: number) => {
      if (startTime === null) startTime = ts;
      const progress = Math.min((ts - startTime) / DURATION, 1);
      const card = activeCard();
      if (card) {
        const fill = card.querySelector(".dds-tabs-card-progress-fill") as HTMLElement;
        if (fill) {
          fill.style.transform = "scaleX(" + progress + ")";
          fill.style.backgroundPosition = (100 - progress * 100) + "% 0";
        }
      }
      if (progress >= 1) {
        pointIndex++;
        if (pointIndex >= getPointsCount(tabIndex)) {
          pointIndex = 0;
          tabIndex = (tabIndex + 1) % TAB_COUNT;
        }
        applyState();
        startTime = null;
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    const restart = () => {
      if (rafId) cancelAnimationFrame(rafId);
      startTime = null;
      applyState();
      rafId = requestAnimationFrame(tick);
    };

    const goTo = (newTab: number, newPoint: number) => {
      if (newTab < 0 || newTab >= TAB_COUNT) return;
      const count = getPointsCount(newTab);
      if (newPoint < 0 || newPoint >= count) newPoint = 0;

      if (tabIndex === newTab && pointIndex === newPoint) return;

      tabIndex = newTab;
      pointIndex = newPoint;
      restart();
    };

    const tabLabels = root.querySelectorAll(".dds-tabs-tab");
    tabLabels.forEach((label, idx) => {
      label.addEventListener("click", () => {
        if (tabIndex !== idx) {
          goTo(idx, 0);
        }
      });
    });

    for (let i = 1; i <= TAB_COUNT; i++) {
      const radio = document.getElementById("uc-tab-" + i) as HTMLInputElement;
      if (radio) {
        radio.addEventListener("change", () => {
          if (radio.checked && tabIndex !== i - 1) {
            goTo(i - 1, 0);
          }
        });
      }
    }

    for (let s = 0; s < sets.length; s++) {
      const cards = sets[s].children;
      for (let c = 0; c < cards.length; c++) {
        const el = cards[c] as HTMLElement;
        el.setAttribute("tabindex", "0");
        el.setAttribute("role", "button");
        el.addEventListener("click", () => goTo(s, c));
        el.addEventListener("keydown", (e: KeyboardEvent) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            goTo(s, c);
          }
        });
      }
    }

    // Mobile swipe
    const POINTS_PER_TAB = 4;
    const step = (delta: number) => {
      const total = TAB_COUNT * POINTS_PER_TAB;
      let flat = tabIndex * POINTS_PER_TAB + pointIndex + delta;
      flat = ((flat % total) + total) % total;
      goTo(Math.floor(flat / POINTS_PER_TAB), flat % POINTS_PER_TAB);
    };

    const panel = root.querySelector(".dds-tabs-panel") as HTMLElement;
    if (panel) {
      let startX = 0, startY = 0, axis: string | null = null, swiped = false, swipeAnimTimer: any = null;

      panel.addEventListener("touchstart", (e: TouchEvent) => {
        if (e.touches.length !== 1 || !window.matchMedia("(max-width: 767px)").matches) {
          axis = "off";
          return;
        }
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        axis = null;
        swiped = false;
      }, {passive: true});

      panel.addEventListener("touchmove", (e: TouchEvent) => {
        if (axis !== null || e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - startX;
        const dy = e.touches[0].clientY - startY;
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      }, {passive: true});

      panel.addEventListener("touchend", (e: TouchEvent) => {
        if (axis !== "x") return;
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) < 40) return;
        swiped = true;
        panel.setAttribute("data-swipe", dx < 0 ? "next" : "prev");
        step(dx < 0 ? 1 : -1);
        window.clearTimeout(swipeAnimTimer);
        swipeAnimTimer = window.setTimeout(() => {
          panel.removeAttribute("data-swipe");
        }, 280);
      }, {passive: true});

      panel.addEventListener("click", (e: MouseEvent) => {
        if (!swiped) return;
        swiped = false;
        e.preventDefault();
        e.stopPropagation();
      }, true);
    }

    applyState();
    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    // 6. Mobile Lightbox
    const MQ = "(max-width: 767px)";
    const SELECTOR = "#hero .dds-app-preview-shot, #use-cases .dds-tabs-panel";
    let box: HTMLElement | null = null;
    let img: HTMLImageElement | null = null;
    let lastFocus: HTMLElement | null = null;
    let savedScrollY = 0;

    const isMobile = () => window.matchMedia && window.matchMedia(MQ).matches;

    const toggleZoom = () => {
      if (!box) return;
      const scroll = box.querySelector(".dds-lightbox-scroll");
      box.classList.toggle("is-zoomed");
      if (box.classList.contains("is-zoomed") && scroll) {
        scroll.scrollLeft = (scroll.scrollWidth - scroll.clientWidth) / 2;
      }
    };

    const close = () => {
      if (!box || !box.classList.contains("is-open")) return;
      box.classList.remove("is-visible");
      document.documentElement.classList.remove("dds-lightbox-locked");
      document.body.style.top = "";
      document.documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, savedScrollY);
      document.documentElement.style.scrollBehavior = "";
      window.setTimeout(() => {
        if (box) box.classList.remove("is-open", "is-zoomed");
        if (img) img.removeAttribute("src");
      }, 200);
      if (lastFocus && lastFocus.focus) lastFocus.focus({preventScroll: true});
    };

    const captionFor = (hit: HTMLElement) => {
      if (hit.closest("#hero")) return {title: "Главная страница платформы", desc: ""};
      if (!hit.closest("#use-cases")) return null;
      const card = document.querySelector("#use-cases .dds-tabs-card--active");
      if (!card) return null;
      const title = card.querySelector(".dds-tabs-card-title") as HTMLElement;
      const desc = card.querySelector(".dds-tabs-card-desc") as HTMLElement;
      return {
        title: title ? title.innerText.trim() : "",
        desc: desc ? desc.innerText.trim() : ""
      };
    };

    const openLightbox = (src: string, caption: any) => {
      if (!box) {
        box = document.createElement("div");
        box.className = "dds-lightbox";
        box.setAttribute("role", "dialog");
        box.setAttribute("aria-modal", "true");
        box.setAttribute("aria-label", "Просмотр изображения");
        box.innerHTML =
          '<div class="dds-lightbox-scroll"><img class="dds-lightbox-img" alt=""></div>' +
          '<button type="button" class="dds-lightbox-close" aria-label="Закрыть">✕</button>' +
          '<div class="dds-lightbox-caption">' +
          '<p class="dds-lightbox-caption-title"></p>' +
          '<p class="dds-lightbox-caption-desc"></p>' +
          '</div>';
        img = box.querySelector(".dds-lightbox-img") as HTMLImageElement;
        box.querySelector(".dds-lightbox-close")?.addEventListener("click", close);
        img.addEventListener("click", (e) => {
          e.stopPropagation();
          toggleZoom();
        });
        box.addEventListener("click", close);
        document.body.appendChild(box);
      }
      lastFocus = document.activeElement as HTMLElement;
      savedScrollY = window.scrollY;
      const titleEl = box.querySelector(".dds-lightbox-caption-title") as HTMLElement;
      const descEl = box.querySelector(".dds-lightbox-caption-desc") as HTMLElement;
      titleEl.textContent = caption ? caption.title : "";
      descEl.textContent = caption ? caption.desc : "";
      box.classList.toggle("has-caption", !!(caption && (caption.title || caption.desc)));
      if (img) img.src = src;
      box.classList.remove("is-zoomed");
      box.classList.add("is-open");
      document.body.style.top = -savedScrollY + "px";
      document.documentElement.classList.add("dds-lightbox-locked");
      requestAnimationFrame(() => {
        box?.classList.add("is-visible");
      });
      (box.querySelector(".dds-lightbox-close") as HTMLElement)?.focus({preventScroll: true});
    };

    const handleDocClick = (e: MouseEvent) => {
      if (!isMobile()) return;
      const target = e.target as HTMLElement;
      const hit = target.closest ? target.closest(SELECTOR) as HTMLElement : null;
      if (!hit) return;
      const source = hit.matches("img")
        ? hit as HTMLImageElement
        : hit.querySelector(".dds-tabs-media--active") as HTMLImageElement || hit.querySelector("img") as HTMLImageElement;
      if (!source || !source.currentSrc && !source.src) return;
      e.preventDefault();
      openLightbox(source.currentSrc || source.src, captionFor(hit));
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };

    const handleResize = () => {
      if (!isMobile()) close();
    };

    document.addEventListener("click", handleDocClick);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("click", handleDocClick);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
      if (box && box.parentNode) {
        box.parentNode.removeChild(box);
      }
    };
  }, []);

  return (
    <>
      <section className="header dds-header dds-main" id="header">
        <input className="dds-main-toggle" id="dds-main-toggle" type="checkbox" aria-hidden="true"/>
        <div className="dds-main-bar">
          <a className="dds-main-logo" href="/public" aria-label="Снэпбилд" target="_self">
            <img src="public/logos/logo-snapbuild.svg" data-cms-logo="" data-cms-image="header.logo" alt="Снэпбилд" width="153" height="22"/>
          </a>
          <nav className="dds-main-nav" aria-label="Основная навигация">
            <a className="dds-main-link" href="#process"><span>Продукт</span></a>
            <a className="dds-main-link" href="#use-cases"><span>Возможности</span></a>
            <a className="dds-main-link" href="#features"><span>Безопасность</span></a>
            <a className="dds-main-link" href="#faq"><span>FAQ</span></a>
          </nav>
          <div className="dds-main-actions">
            <a className="dds-btn dds-btn--l dds-btn--secondary dds-main-demo" href="https://builder.snapbuild.ru/" target="_self"><span>Начать сейчас</span></a>
            <label className="dds-main-burger" htmlFor="dds-main-toggle" role="button" aria-controls="dds-main-menu" aria-expanded="false" aria-label="Открыть меню"><span className="dds-main-burger-icon"></span></label>
          </div>
        </div>
        <nav className="dds-main-menu" id="dds-main-menu" aria-label="Мобильная навигация" aria-hidden="true">
          <a className="dds-main-menu-link" href="#use-cases"><span>Возможности</span></a>
          <a className="dds-main-menu-link" href="#process"><span>Продукт</span></a>
          <a className="dds-main-menu-link" href="#features"><span>Безопасность</span></a>
          <a className="dds-main-menu-link" href="#faq"><span>FAQ</span></a>
          <a className="dds-btn dds-btn--l dds-btn--secondary" href="https://builder.snapbuild.ru/"><span>Начать сейчас</span></a>
        </nav>
      </section>

      <section className="hero dds-app-preview dds-reveal is-visible" data-cms-section="hero.app-preview" data-section-id="019f8703-47cb-764d-a38e-b7781ba86d98" data-template-id="a271bc92-1b82-5fa8-ac69-76260677f17b" id="hero">
        <div className="dds-app-preview-card">
          <div className="dds-app-preview-inner">
            <div className="dds-app-preview-intro">
              <div className="dds-app-preview-heading">
                <h1 className="dds-app-preview-title">Платформа, где все создается в рамках вашего бренда и дизайн-системы</h1>
                <p className="dds-app-preview-subtitle">Подключите дизайн-систему к Снэпбилду, чтобы каждый участник команды мог создавать профессиональные материалы в фирменном стиле за минуты, а не дни.</p>
              </div>
              <a className="dds-app-preview-cta" href="https://builder.snapbuild.ru/page/019f7fde-d606-7e57-beda-3b163e5f28f3/019f7fde-df04-7ed1-b554-24792c0e689c" target="_blank" rel="noopener noreferrer"><span className="dds-app-preview-cta-text">Начать сейчас</span></a>
            </div>
            <div className="dds-app-preview-media">
              <img className="dds-app-preview-shot" src="public/images/hero-snapbuild-2026-08-07-v2.webp" alt=""/>
            </div>
          </div>
        </div>
      </section>

      <section className="logos dds-logos dds-marquee" data-cms-section="logos.marquee" data-section-id="019f8703-47cb-7669-a38e-b7781c7e8174" data-template-id="e49c66ed-927c-5596-8eb2-bd01ea1cbc23" id="logos">
        <p className="dds-marquee-eyebrow" data-cms-key="logos.eyebrow">С платформой работают команды, для которых бренд — закон</p>
        <div className="dds-marquee-track" data-marquee-built="">
          <div className="dds-marquee-content">
            <div className="dds-marquee-item dds-marquee-item-3" style={{"--logo-index": 0} as React.CSSProperties}>
              <img src="public/logos/logo-ozon.svg" data-cms-image="logos.marquee.asset-3" data-cms-no-generate="" alt=""/>
            </div>
            <div className="dds-marquee-item dds-marquee-item-4" style={{"--logo-index": 1} as React.CSSProperties}>
              <img src="public/logos/logo-t2.svg" data-cms-image="logos.marquee.asset-4" data-cms-no-generate="" alt=""/>
            </div>
            <div className="dds-marquee-item dds-marquee-item-7" style={{"--logo-index": 2} as React.CSSProperties}>
              <img src="public/logos/logo-avito.svg" data-cms-image="logos.marquee.asset-7" data-cms-no-generate="" alt=""/>
            </div>
            <div className="dds-marquee-item dds-marquee-item-8" style={{"--logo-index": 3} as React.CSSProperties}>
              <img src="public/logos/logo-cian.svg" data-cms-image="logos.marquee.asset-8" data-cms-no-generate="" alt=""/>
            </div>
            <div className="dds-marquee-item dds-marquee-item-10" style={{"--logo-index": 4} as React.CSSProperties}>
              <img src="public/logos/logo-lenta.svg" data-cms-image="logos.marquee.asset-10" data-cms-no-generate="" alt=""/>
            </div>
          </div>
          <div className="dds-marquee-content" aria-hidden="true">
            <div className="dds-marquee-item dds-marquee-item-3" style={{"--logo-index": 5} as React.CSSProperties}><img src="public/logos/logo-ozon.svg" width="100%" height="100%" alt=""/></div>
            <div className="dds-marquee-item dds-marquee-item-4" style={{"--logo-index": 6} as React.CSSProperties}><img src="public/logos/logo-t2.svg" width="100%" height="100%" alt=""/></div>
            <div className="dds-marquee-item dds-marquee-item-7" style={{"--logo-index": 7} as React.CSSProperties}><img src="public/logos/logo-avito.svg" width="100%" height="100%" alt=""/></div>
            <div className="dds-marquee-item dds-marquee-item-8" style={{"--logo-index": 8} as React.CSSProperties}><img src="public/logos/logo-cian.svg" width="100%" height="100%" alt=""/></div>
            <div className="dds-marquee-item dds-marquee-item-10" style={{"--logo-index": 9} as React.CSSProperties}><img src="public/logos/logo-lenta.svg" width="100%" height="100%" alt=""/></div>
          </div>
        </div>
      </section>

      <section className="process dds-steps" data-cms-section="process.steps" data-section-id="019f8703-47cb-7679-a38e-b7781d2af330" data-template-id="02ea9305-ca82-5c8b-a776-2621cc40e43e" id="process">
        <div className="dds-steps-header">
          <h2 className="dds-steps-title"><span className="dds-steps-wide" data-cms-key="process.title" data-cms-generation-group="process.title">Одна платформа&nbsp;— весь маркетинг</span><span className="dds-steps-narrow" data-cms-key="process.titleMobile" data-cms-generation-group="process.title">Одна платформа&nbsp;—<br/>весь маркетинг</span></h2>
          <p className="dds-steps-subtitle" data-cms-key="process.subtitle">Сайты, изображения, видео, баннеры и презентации — из одной идеи, в вашем стиле</p>
        </div>
        <div className="dds-steps-grid">

          <ProcessCard
            number={1}
            image={<img src="public/images/section-platform-1.webp" className="dds-steps-media dds-steps-media--1" data-cms-image="process.step1.image" alt=""/>}
            title={<>Дизайн-система&nbsp;— ядро платформы</>}
            titleMobile={<>Дизайн-система Снэпбилд</>}
            description={<>Ваши компоненты, цвета и&nbsp;шрифты&nbsp;— единственный источник стиля</>}
            descriptionMobile={<>Ваши компоненты, цвета и&nbsp;шрифты&nbsp;— единственный источник стиля</>}
          />

          <ProcessCard
            number={2}
            image={
              <picture className="dds-steps-picture">
                <source media="(max-width: 767px)" srcSet="public/images/section-platform-2-mobile.webp"/>
                <source media="(max-width: 1023px)" srcSet="public/images/section-platform-2-tablet.webp"/>
                <img src="public/images/section-platform-2.webp" className="dds-steps-media dds-steps-media--2" data-cms-image="process.step2.image" alt=""/>
              </picture>
            }
            title={<>Гибкая конфигурация</>}
            titleMobile={<>Гибкая конфигурация</>}
            description={<>Правила бренда задаются один раз&nbsp;— работают в&nbsp;каждой генерации</>}
            descriptionMobile={<>Правила бренда задаются один раз&nbsp;— работают в&nbsp;каждой генерации</>}
          />

          <ProcessCard
            number={3}
            image={<img src="public/images/section-platform-3.webp" className="dds-steps-media dds-steps-media--3" data-cms-image="process.step3.image" alt=""/>}
            title={<>Соответствие по&nbsp;умолчанию</>}
            titleMobile={<>Соответствие по&nbsp;умолчанию</>}
            description={<>AI&nbsp;не&nbsp;может нарушить бренд: сайты, изображения, видео, баннеры и&nbsp;презентации&nbsp;— строго по&nbsp;вашим правилам</>}
            descriptionMobile={<>AI&nbsp;не&nbsp;может нарушить бренд: сайты, изображения, видео, баннеры и&nbsp;презентации&nbsp;— строго по&nbsp;вашим правилам</>}
          />

        </div>
      </section>

      <Pricing />

      <section className="use-cases dds-use-cases dds-tabs" data-cms-section="use-cases.tabs" data-section-id="019f8703-47cb-7689-a38e-b7781d811c91" data-template-id="ad505775-7616-5cfe-b331-f54469d638ec" id="use-cases">
        <input type="radio" name="uc-tabs" id="uc-tab-1" className="dds-tabs-radio" checked/>
        <input type="radio" name="uc-tabs" id="uc-tab-2" className="dds-tabs-radio"/>
        <input type="radio" name="uc-tabs" id="uc-tab-3" className="dds-tabs-radio"/>
        <input type="radio" name="uc-tabs" id="uc-tab-4" className="dds-tabs-radio"/>
        <input type="radio" name="uc-tabs" id="uc-tab-5" className="dds-tabs-radio"/>
        <div className="dds-tabs-inner">
          <div className="dds-tabs-header">
            <h2 className="dds-tabs-title"><span className="dds-tabs-wide" data-cms-key="use-cases.title">Любой контент в&nbsp;фирменном стиле за&nbsp;считанные минуты</span><span className="dds-tabs-narrow" data-cms-key="use-cases.title-narrow">Любой контент в&nbsp;фирменном стиле за&nbsp;считанные минуты</span></h2>
            <div className="dds-tabs-group" role="tablist">
              <label htmlFor="uc-tab-1" className="dds-tabs-tab" data-cms-key="use-cases.tab1">Сайты</label>
              <label htmlFor="uc-tab-2" className="dds-tabs-tab" data-cms-key="use-cases.tab2">Изображения</label>
              <label htmlFor="uc-tab-3" className="dds-tabs-tab" data-cms-key="use-cases.tab3">Видео</label>
              <label htmlFor="uc-tab-4" className="dds-tabs-tab" data-cms-key="use-cases.tab4">Баннеры</label>
              <label htmlFor="uc-tab-5" className="dds-tabs-tab" data-cms-key="use-cases.tab5">Презентации</label>
            </div>
          </div>
          <div className="dds-tabs-body">
            <div className="dds-tabs-points">
              <div className="dds-tabs-points-set dds-tabs-points-set--1">
                <article className="dds-tabs-card dds-tabs-card--active" data-media="tab1-item1">
                  <h3 className="dds-tabs-card-title" data-cms-key="use-cases.item1.title">Результат за один запрос</h3>
                  <p className="dds-tabs-card-desc" data-cms-key="use-cases.item1.desc"><span>Отправляйте документ или ссылку на&nbsp;описание продукта&nbsp;— платформа собирает структуру</span></p>
                  <div className="dds-tabs-card-progress">
                    <div className="dds-tabs-card-progress-fill"></div>
                  </div>
                </article>
                <article className="dds-tabs-card" data-media="tab1-item2">
                  <h3 className="dds-tabs-card-title" data-cms-key="use-cases.item2.title">Страница за минуту</h3>
                  <p className="dds-tabs-card-desc" data-cms-key="use-cases.item2.desc"><span>В&nbsp;вашей дизайн-системе, с&nbsp;вашими шрифтами, сеткой и&nbsp;компонентами</span></p>
                  <div className="dds-tabs-card-progress">
                    <div className="dds-tabs-card-progress-fill"></div>
                  </div>
                </article>
                <article className="dds-tabs-card" data-media="tab1-item3">
                  <h3 className="dds-tabs-card-title" data-cms-key="use-cases.item3.title">AI или визуальный редактор</h3>
                  <p className="dds-tabs-card-desc" data-cms-key="use-cases.item3.desc"><span>Меняйте контент через чат или редактируйте вручную</span></p>
                  <div className="dds-tabs-card-progress">
                    <div className="dds-tabs-card-progress-fill"></div>
                  </div>
                </article>
                <article className="dds-tabs-card" data-media="tab1-item4">
                  <h3 className="dds-tabs-card-title" data-cms-key="use-cases.item4.title">Адаптация под ЦА за один клик</h3>
                  <p className="dds-tabs-card-desc" data-cms-key="use-cases.item4.desc"><span>Версия сайта под&nbsp;новый сегмент без&nbsp;работы дизайнеров и&nbsp;копирайтеров</span></p>
                  <div className="dds-tabs-card-progress">
                    <div className="dds-tabs-card-progress-fill"></div>
                  </div>
                </article>
              </div>
              <div className="dds-tabs-points-set dds-tabs-points-set--2">
                <article className="dds-tabs-card" data-media="tab2-item1">
                  <h3 className="dds-tabs-card-title" data-cms-key="use-cases.tab2.item1.title">В стиле и цвете бренда</h3>
                  <p className="dds-tabs-card-desc" data-cms-key="use-cases.tab2.item1.desc"><span>Изображения по&nbsp;композиционным правилам вашей дизайн-системы</span></p>
                  <div className="dds-tabs-card-progress">
                    <div className="dds-tabs-card-progress-fill"></div>
                  </div>
                </article>
                <article className="dds-tabs-card" data-media="tab2-item2">
                  <h3 className="dds-tabs-card-title" data-cms-key="use-cases.tab2.item2.title">Попадание с первой генерации</h3>
                  <p className="dds-tabs-card-desc" data-cms-key="use-cases.tab2.item2.desc"><span>Без&nbsp;часов промптинга и&nbsp;поиска на&nbsp;стоках</span></p>
                  <div className="dds-tabs-card-progress">
                    <div className="dds-tabs-card-progress-fill"></div>
                  </div>
                </article>
                <article className="dds-tabs-card" data-media="tab2-item3">
                  <h3 className="dds-tabs-card-title" data-cms-key="use-cases.tab2.item3.title">Редактирование объектов</h3>
                  <p className="dds-tabs-card-desc" data-cms-key="use-cases.tab2.item3.desc"><span>Меняйте композицию и&nbsp;удаляйте элементы прямо на&nbsp;изображении</span></p>
                  <div className="dds-tabs-card-progress">
                    <div className="dds-tabs-card-progress-fill"></div>
                  </div>
                </article>
                <article className="dds-tabs-card" data-media="tab2-item4">
                  <h3 className="dds-tabs-card-title" data-cms-key="use-cases.tab2.item4.title">Любой стиль и формат</h3>
                  <p className="dds-tabs-card-desc" data-cms-key="use-cases.tab2.item4.desc"><span>Портреты, иллюстрации, обложки&nbsp;— в&nbsp;нужном соотношении, до&nbsp;4K</span></p>
                  <div className="dds-tabs-card-progress">
                    <div className="dds-tabs-card-progress-fill"></div>
                  </div>
                </article>
              </div>
              <div className="dds-tabs-points-set dds-tabs-points-set--3">
                <article className="dds-tabs-card" data-media="tab3-item1">
                  <h3 className="dds-tabs-card-title" data-cms-key="use-cases.tab3.item1.title">Изображения как ключевые кадры</h3>
                  <p className="dds-tabs-card-desc" data-cms-key="use-cases.tab3.item1.desc"><span>Используйте графику из&nbsp;модуля изображений напрямую</span></p>
                  <div className="dds-tabs-card-progress">
                    <div className="dds-tabs-card-progress-fill"></div>
                  </div>
                </article>
                <article className="dds-tabs-card" data-media="tab3-item2">
                  <h3 className="dds-tabs-card-title" data-cms-key="use-cases.tab3.item2.title">Контроль качества и формата</h3>
                  <p className="dds-tabs-card-desc" data-cms-key="use-cases.tab3.item2.desc"><span>Длительность, соотношение, качество&nbsp;— под&nbsp;площадку</span></p>
                  <div className="dds-tabs-card-progress">
                    <div className="dds-tabs-card-progress-fill"></div>
                  </div>
                </article>
                <article className="dds-tabs-card" data-media="tab3-item3">
                  <h3 className="dds-tabs-card-title" data-cms-key="use-cases.tab3.item3.title">Сохранение стиля и композиции</h3>
                  <p className="dds-tabs-card-desc" data-cms-key="use-cases.tab3.item3.desc"><span>AI удерживает визуальную целостность ролика</span></p>
                  <div className="dds-tabs-card-progress">
                    <div className="dds-tabs-card-progress-fill"></div>
                  </div>
                </article>
                <article className="dds-tabs-card" data-media="tab3-item4">
                  <h3 className="dds-tabs-card-title" data-cms-key="use-cases.tab3.item4.title">Один сценарий — десятки адаптаций</h3>
                  <p className="dds-tabs-card-desc" data-cms-key="use-cases.tab3.item4.desc"><span>Версии под&nbsp;популярные форматы соцсетей и&nbsp;рекламные площадки</span></p>
                  <div className="dds-tabs-card-progress">
                    <div className="dds-tabs-card-progress-fill"></div>
                  </div>
                </article>
              </div>
              <div className="dds-tabs-points-set dds-tabs-points-set--4">
                <article className="dds-tabs-card" data-media="tab4-item1">
                  <h3 className="dds-tabs-card-title">Креативы из одной идеи</h3>
                  <p className="dds-tabs-card-desc"><span>Готовые баннеры в&nbsp;фирменном стиле для&nbsp;любой кампании</span></p>
                  <div className="dds-tabs-card-progress">
                    <div className="dds-tabs-card-progress-fill"></div>
                  </div>
                </article>
                <article className="dds-tabs-card" data-media="tab4-item2">
                  <h3 className="dds-tabs-card-title">Все размеры автоматически</h3>
                  <p className="dds-tabs-card-desc"><span>Выбирайте готовые размеры для&nbsp;популярных площадок или&nbsp;задавайте собственные&nbsp;— без&nbsp;ручной пересборки</span></p>
                  <div className="dds-tabs-card-progress">
                    <div className="dds-tabs-card-progress-fill"></div>
                  </div>
                </article>
                <article className="dds-tabs-card" data-media="tab4-item3">
                  <h3 className="dds-tabs-card-title">Текст и графика под контролем</h3>
                  <p className="dds-tabs-card-desc"><span>Редактируйте оффер, композицию и&nbsp;визуальные акценты</span></p>
                  <div className="dds-tabs-card-progress">
                    <div className="dds-tabs-card-progress-fill"></div>
                  </div>
                </article>
                <article className="dds-tabs-card" data-media="tab4-item4">
                  <h3 className="dds-tabs-card-title">Экспорт под площадку</h3>
                  <p className="dds-tabs-card-desc"><span>Форматы и&nbsp;вес файлов соответствуют требованиям размещения</span></p>
                  <div className="dds-tabs-card-progress">
                    <div className="dds-tabs-card-progress-fill"></div>
                  </div>
                </article>
              </div>
              <div className="dds-tabs-points-set dds-tabs-points-set--5">
                <article className="dds-tabs-card" data-media="tab5-item1">
                  <h3 className="dds-tabs-card-title">Презентация из запроса</h3>
                  <p className="dds-tabs-card-desc"><span>Платформа собирает структуру и&nbsp;черновик слайдов</span></p>
                  <div className="dds-tabs-card-progress">
                    <div className="dds-tabs-card-progress-fill"></div>
                  </div>
                </article>
                <article className="dds-tabs-card" data-media="tab5-item2">
                  <h3 className="dds-tabs-card-title">В вашей дизайн-системе</h3>
                  <p className="dds-tabs-card-desc"><span>Шрифты, сетки и&nbsp;компоненты применяются автоматически</span></p>
                  <div className="dds-tabs-card-progress">
                    <div className="dds-tabs-card-progress-fill"></div>
                  </div>
                </article>
                <article className="dds-tabs-card" data-media="tab5-item3">
                  <h3 className="dds-tabs-card-title">Редактирование через AI</h3>
                  <p className="dds-tabs-card-desc"><span>Меняйте отдельный слайд или всю историю через чат</span></p>
                  <div className="dds-tabs-card-progress">
                    <div className="dds-tabs-card-progress-fill"></div>
                  </div>
                </article>
                <article className="dds-tabs-card" data-media="tab5-item4">
                  <h3 className="dds-tabs-card-title">Экспорт в нужном формате</h3>
                  <p className="dds-tabs-card-desc"><span>Собирайте презентации для&nbsp;встречи, рассылки или публикации</span></p>
                  <div className="dds-tabs-card-progress">
                    <div className="dds-tabs-card-progress-fill"></div>
                  </div>
                </article>
              </div>
            </div>
            <div className="dds-tabs-panel">
              <img className="dds-tabs-media dds-tabs-media--active dds-tabs-media--tab1-item1" data-media="tab1-item1" src="public/images/use-cases-tab1-item1.webp" alt="" width={2880} height={1620}/>
              <img className="dds-tabs-media dds-tabs-media--tab1-item2" data-media="tab1-item2" src="public/images/use-cases-tab1-item2.webp" alt="" width={2880} height={1620}/>
              <img className="dds-tabs-media dds-tabs-media--tab1-item3" data-media="tab1-item3" src="public/images/use-cases-tab1-item3.webp" alt="" width={2880} height={1620}/>
              <img className="dds-tabs-media dds-tabs-media--tab1-item4" data-media="tab1-item4" src="public/images/use-cases-tab1-item4.webp" alt="" width={2880} height={1620}/>
              <img className="dds-tabs-media dds-tabs-media--tab2-item1" data-media="tab2-item1" src="public/images/use-cases-tab2-item1.webp" alt="" width={2880} height={1620}/>
              <img className="dds-tabs-media dds-tabs-media--tab2-item2" data-media="tab2-item2" src="public/images/use-cases-tab2-item2.webp" alt="" width={2880} height={1620}/>
              <img className="dds-tabs-media dds-tabs-media--tab2-item3" data-media="tab2-item3" src="public/images/use-cases-tab2-item3.webp" alt="" width={2880} height={1620}/>
              <img className="dds-tabs-media dds-tabs-media--tab2-item4" data-media="tab2-item4" src="public/images/use-cases-tab2-item4.webp" alt="" width={2880} height={1620}/>
              <img className="dds-tabs-media dds-tabs-media--tab3-item1" data-media="tab3-item1" src="public/images/use-cases-tab3-item1.webp" alt="" width={2880} height={1620}/>
              <img className="dds-tabs-media dds-tabs-media--tab3-item2" data-media="tab3-item2" src="public/images/use-cases-tab3-item2.webp" alt="" width={2880} height={1620}/>
              <img className="dds-tabs-media dds-tabs-media--tab3-item3" data-media="tab3-item3" src="public/images/use-cases-tab3-item3.webp" alt="" width={2880} height={1620}/>
              <img className="dds-tabs-media dds-tabs-media--tab3-item4" data-media="tab3-item4" src="public/images/use-cases-tab3-item4.webp" alt="" width={2880} height={1620}/>
              <img className="dds-tabs-media dds-tabs-media--tab4-item1" data-media="tab4-item1" src="public/images/use-cases-tab4-item1.webp" alt="" width={2880} height={1620}/>
              <img className="dds-tabs-media dds-tabs-media--tab4-item2" data-media="tab4-item2" src="public/images/use-cases-tab4-item2.webp" alt="" width={2880} height={1620}/>
              <img className="dds-tabs-media dds-tabs-media--tab4-item3" data-media="tab4-item3" src="public/images/use-cases-tab4-item3.webp" alt="" width={2880} height={1620}/>
              <img className="dds-tabs-media dds-tabs-media--tab4-item4" data-media="tab4-item4" src="public/images/use-cases-tab4-item4.webp" alt="" width={2880} height={1620}/>
              <img className="dds-tabs-media dds-tabs-media--tab5-item1" data-media="tab5-item1" src="public/images/use-cases-tab5-item1.jpg" alt="" width={2880} height={1620}/>
              <img className="dds-tabs-media dds-tabs-media--tab5-item2" data-media="tab5-item2" src="public/images/use-cases-tab5-item2.webp" alt="" width={2880} height={1620}/>
              <img className="dds-tabs-media dds-tabs-media--tab5-item3" data-media="tab5-item3" src="public/images/use-cases-tab5-item3.webp" alt="" width={2880} height={1620}/>
              <img className="dds-tabs-media dds-tabs-media--tab5-item4" data-media="tab5-item4" src="public/images/use-cases-tab5-item4.webp" alt="" width={2880} height={1620}/>
            </div>
          </div>
        </div>
      </section>

      <Scenarios />

      <section className="compare dds-compare dds-benefit" data-cms-section="compare.benefit" data-section-id="019f8703-47cb-76a5-a38e-b7781e1d2734" data-template-id="23fe54bb-2b2b-4d84-bc1b-cd8d93a127ea" data-section-type="compare" data-section-name="&#1057;&#1088;&#1072;&#1074;&#1085;&#1077;&#1085;&#1080;&#1077; &mdash; &#1055;&#1088;&#1077;&#1080;&#1084;&#1091;&#1097;&#1077;&#1089;&#1090;&#1074;&#1072;" id="compare">
        <header className="dds-benefit-header">
          <h2 className="dds-benefit-title" data-cms-key="compare.title">Почему команды выбирают Снэпбилд</h2>
          <p className="dds-benefit-subtitle" data-cms-key="compare.subtitle">Вы получаете не редактор, а результат: готовые маркетинговые материалы без проблем с настройками</p>
        </header>

        <div className="dds-benefit-scroll">
          <div className="sds-compare-table" role="table">
            <div className="sds-compare-brand-border" aria-hidden="true"></div>

            <div className="sds-compare-row sds-compare-row--head" role="row">
              <div className="sds-compare-cell sds-compare-cell--label"><span data-cms-key="compare.head.feature">Особенности</span></div>
              <div className="sds-compare-cell">
                <span className="sds-compare-brandname" data-cms-key="compare.head.brand">снэпбилд</span>
              </div>
              <div className="sds-compare-cell">
                <span data-cms-key="compare.head.c1">Claude + Figma MCP</span>
              </div>
              <div className="sds-compare-cell sds-compare-cell--narrow">
                <span data-cms-key="compare.head.c2">No-code платформы</span>
              </div>
              <div className="sds-compare-cell">
                <span data-cms-key="compare.head.c3">Cursor</span>
              </div>
              <div className="sds-compare-cell">
                <span data-cms-key="compare.head.c4">Традиционный</span>
              </div>
            </div>

            <div className="sds-compare-row" role="row">
              <div className="sds-compare-cell sds-compare-cell--label"><span data-cms-key="compare.r1.label">Time-to-market</span></div>
              <div className="sds-compare-cell"><span data-cms-key="compare.r1.brand">5 минут</span></div>
              <div className="sds-compare-cell"><span data-cms-key="compare.r1.c1">30–60 мин</span></div>
              <div className="sds-compare-cell"><span data-cms-key="compare.r1.c2">2–3 дня</span></div>
              <div className="sds-compare-cell"><span data-cms-key="compare.r1.c3">1–2 дня</span></div>
              <div className="sds-compare-cell"><span data-cms-key="compare.r1.c4">3–5 недель</span></div>
            </div>

            <div className="sds-compare-row" role="row">
              <div className="sds-compare-cell sds-compare-cell--label"><span data-cms-key="compare.r2.label">Дизайн-система</span></div>
              <div className="sds-compare-cell"><span data-cms-key="compare.r2.brand">100%<br/>точность</span></div>
              <div className="sds-compare-cell"><span data-cms-key="compare.r2.c1">Частично, из&nbsp;Figma</span></div>
              <div className="sds-compare-cell"><span data-cms-key="compare.r2.c2">Шаблоны</span></div>
              <div className="sds-compare-cell"><span data-cms-key="compare.r2.c3">Вручную в&nbsp;коде</span></div>
              <div className="sds-compare-cell"><span data-cms-key="compare.r2.c4">Вручную, через ревью</span></div>
            </div>

            <div className="sds-compare-row" role="row">
              <div className="sds-compare-cell sds-compare-cell--label"><span data-cms-key="compare.r3.label">Визуальный редактор</span></div>
              <div className="sds-compare-cell">
                <span className="sds-check"><img src="public/icons/icon-confirm.svg" data-cms-image="compare.r3.check-1" data-cms-no-generate="" alt="" width="100%" height="100%"/></span>
                <span data-cms-key="compare.r3.brand">+ ИИ</span>
              </div>
              <div className="sds-compare-cell"><span data-cms-key="compare.r3.c1">—</span></div>
              <div className="sds-compare-cell"><span className="sds-check"><img src="public/icons/icon-confirm.svg" alt="" width="100%" height="100%"/></span><span data-cms-key="compare.r3.c2"></span></div>
              <div className="sds-compare-cell">
                <span data-cms-key="compare.r3.c3">—</span>
              </div>
              <div className="sds-compare-cell"><span data-cms-key="compare.r3.c4">—</span></div>
            </div>

            <div className="sds-compare-row" role="row">
              <div className="sds-compare-cell sds-compare-cell--label"><span data-cms-key="compare.r4.label">Требуемые навыки</span></div>
              <div className="sds-compare-cell"><span data-cms-key="compare.r4.brand">Нет</span></div>
              <div className="sds-compare-cell"><span data-cms-key="compare.r4.c1">Промпты + код</span></div>
              <div className="sds-compare-cell"><span data-cms-key="compare.r4.c2">Дизайн</span></div>
              <div className="sds-compare-cell"><span data-cms-key="compare.r4.c3">Разработка</span></div>
              <div className="sds-compare-cell"><span data-cms-key="compare.r4.c4">Полная команда</span></div>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="features dds-why-safe" data-cms-section="features.why-safe" data-section-id="019f8703-47cb-7695-a38e-b7781d900968" data-template-id="8a8f2914-d500-5af5-b0ba-da908818f412" id="features">
        <h2 className="dds-why-safe-section-title">Безопасность без компромиссов</h2>
        <div className="dds-why-safe-points">

          <FeaturesCard
            number={0}
            image={
              <picture className="dds-why-safe-image">
                <source media="(max-width: 767px)" srcSet="public/images/security-approved-models-mobile.jpg"/>
                <img src="public/images/security-approved-models.webp" alt="" data-cms-image="features.why-safe.asset-1" aria-hidden="true"/>
              </picture>
            }
            svg={<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.99967 14.1665C9.99967 12.9998 10.4025 12.0137 11.208 11.2082C12.0136 10.4026 12.9997 9.99984 14.1663 9.99984C12.9997 9.99984 12.0136 9.59706 11.208 8.7915C10.4025 7.98595 9.99967 6.99984 9.99967 5.83317C9.99967 6.99984 9.5969 7.98595 8.79134 8.7915C7.98579 9.59706 6.99967 9.99984 5.83301 9.99984C6.99967 9.99984 7.98579 10.4026 8.79134 11.2082C9.5969 12.0137 9.99967 12.9998 9.99967 14.1665ZM9.99967 18.2498C9.90245 18.2498 9.81217 18.2429 9.72884 18.229C9.64551 18.2151 9.56217 18.1943 9.47884 18.1665C7.60384 17.5415 6.11079 16.3853 4.99967 14.6978C3.88856 13.0103 3.33301 11.1943 3.33301 9.24984V5.31234C3.33301 4.96511 3.4337 4.65261 3.63509 4.37484C3.83648 4.09706 4.0969 3.89567 4.41634 3.77067L9.41634 1.89567C9.61079 1.82623 9.80523 1.7915 9.99967 1.7915C10.1941 1.7915 10.3886 1.82623 10.583 1.89567L15.583 3.77067C15.9025 3.89567 16.1629 4.09706 16.3643 4.37484C16.5656 4.65261 16.6663 4.96511 16.6663 5.31234V9.24984C16.6663 11.1943 16.1108 13.0103 14.9997 14.6978C13.8886 16.3853 12.3955 17.5415 10.5205 18.1665C10.4372 18.1943 10.3538 18.2151 10.2705 18.229C10.1872 18.2429 10.0969 18.2498 9.99967 18.2498ZM9.99967 16.5832C11.4441 16.1248 12.6386 15.2082 13.583 13.8332C14.5275 12.4582 14.9997 10.9304 14.9997 9.24984V5.31234L9.99967 3.43734L4.99967 5.31234V9.24984C4.99967 10.9304 5.4719 12.4582 6.41634 13.8332C7.36079 15.2082 8.55523 16.1248 9.99967 16.5832Z" fill="#000000"/></svg>}
            title={"Только одобренные модели"}
            description={"Работаем только с российскими и локализованными моделями, без экспортных ограничений"}
          />

          <FeaturesCard
            number={0}
            image={
              <picture className="dds-why-safe-image">
                <source media="(max-width: 767px)" srcSet="public/images/security-private-cloud-mobile.jpg"/>
                <img src="public/images/security-private-cloud.webp" alt="" data-cms-image="features.why-safe.asset-2" aria-hidden="true"/>
              </picture>
            }
            svg={<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.41634 16.6666C4.15245 16.6666 3.07259 16.2291 2.17676 15.3541C1.28092 14.4791 0.833008 13.4097 0.833008 12.1458C0.833008 11.0625 1.1594 10.0972 1.81217 9.24998C2.46495 8.40276 3.31912 7.86109 4.37467 7.62498C4.7219 6.3472 5.41634 5.31248 6.45801 4.52081C7.49967 3.72915 8.68023 3.33331 9.99967 3.33331C11.6247 3.33331 13.0031 3.89929 14.1351 5.03123C15.267 6.16317 15.833 7.54165 15.833 9.16665C16.7913 9.27776 17.5865 9.69095 18.2184 10.4062C18.8504 11.1215 19.1663 11.9583 19.1663 12.9166C19.1663 13.9583 18.8018 14.8437 18.0726 15.5729C17.3434 16.3021 16.458 16.6666 15.4163 16.6666H5.41634ZM5.41634 15H15.4163C15.9997 15 16.4927 14.7986 16.8955 14.3958C17.2983 13.993 17.4997 13.5 17.4997 12.9166C17.4997 12.3333 17.2983 11.8403 16.8955 11.4375C16.4927 11.0347 15.9997 10.8333 15.4163 10.8333H14.1663V9.16665C14.1663 8.01387 13.7601 7.03123 12.9476 6.21873C12.1351 5.40623 11.1525 4.99998 9.99967 4.99998C8.8469 4.99998 7.86426 5.40623 7.05176 6.21873C6.23926 7.03123 5.83301 8.01387 5.83301 9.16665H5.41634C4.61079 9.16665 3.92329 9.45137 3.35384 10.0208C2.7844 10.5903 2.49967 11.2778 2.49967 12.0833C2.49967 12.8889 2.7844 13.5764 3.35384 14.1458C3.92329 14.7153 4.61079 15 5.41634 15Z" fill="#000000"/></svg>}
            title={"Ваш контур, ваша юрисдикция"}
            description={"Развертывание в частном облаке с полным соответствием 152-ФЗ и внутренними ИБ-требованиями"}
          />

          <FeaturesCard
            number={0}
            image={
              <picture className="dds-why-safe-image">
                <source media="(max-width: 767px)" srcSet="public/images/security-ai-stack-mobile.jpg"/>
                <img src="public/images/security-ai-stack.webp" alt="" data-cms-image="features.why-safe.asset-3" aria-hidden="true"/>
              </picture>
            }
            svg={<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 11.4374C9.86111 11.4374 9.72569 11.4201 9.59375 11.3853C9.46181 11.3506 9.33333 11.2985 9.20833 11.2291L2.16667 7.39575C2.01389 7.31242 1.90625 7.20825 1.84375 7.08325C1.78125 6.95825 1.75 6.81936 1.75 6.66659C1.75 6.51381 1.78125 6.37492 1.84375 6.24992C1.90625 6.12492 2.01389 6.02075 2.16667 5.93742L9.20833 2.10409C9.33333 2.03464 9.46181 1.98256 9.59375 1.94784C9.72569 1.91311 9.86111 1.89575 10 1.89575C10.1389 1.89575 10.2743 1.91311 10.4062 1.94784C10.5382 1.98256 10.6667 2.03464 10.7917 2.10409L17.8333 5.93742C17.9861 6.02075 18.0938 6.12492 18.1562 6.24992C18.2188 6.37492 18.25 6.51381 18.25 6.66659C18.25 6.81936 18.2188 6.95825 18.1562 7.08325C18.0938 7.20825 17.9861 7.31242 17.8333 7.39575L10.7917 11.2291C10.6667 11.2985 10.5382 11.3506 10.4062 11.3853C10.2743 11.4201 10.1389 11.4374 10 11.4374ZM10 9.77075L15.6875 6.66659L10 3.56242L4.3125 6.66659L10 9.77075ZM10 13.1041L16.5417 9.54159C16.5694 9.5277 16.7014 9.49297 16.9375 9.43742C17.1736 9.43742 17.3715 9.51728 17.5312 9.677C17.691 9.83672 17.7708 10.0346 17.7708 10.2708C17.7708 10.4235 17.7361 10.5624 17.6667 10.6874C17.5972 10.8124 17.4861 10.9166 17.3333 10.9999L10.7917 14.5624C10.6667 14.6319 10.5382 14.6839 10.4062 14.7187C10.2743 14.7534 10.1389 14.7708 10 14.7708C9.86111 14.7708 9.72569 14.7534 9.59375 14.7187C9.46181 14.6839 9.33333 14.6319 9.20833 14.5624L2.66667 10.9999C2.51389 10.9166 2.40278 10.8124 2.33333 10.6874C2.26389 10.5624 2.22917 10.4235 2.22917 10.2708C2.22917 10.0346 2.30903 9.83672 2.46875 9.677C2.62847 9.51728 2.82639 9.43742 3.0625 9.43742C3.13194 9.43742 3.19792 9.44784 3.26042 9.46867C3.32292 9.4895 3.38889 9.51381 3.45833 9.54159L10 13.1041ZM10 16.4374L16.5417 12.8749C16.5694 12.861 16.7014 12.8263 16.9375 12.7708C17.1736 12.7708 17.3715 12.8506 17.5312 13.0103C17.691 13.1701 17.7708 13.368 17.7708 13.6041C17.7708 13.7569 17.7361 13.8958 17.6667 14.0208C17.5972 14.1458 17.4861 14.2499 17.3333 14.3333L10.7917 17.8958C10.6667 17.9652 10.5382 18.0173 10.4062 18.052C10.2743 18.0867 10.1389 18.1041 10 18.1041C9.86111 18.1041 9.72569 18.0867 9.59375 18.052C9.46181 18.0173 9.33333 17.9652 9.20833 17.8958L2.66667 14.3333C2.51389 14.2499 2.40278 14.1458 2.33333 14.0208C2.26389 13.8958 2.22917 13.7569 2.22917 13.6041C2.22917 13.368 2.30903 13.1701 2.46875 13.0103C2.62847 12.8506 2.82639 12.7708 3.0625 12.7708C3.13194 12.7708 3.19792 12.7812 3.26042 12.802C3.32292 12.8228 3.38889 12.8471 3.45833 12.8749L10 16.4374Z" fill="#000000"/></svg>}
            title={"Собственный AI-стек"}
            description={"Вы сами определяете модели, хранилища, доступы и цепочки валидации"}
          />

        </div>
      </section>

      <Integrations />

      <section className="roadmap dds-rmap" data-cms-section="roadmap.platform" data-section-id="019f8703-47cb-76b5-a38e-b7781e65d44b" data-template-id="3e95b975-11d0-4fdb-8edb-7d1c7073bd94" id="roadmap">
        <header className="dds-rmap-header">
          <h2 className="dds-rmap-title" data-cms-key="roadmap.platform.title">Каждый день — новый релиз</h2>
          <p className="dds-rmap-subtitle" data-cms-key="roadmap.platform.subtitle">Приоритизируем бэклог для ваших целей</p>
        </header>
        <div className="dds-rmap-scroller" data-dds-drag-scroll="">
          <div className="dds-rmap-track">
            <article className="dds-rmap-item is-reached">
              <span className="dds-rmap-dot"><span className="dds-rmap-dot-halo"></span><span className="dds-rmap-dot-core"></span></span>
              <div className="dds-rmap-body">
                <h3 className="dds-rmap-name" data-cms-key="roadmap.platform.item1.title">Сайты за 5 минут</h3>
                <p className="dds-rmap-desc" data-cms-key="roadmap.platform.item1.desc">Генерация корпоративных сайтов по вашей дизайн-системе — 100% консистентность, без разработчиков</p>
                <p className="dds-rmap-date" data-cms-key="roadmap.platform.item1.date">Декабрь, 2025</p>
              </div>
            </article>
            <article className="dds-rmap-item is-reached">
              <span className="dds-rmap-dot"><span className="dds-rmap-dot-halo"></span><span className="dds-rmap-dot-core"></span></span>
              <div className="dds-rmap-body">
                <h3 className="dds-rmap-name" data-cms-key="roadmap.platform.item2.title">Консистентные AI-иллюстрации</h3>
                <p className="dds-rmap-desc" data-cms-key="roadmap.platform.item2.desc">Настраиваете фирменный стиль один раз — графика для каждой секции сайта в едином виде через стилевые пресеты</p>
                <p className="dds-rmap-date" data-cms-key="roadmap.platform.item2.date">Январь, 2026</p>
              </div>
            </article>
            <article className="dds-rmap-item is-reached">
              <span className="dds-rmap-dot"><span className="dds-rmap-dot-halo"></span><span className="dds-rmap-dot-core"></span></span>
              <div className="dds-rmap-body">
                <h3 className="dds-rmap-name" data-cms-key="roadmap.platform.item3.title">Дизайн-система из вашего сайта</h3>
                <p className="dds-rmap-desc" data-cms-key="roadmap.platform.item3.desc">Сканируем существующие страницы и собираем из них готовую дизайн-систему; AI сам выстраивает структуру</p>
                <p className="dds-rmap-date" data-cms-key="roadmap.platform.item3.date">Февраль, 2026</p>
              </div>
            </article>
            <article className="dds-rmap-item is-reached">
              <span className="dds-rmap-dot"><span className="dds-rmap-dot-halo"></span><span className="dds-rmap-dot-core"></span></span>
              <div className="dds-rmap-body">
                <h3 className="dds-rmap-name" data-cms-key="roadmap.platform.item4.title">Режим изображений</h3>
                <p className="dds-rmap-desc" data-cms-key="roadmap.platform.item4.desc">Брендовая графика в один клик: управление стилями и темами, десятки параметров редактирования</p>
                <p className="dds-rmap-date" data-cms-key="roadmap.platform.item4.date">Март, 2026</p>
              </div>
            </article>
            <article className="dds-rmap-item is-reached">
              <span className="dds-rmap-dot"><span className="dds-rmap-dot-halo"></span><span className="dds-rmap-dot-core"></span></span>
              <div className="dds-rmap-body">
                <h3 className="dds-rmap-name" data-cms-key="roadmap.platform.item5.title">Генерация видео</h3>
                <p className="dds-rmap-desc" data-cms-key="roadmap.platform.item5.desc">Видео из ваших изображений с ключевыми кадрами; AI точнее на 78%, панель рассуждений и управление правами</p>
                <p className="dds-rmap-date" data-cms-key="roadmap.platform.item5.date">Апрель, 2026</p>
              </div>
            </article>
            <article className="dds-rmap-item is-reached">
              <span className="dds-rmap-dot"><span className="dds-rmap-dot-halo"></span><span className="dds-rmap-dot-core"></span></span>
              <div className="dds-rmap-body">
                <h3 className="dds-rmap-name" data-cms-key="roadmap.platform.item6.title">Ресайзы изображений</h3>
                <p className="dds-rmap-desc" data-cms-key="roadmap.platform.item6.desc">Одна фокус-точка → все форматы (16:9, 9:16, 1:1 и другие) с автоматическим бюджетом веса на экспорт</p>
                <p className="dds-rmap-date" data-cms-key="roadmap.platform.item6.date">Май, 2026</p>
              </div>
            </article>
            <article className="dds-rmap-item is-reached">
              <span className="dds-rmap-dot"><span className="dds-rmap-dot-halo"></span><span className="dds-rmap-dot-core"></span></span>
              <div className="dds-rmap-body">
                <h3 className="dds-rmap-name" data-cms-key="roadmap.platform.item7.title">Расширенный редактор, как в Figma</h3>
                <p className="dds-rmap-desc" data-cms-key="roadmap.platform.item7.desc">Слои, изменение размеров любого контейнера, превью структуры в чате, версии промптов и ветвление диалогов</p>
                <p className="dds-rmap-date" data-cms-key="roadmap.platform.item7.date">Июнь, 2026</p>
              </div>
            </article>
            <article className="dds-rmap-item is-reached">
              <span className="dds-rmap-dot"><span className="dds-rmap-dot-halo"></span><span className="dds-rmap-dot-core"></span></span>
              <div className="dds-rmap-body">
                <h3 className="dds-rmap-name" data-cms-key="roadmap.platform.item8.title">Канвас, баннеры и презентации</h3>
                <p className="dds-rmap-desc" data-cms-key="roadmap.platform.item8.desc">Канвас во всех режимах; новые режимы — генерация рекламных баннеров и корпоративных презентаций</p>
                <p className="dds-rmap-date" data-cms-key="roadmap.platform.item8.date">Июль, 2026</p>
              </div>
            </article>
            <article className="dds-rmap-item is-reached">
              <span className="dds-rmap-dot"><span className="dds-rmap-dot-halo"></span><span className="dds-rmap-dot-core"></span></span>
              <div className="dds-rmap-body">
                <h3 className="dds-rmap-name" data-cms-key="roadmap.platform.item9.title">ИИ-маркетолог</h3>
                <p className="dds-rmap-desc" data-cms-key="roadmap.platform.item9.desc">Следит за данными, сам обновляет ваши материалы и собирает кампанию целиком — от изображений до сайта</p>
                <p className="dds-rmap-date" data-cms-key="roadmap.platform.item9.date">Август, 2026</p>
              </div>
            </article>
            <article className="dds-rmap-item">
              <span className="dds-rmap-dot"><span className="dds-rmap-dot-halo"></span><span className="dds-rmap-dot-core"></span></span>
              <div className="dds-rmap-body">
                <h3 className="dds-rmap-name" data-cms-key="roadmap.platform.item10.title">Компонентный подход</h3>
                <p className="dds-rmap-desc" data-cms-key="roadmap.platform.item10.desc">AI сам компонует секции сайтов из элементов вашей дизайн-библиотеки</p>
                <p className="dds-rmap-date" data-cms-key="roadmap.platform.item10.date">Сентябрь, 2026</p>
              </div>
            </article>
            <article className="dds-rmap-item">
              <span className="dds-rmap-dot"><span className="dds-rmap-dot-halo"></span><span className="dds-rmap-dot-core"></span></span>
              <div className="dds-rmap-body">
                <h3 className="dds-rmap-name" data-cms-key="roadmap.platform.item11.title">Предиктивные рекомендации</h3>
                <p className="dds-rmap-desc" data-cms-key="roadmap.platform.item11.desc">Платформа сама предлагает, что обновить в кампаниях — от секций сайта до баннеров</p>
                <p className="dds-rmap-date" data-cms-key="roadmap.platform.item11.date">Октябрь, 2026</p>
              </div>
            </article>
            <article className="dds-rmap-item">
              <span className="dds-rmap-dot"><span className="dds-rmap-dot-halo"></span><span className="dds-rmap-dot-core"></span></span>
              <div className="dds-rmap-body">
                <h3 className="dds-rmap-name" data-cms-key="roadmap.platform.item13.title">Инфраструктура</h3>
                <p className="dds-rmap-desc" data-cms-key="roadmap.platform.item13.desc">Развертывание в вашей сети и контуре</p>
                <p className="dds-rmap-date" data-cms-key="roadmap.platform.item13.date">Ноябрь, 2026</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="faq dds-faq dds-accordion dds-reveal is-visible" data-cms-section="faq.accordion" data-section-id="019f8703-47cb-76c5-a38e-b7781ec54f1f" data-template-id="0b2a9570-0ea2-5b19-a79c-7d4f47af5430" id="faq">
        <div className="dds-accordion-header">
          <h2 className="dds-accordion-title">Часто задаваемые вопросы</h2>
          <p className="dds-accordion-subtitle">Ответы, которые помогут вам принять решение уверенно — без рисков для бренда и безопасности</p>
        </div>
        <div className="dds-accordion-list">
          <div className="dds-accordion-col">
            <FAQcard
              number={8}
              question="Что можно создавать в Снэпбилде?"
              answer={<>Все основные форматы маркетинговых материалов — в едином фирменном стиле:<br/><br/>Сайты — от промо-страниц до многостраничных корпоративных сайтов и веб-приложений: калькуляторов, дашбордов, панелей управления. Ограничений по масштабу нет.<br/><br/>Изображения — рекламные материалы, иллюстрации, OG-изображения в фирменном стиле, до 4K, с автоматическим ресайзом под каждую площадку и плейсмент.<br/><br/>Видео — генерация и редактирование роликов в стиле бренда; ключевые кадры создаются и меняются в режиме «Изображения», версии — под каждую платформу.<br/><br/>Баннеры — рекламные креативы: мастер-баннер разворачивается в адаптации под площадки и плейсменты.<br/><br/>Презентации — питч-деки и клиентские предложения в вашей дизайн-системе.<br/><br/>Все создается в рамках вашего бренда — из одной идеи получается полный набор материалов компании.</>}
            />
            <FAQcard
              number={1}
              question="Как работает анализ бренда?"
              answer={<>Система анализирует существующие интерфейсы, графические материалы и компоненты. Выделяются цветовые схемы, типографика, сетки, отступы и архитектура элементов. На основе этих данных формируется модель дизайн-системы, которая автоматически применяется ко всем новым интерфейсам.</>}
            />
            <FAQcard
              number={2}
              question="Можно ли экспортировать решение в существующую инфраструктуру?"
              answer={<>Да. Система формирует чистую структуру интерфейса, пригодную для интеграции в текущую среду разработки (React, Vue, Angular, HTML/CSS), интеграции с GitHub, GitLab, CI/CD. Поддерживается прямое подключение к корпоративным системам контроля версий и конвейерам сборки.</>}
            />

            <FAQcard
              number={3}
              question="Действительно ли интерфейс полностью соответствует дизайн-системе?"
              answer={<>Да. Каждый элемент формируется строго по правилам вашей архитектуры: цвета, типографика, отступы, состояния компонентов. Ручная проверка соответствия не требуется. Контроль встроен на уровне системы.</>}
            />

          </div>
          <div className="dds-accordion-col">
            <FAQcard
              number={4}
              question="В чем отличие от универсальных систем на базе искусственного интеллекта?"
              answer={<>Универсальные решения гибкие, но нестабильные в применении бренд-правил. Наша платформа строит интерфейсы в рамках корпоративной архитектуры, с учетом бизнес-логики и требований безопасности. Генерация — управляемая, а не случайная.</>}
            />

            <FAQcard
              number={5}
              question="Чем это отличается от конструкторов без программирования?"
              answer={<>Конструкторы используют жесткие шаблоны. Здесь применяется компонентная архитектура с гарантированным соблюдением дизайн-системы. Это не набор шаблонов, а управляемая система сборки интерфейсов.</>}
            />

            <FAQcard
              number={6}
              question="В чем отличие от популярных AI-инструментов для создания сайтов?"
              answer={<>Такие решения ориентированы на скорость и гибкость, но не гарантируют соблюдение корпоративных стандартов: каждая генерация может выглядеть по-новому. Снэпбилд сочетает ту же скорость с автоматическим соблюдением вашей дизайн-системы, интеграцией бизнес-логики и работой в контуре безопасности компании — контроль бренда встроен по умолчанию. Кроме того, зарубежные сервисы зависят от моделей из санкционных юрисдикций; Снэпбилд построен так, чтобы этой зависимости не было вовсе.</>}
            />

            <FAQcard
              number={7}
              question="Возможна ли работа в закрытом корпоративном облаке?"
              answer={<>Да. Поддерживается развертывание в изолированной инфраструктуре без доступа к внешней сети. Данные и вычисления остаются внутри вашей корпоративной среды.</>}
            />
          </div>
        </div>
      </section>

      <ContactForm />

      <section className="cta dds-cta dds-launch" data-cms-section="cta.launch" data-section-id="019f8703-47cb-76d5-a38e-b7781f231618" data-template-id="446caefe-0e6d-4699-bc97-768d73d57176" data-section-type="cta" data-section-name="&#1055;&#1088;&#1080;&#1079;&#1099;&#1074; &#1082; &#1076;&#1077;&#1081;&#1089;&#1090;&#1074;&#1080;&#1102; &mdash; &#1047;&#1072;&#1087;&#1091;&#1089;&#1082;" id="cta">
        <div className="dds-launch-dust" aria-hidden="true">
          <img className="dds-launch-dust--d" src="public/images/c3714c375a04149c.webp" data-cms-image="cta.launch.dust-d" data-cms-no-generate="" alt=""/>
          <img className="dds-launch-dust--t" src="public/images/f38670cf14e4b7dd.webp" data-cms-image="cta.launch.dust-t" data-cms-no-generate="" alt=""/>
          <img className="dds-launch-dust--m" src="public/images/a4285c4b0717be2b.webp" data-cms-image="cta.launch.dust-m" data-cms-no-generate="" alt=""/>
        </div>
        <div className="dds-launch-shine" aria-hidden="true"></div>
        <div className="dds-launch-content">
          <div className="dds-launch-intro">
            <h2 className="dds-launch-title" data-cms-key="cta.launch.title"><span className="dds-launch-title-desktop">Профессиональные материалы в&nbsp;фирменном стиле<br/>за&nbsp;минуты, а&nbsp;не&nbsp;дни</span><span className="dds-launch-title-responsive">Профессиональные материалы в&nbsp;фирменном стиле за&nbsp;минуты, а&nbsp;не&nbsp;дни</span></h2>
            <p className="dds-launch-subtitle" data-cms-key="cta.launch.subtitle">Выстройте маркетинг в единый поток — от первой идеи до финального взаимодействия с клиентом.</p>
          </div>
          <div className="dds-launch-actions">
            <a className="dds-launch-btn" data-cms-link-original-tag="div" data-cms-node="div:1/div:1/a:0" data-cms-link="div:1-div:1-a:0" href="https://builder.snapbuild.ru/page/019f7fde-d606-7e57-beda-3b163e5f28f3/019f7fde-df04-7ed1-b554-24792c0e689c" data-cms-link-preserved-style-props="display,text-decoration,color" target="_blank" rel="noopener noreferrer"><span className="dds-launch-btn-text" data-cms-key="cta.launch.button1">Начать сейчас</span></a>
          </div>
        </div>
      </section>

      <section className="footer dds-footer dds-reveal is-visible" data-cms-section="footer.main" data-section-id="019f8703-47cb-76e5-a38e-b7781f24944c" data-template-id="3dfda3e0-7355-520c-8dc1-84bba71c9907" id="footer">
        <div className="dds-footer-top">
          <div className="dds-footer-brand">
            <a className="dds-footer-logo" href="/public" aria-label="Снэпбилд">
              <img src="public/logos/logo-snapbuild.svg" data-cms-logo="" data-cms-image="footer.logo" data-cms-no-generate="" alt="Снэпбилд"/>
            </a>
            <p className="dds-footer-tagline" data-cms-key="footer.tagline">Платформа, где все создается в рамках вашего бренда и дизайн-системы</p>
          </div>
          <nav className="dds-footer-links" aria-label="&#1055;&#1086;&#1076;&#1074;&#1072;&#1083;">
            <div className="dds-footer-col">
              <p className="dds-footer-col-title" data-cms-key="footer.nav.title">Навигация</p>
              <div className="dds-footer-list">
                <a className="dds-footer-link" href="#process" data-cms-link="footer.nav.link1.href"><span data-cms-key="footer.nav.link1">Продукт</span></a>
                <a className="dds-footer-link" href="#use-cases"><span>Возможности</span></a>
                <a className="dds-footer-link" href="#compare"><span>Преимущества</span></a>
                <a className="dds-footer-link" href="#features" data-cms-link="footer.nav.link2.href"><span data-cms-key="footer.nav.link2">Безопасность</span></a>
                <a className="dds-footer-link" href="#roadmap"><span>Роадмап</span></a>
                <a className="dds-footer-link" href="#faq"><span>Частые вопросы</span></a>
              </div>
            </div>
            <div className="dds-footer-col">
              <p className="dds-footer-col-title" data-cms-key="footer.docs.title">Документация</p>
              <div className="dds-footer-list">
                <a className="dds-footer-link" data-cms-link-original-tag="div" data-cms-node="div:0/nav:1/div:1/div:1/a:0" data-cms-link="div:0-nav:1-div:1-div:1-a:0" href="https://snapbuild.ru/privacy" data-cms-link-preserved-style-props="display,text-decoration,color" target="_blank" rel="noopener noreferrer"><span data-cms-key="footer.docs.link3">Политика конфиденциальности</span></a>
                <a className="dds-footer-link" href="#faq" data-cms-link="footer.docs.link4.href"><span data-cms-key="footer.docs.link4">FAQ</span></a>
              </div>
            </div>
            <div className="dds-footer-col">
              <p className="dds-footer-col-title" data-cms-key="footer.contacts.title">Контакты</p>
              <div className="dds-footer-list">
                <a className="dds-footer-link" data-cms-key="footer.contacts.link1" data-cms-link-original-tag="span" data-cms-link="footer.contacts.link1" href="https://t.me/ochen_darya" data-cms-link-preserved-style-props="text-decoration,color,font-family,font-size,font-weight,line-height,letter-spacing,text-align,text-transform" target="_blank" rel="noopener noreferrer">Запросить демо</a>
                <a className="dds-footer-link" data-cms-link-original-tag="div" data-cms-node="div:0/nav:1/div:2/div:1/a:1" data-cms-link="div:0-nav:1-div:2-div:1-a:1" href="https://t.me/snapbuild" data-cms-link-preserved-style-props="display,text-decoration,color" target="_blank" rel="noopener noreferrer"><span data-cms-key="footer.contacts.link2">Telegram</span></a>
                <a className="dds-footer-link dds-footer-email-mobile" href="mailto:hey@snapbuild.ru">hey@snapbuild.ru</a>

              </div>
            </div>
          </nav>
        </div>
        <div className="dds-footer-legal">
          <p className="dds-footer-copyright" data-cms-key="footer.copyright">© Сгенерировано в Снэпбилде. Все права защищены.</p>
          <a className="dds-footer-email" href="mailto:hey@snapbuild.ru" data-cms-link="footer.legal.email.href"></a>
          <a className="dds-footer-email" data-cms-key="footer.legal.email" data-cms-link-original-tag="span" data-cms-link="footer.legal.email" href="mailto:hey@snapbuild.ru" data-cms-link-preserved-style-props="text-decoration,color,font-family,font-size,font-weight,line-height,letter-spacing,text-align,text-transform" target="_blank" rel="noopener noreferrer">hey@snapbuild.ru</a>
        </div>
      </section>
    </>
  )
}

interface ProcessCardProps {
  number: number,
  image: React.ReactNode,
  title: React.ReactNode,
  titleMobile: React.ReactNode,
  description: React.ReactNode,
  descriptionMobile: React.ReactNode,
}

function ProcessCard({number, image, title, titleMobile, description, descriptionMobile}: ProcessCardProps) {
  return (
    <article className="dds-steps-card">
      {image}
      <div className="dds-steps-overlay">
        <div className="dds-steps-copy">
          <h3 className="dds-steps-name">
            <span className="dds-steps-wide" data-cms-key={`process.step${number}.name`} data-cms-generation-group={`process.step${number}.name`}>{title}</span>
            <span className="dds-steps-narrow" data-cms-key="process.step1.nameMobile" data-cms-generation-group="process.step1.name">{titleMobile}</span>
          </h3>
          <p className="dds-steps-desc">
            <span className="dds-steps-wide" data-cms-key="process.step1.desc" data-cms-generation-group="process.step1.desc">{description}</span>
            <span className="dds-steps-narrow" data-cms-key="process.step1.descMobile" data-cms-generation-group="process.step1.desc">{descriptionMobile}</span>
          </p>
        </div>
      </div>
    </article>
  )
}

interface FeaturesCardProps {
  number: number,
  image: React.ReactNode,
  svg: React.ReactNode,
  title: string,
  description: string,
}

function FeaturesCard({number, image, svg, title, description}: FeaturesCardProps) {
  return (
    <div className="dds-why-safe-point">
      {image}
      <div className="dds-why-safe-card"><span className="dds-why-safe-tile" data-cms-image={`features.why-safe.asset-${number}`} data-cms-no-generate="" aria-hidden="true">
          {svg}
        </span>
      </div>
      <div className="dds-why-safe-point-text">
        <h3 className="dds-why-safe-point-title" data-cms-key={`features.why-safe.point${number}.title`}>{title}</h3>
        <p className="dds-why-safe-point-desc" data-cms-key="features.why-safe.point2.desc">{description}</p>
      </div>
    </div>
  )
}

interface FAQcardProps {
  number: number,
  question: string,
  answer: React.ReactNode,
}

function FAQcard({number, question, answer}: FAQcardProps) {
  return (
    <div className="dds-accordion-item" data-cms-node={`faq.accordion.item-${number}`} data-cms-interaction="disclosure" data-label={`Вопрос FAQ ${number}`}>
      <input type="checkbox" id={`dds-faq-${number}`} className="dds-accordion-state" data-cms-interaction-control=""/>
      <label className="dds-accordion-head" htmlFor={`dds-faq-${number}`}>
        <p className="dds-accordion-question" data-cms-key={`faq.q${number}`}>{question}</p>
        <span className="dds-accordion-icon"><img src="public/icons/icon-plus.webp" data-cms-image={`faq.accordion.asset-${number}`} data-cms-no-generate="" alt=""/></span>
      </label>
      <div className="dds-accordion-panel">
        <p className="dds-accordion-answer" data-cms-key={`faq.a${number}`}>{answer}</p>
      </div>
    </div>
  )
}