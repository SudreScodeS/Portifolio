/**
 * Slides, pricing (BRL/USD), and carousels.
 * Add screenshots under assets/screenshots/<folder>/ and register them here.
 */

(function () {
  "use strict";

  const I18n = window.PortfolioI18n;
  if (!I18n) {
    console.error("PortfolioI18n missing");
    return;
  }

  const { getLocale, t, initI18n, applyI18n } = I18n;

  /** WhatsApp — digits only (DDI + DDD + number) */
  const CONTACT = {
    whatsapp: "5511999783889",
  };

  const WA_MESSAGES = {
    pt:
      "Ol\u00e1! Vi o portf\u00f3lio da SUDRA e quero conversar sobre um projeto. Meu principal objetivo/desafio \u00e9: ",
    en:
      "Hi! I reviewed SUDRA's portfolio and would like to discuss a project. My main goal/challenge is: ",
  };

  /**
   * Pricing rows - BRL (PT) / USD (EN). Fixed display ranges, not live FX.
   * kind: site = setup + até 4x | system = setup + mensalidade (+ 4x no setup)
   */
  const PRICING = [
    {
      id: "landing",
      kind: "site",
      label: {
        pt: "Landing page / site bem simples",
        en: "Landing page / simple site",
      },
      brl: "R$ 600\u20131.000",
      usd: "$200\u2013450",
      includes: {
        pt: [
          "P\u00e1gina \u00fanica focada em convers\u00e3o",
          "Layout responsivo (mobile e desktop)",
          "Se\u00e7\u00f5es de oferta, benef\u00edcios e CTA",
          "Formul\u00e1rio ou link de contato",
        ],
        en: [
          "Single conversion-focused page",
          "Responsive layout (mobile and desktop)",
          "Offer, benefits, and CTA sections",
          "Contact form or link",
        ],
      },
    },
    {
      id: "institutional",
      kind: "site",
      label: {
        pt: "Site institucional",
        en: "Institutional site",
      },
      brl: "R$ 1.000\u20132.000",
      usd: "$450\u2013700",
      includes: {
        pt: [
          "V\u00e1rias p\u00e1ginas (home, sobre, servi\u00e7os, contato)",
          "Identidade visual alinhada \u00e0 marca",
          "Navega\u00e7\u00e3o clara e responsiva",
          "Formul\u00e1rio de contato",
        ],
        en: [
          "Multiple pages (home, about, services, contact)",
          "Visual identity aligned to the brand",
          "Clear responsive navigation",
          "Contact form",
        ],
      },
    },
    {
      id: "institutional-full",
      kind: "site",
      label: {
        pt: "Site institucional mais completo",
        en: "Full institutional site",
      },
      brl: "R$ 2.000\u20132.500",
      usd: "$700\u20131,000",
      includes: {
        pt: [
          "Estrutura ampliada com mais se\u00e7\u00f5es e p\u00e1ginas",
          "Conte\u00fado e hierarquia mais elaborados",
          "Formul\u00e1rios e CTAs adicionais",
          "Ajustes finos de layout e responsividade",
        ],
        en: [
          "Expanded structure with more sections and pages",
          "Richer content hierarchy",
          "Extra forms and CTAs",
          "Finer layout and responsive polish",
        ],
      },
    },
    {
      id: "site-features",
      kind: "site",
      label: {
        pt: "Site com funcionalidades espec\u00edficas",
        en: "Site with custom features",
      },
      brl: "R$ 2.500\u20135.000",
      usd: "$1,000\u20131,500",
      includes: {
        pt: [
          "Base institucional + recursos sob medida",
          "Integra\u00e7\u00f5es ou fluxos espec\u00edficos do neg\u00f3cio",
          "\u00c1reas din\u00e2micas conforme a necessidade",
          "Escopo alinhado antes da constru\u00e7\u00e3o",
        ],
        en: [
          "Institutional base plus custom features",
          "Integrations or business-specific flows",
          "Dynamic areas as needed",
          "Scope aligned before build",
        ],
      },
    },
    {
      id: "scheduling",
      kind: "system",
      label: {
        pt: "Sistema de agendamento",
        en: "Scheduling system",
      },
      brl: "R$ 2.000\u20135.000",
      usd: "$1,000\u20132,000",
      monthly: {
        brl: "R$ 50\u2013200/m\u00eas",
        usd: "$20\u201360/mo",
      },
      includes: {
        pt: [
          "Reservas e gest\u00e3o de hor\u00e1rios",
          "Agenda para cl\u00ednicas, sal\u00f5es ou consultorias",
          "Painel administrativo",
          "Escopo alinhado antes da constru\u00e7\u00e3o",
        ],
        en: [
          "Bookings and time-slot management",
          "Calendar for clinics, salons, or consultancies",
          "Admin panel",
          "Scope aligned before build",
        ],
      },
    },
    {
      id: "orders",
      kind: "system",
      label: {
        pt: "Sistema de pedidos / vendas",
        en: "Orders & sales system",
      },
      brl: "R$ 3.000\u20138.000",
      usd: "$1,400\u20132,500",
      monthly: {
        brl: "R$ 400/m\u00eas",
        usd: "$150/mo",
      },
      includes: {
        pt: [
          "Card\u00e1pio, carrinho e checkout",
          "Pagamentos e painel de pedidos",
          "Fluxo de vendas para o dia a dia",
          "Escopo alinhado antes da constru\u00e7\u00e3o",
        ],
        en: [
          "Menu, cart, and checkout",
          "Payments and orders admin panel",
          "Day-to-day sales flow",
          "Scope aligned before build",
        ],
      },
    },
    {
      id: "erp",
      kind: "system",
      label: {
        pt: "Sistema de gest\u00e3o / ERP / CRM",
        en: "Management / ERP / CRM system",
      },
      brl: "R$ 5.000\u201315.000",
      usd: "$2,000\u20135,000",
      monthly: {
        brl: "R$ 800/m\u00eas",
        usd: "$250/mo",
      },
      includes: {
        pt: [
          "Vendas, estoque, financeiro e clientes",
          "Relat\u00f3rios e analytics",
          "M\u00f3dulos conforme o escopo do projeto",
          "Escopo alinhado antes da constru\u00e7\u00e3o",
        ],
        en: [
          "Sales, inventory, finance, and customers",
          "Reports and analytics",
          "Modules according to project scope",
          "Scope aligned before build",
        ],
      },
    },
    {
      id: "custom",
      kind: "custom",
      label: {
        pt: "Sistema muito personalizado",
        en: "Highly custom system",
      },
      brl: "Or\u00e7amento sob demanda",
      usd: "Custom quote",
      includes: {
        pt: [
          "Dashboards, IA e fluxos espec\u00edficos",
          "Arquitetura sob medida para o neg\u00f3cio",
          "Escopo, prazo e valores negociados",
          "Mensalidade definida conforme o projeto",
        ],
        en: [
          "Dashboards, AI, and specific workflows",
          "Architecture tailored to the business",
          "Scope, timeline, and pricing negotiated",
          "Monthly fee defined per project",
        ],
      },
    },
  ];

  /**
   * 1 carousel for all sites, 1 per system.
   * Screenshots live in assets/screenshots/<pasta>/.
   */
  const SECTIONS = [
    {
      id: "sites",
      titleKey: "section.sites.title",
      descKey: "section.sites.desc",
      slides: [
        {
          src: "assets/screenshots/sites/elitium-site.png",
          caption: {
            pt: "Elitium Site \u2014 Landing do ERP",
            en: "Elitium Site \u2014 ERP landing page",
          },
        },
        {
          src: "assets/screenshots/sites/VidaPlena-site.png",
          caption: {
            pt: "Cl\u00ednica Vida Plena \u2014 Site institucional",
            en: "Clinica Vida Plena \u2014 Institutional site",
          },
        },
        {
          src: "assets/screenshots/sites/PlanAI-site.png",
          caption: {
            pt: "PlanAI \u2014 Landing do produto",
            en: "PlanAI \u2014 Product landing",
          },
        },
      ],
    },
    {
      id: "orders",
      showcase: "https://github.com/SudreScodeS/oBasiquinho-showcase",
      titleKey: "section.orders.title",
      descKey: "section.orders.desc",
      slides: [
        {
          src: "assets/screenshots/pedidos/cardapio.png",
          caption: {
            pt: "Basiquinho \u2014 Card\u00e1pio e pedidos",
            en: "Basiquinho \u2014 Menu & ordering",
          },
        },
        {
          src: "assets/screenshots/pedidos/AreaPix.png",
          caption: {
            pt: "Basiquinho \u2014 Checkout e PIX",
            en: "Basiquinho \u2014 Checkout & PIX",
          },
        },
        {
          src: "assets/screenshots/pedidos/admin.png",
          caption: {
            pt: "Basiquinho \u2014 Painel admin",
            en: "Basiquinho \u2014 Admin panel",
          },
        },
      ],
    },
    {
      id: "erp",
      showcase: "https://github.com/SudreScodeS/Elitium-ERP-showcase",
      titleKey: "section.erp.title",
      descKey: "section.erp.desc",
      wip: true,
      slides: [
        {
          src: "assets/screenshots/erp/dashboard.png",
          caption: {
            pt: "Elitium ERP \u2014 Dashboard de vendas",
            en: "Elitium ERP \u2014 Sales dashboard",
          },
        },
        {
          src: "assets/screenshots/erp/estoque.png",
          caption: {
            pt: "Elitium ERP \u2014 Estoque e financeiro",
            en: "Elitium ERP \u2014 Inventory & finance",
          },
        },
        {
          src: "assets/screenshots/erp/AssistenteAI.png",
          caption: {
            pt: "Elitium ERP \u2014 Analytics e assistente IA",
            en: "Elitium ERP \u2014 Analytics & AI assistant",
          },
        },
      ],
    },
    {
      id: "scheduling",
      showcase: "https://github.com/SudreScodeS/GeSys-showcase",
      titleKey: "section.scheduling.title",
      descKey: "section.scheduling.desc",
      wip: true,
      slides: [
        {
          src: "assets/screenshots/agendamento/home.png",
          caption: {
            pt: "GeSis Agenda \u2014 Site do tenant (home)",
            en: "GeSis Agenda \u2014 Tenant home",
          },
        },
        {
          src: "assets/screenshots/agendamento/agenda.png",
          caption: {
            pt: "GeSis Agenda \u2014 Calend\u00e1rio de agendamento",
            en: "GeSis Agenda \u2014 Booking calendar",
          },
        },
        {
          src: "assets/screenshots/agendamento/overview.png",
          caption: {
            pt: "GeSis Agenda \u2014 Painel admin (overview)",
            en: "GeSis Agenda \u2014 Admin overview",
          },
        },
        {
          src: "assets/screenshots/agendamento/agendaADM.png",
          caption: {
            pt: "GeSis Agenda \u2014 Agenda operacional",
            en: "GeSis Agenda \u2014 Ops agenda",
          },
        },
        {
          src: "assets/screenshots/agendamento/finance.png",
          caption: {
            pt: "GeSis Agenda \u2014 Gestão financeira",
            en: "GeSis Agenda \u2014 Financial management",
          },
        },
      ],
    },
    {
      id: "custom",
      titleKey: "section.custom.title",
      descKey: "section.custom.desc",
      slides: [
        {
          src: "assets/screenshots/personalizado/dashboard.png",
          caption: {
            pt: "PlanAI \u2014 Dashboard e gr\u00e1ficos",
            en: "PlanAI \u2014 Dashboard & charts",
          },
        },
        {
          src: "assets/screenshots/personalizado/copilot.png",
          caption: {
            pt: "PlanAI \u2014 Copilot e colabora\u00e7\u00e3o",
            en: "PlanAI \u2014 Copilot & collaboration",
          },
        },
      ],
    },
  ];

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pricingPlanLabel(row, locale) {
    if (row.kind === "site") {
      return locale === "en" ? "Up to 4 installments" : "At\u00e9 4x";
    }
    if (row.kind === "system" && row.monthly) {
      const monthly = locale === "en" ? row.monthly.usd : row.monthly.brl;
      const orPay = locale === "en" ? "or up to 4x on setup" : "ou at\u00e9 4x no setup";
      return monthly + " \u00b7 " + orPay;
    }
    return locale === "en" ? "Quote on request" : "Sob consulta";
  }

  function renderPricing() {
    const locale = getLocale();
    const tbody = document.getElementById("pricing-body");
    if (!tbody) return;
    const tipTitle = locale === "en" ? "Includes" : "Inclui";
    const lastFlipFrom = Math.max(0, PRICING.length - 2);
    tbody.innerHTML = PRICING.map(function (row, index) {
      const label = row.label[locale] || row.label.pt;
      const price = locale === "en" ? row.usd : row.brl;
      const plan = pricingPlanLabel(row, locale);
      const includes = (row.includes && (row.includes[locale] || row.includes.pt)) || [];
      const tipId = "pricing-tip-" + row.id;
      const tipPos = index >= lastFlipFrom ? " pricing-tip--above" : "";
      const list = includes
        .map(function (item) {
          return "<li>" + escapeHtml(item) + "</li>";
        })
        .join("");
      return (
        '<tr class="pricing-row" data-kind="' +
        escapeHtml(row.kind) +
        '">' +
        '<td class="pricing-col-product">' +
        '<button type="button" class="pricing-product" aria-expanded="false" aria-describedby="' +
        tipId +
        '">' +
        '<span class="pricing-product-name">' +
        escapeHtml(label) +
        "</span>" +
        '<span class="pricing-product-hint" aria-hidden="true">i</span>' +
        '<span class="pricing-tip' +
        tipPos +
        '" id="' +
        tipId +
        '" role="tooltip">' +
        '<span class="pricing-tip-title">' +
        escapeHtml(tipTitle) +
        "</span>" +
        "<ul>" +
        list +
        "</ul>" +
        "</span>" +
        "</button>" +
        "</td>" +
        '<td class="pricing-col-price">' +
        escapeHtml(price) +
        "</td>" +
        '<td class="pricing-col-plan">' +
        escapeHtml(plan) +
        "</td>" +
        "</tr>"
      );
    }).join("");
    wirePricingTips();
  }

  function closePricingTips(except) {
    Array.prototype.forEach.call(document.querySelectorAll(".pricing-product.is-tip-open"), function (btn) {
      if (btn === except) return;
      btn.classList.remove("is-tip-open");
      btn.setAttribute("aria-expanded", "false");
    });
  }

  function wirePricingTips() {
    const tbody = document.getElementById("pricing-body");
    if (!tbody || tbody.dataset.tipWired === "1") return;
    tbody.dataset.tipWired = "1";

    tbody.addEventListener("click", function (e) {
      const btn = e.target.closest && e.target.closest(".pricing-product");
      if (!btn || !tbody.contains(btn)) return;
      e.preventDefault();
      e.stopPropagation();
      const open = !btn.classList.contains("is-tip-open");
      closePricingTips(btn);
      btn.classList.toggle("is-tip-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("click", function () {
      closePricingTips();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closePricingTips();
    });
  }

  function buildCarousel(section) {
    const locale = getLocale();
    const slides = section.slides;
    const firstCaption = slides[0]
      ? slides[0].caption[locale] || slides[0].caption.pt
      : "";

    const slidesHtml = slides
      .map(function (slide, i) {
        const caption = slide.caption[locale] || slide.caption.pt;
        const media = slide.src
          ? '<span class="slide-media"><img src="' +
            escapeHtml(slide.src) +
            '" alt="' +
            escapeHtml(caption) +
            '" loading="lazy" decoding="async" /><span class="slide-hint"><span data-i18n="carousel.hint">' +
            escapeHtml(t("carousel.hint")) +
            '</span></span><span class="slide-tap-hint" data-i18n="carousel.hintTouch">' +
            escapeHtml(t("carousel.hintTouch")) +
            "</span></span>"
          : '<div class="slide-placeholder" aria-hidden="true"><span>' +
            escapeHtml(t(section.wip ? "carousel.wip" : "carousel.placeholder")) +
            "</span></div>";
        return (
          '<article class="cover-card' +
          (i === 0 ? " is-active" : "") +
          '" data-index="' +
          i +
          '" role="group" aria-roledescription="slide" aria-label="' +
          (i + 1) +
          " / " +
          slides.length +
          '"><button type="button" class="slide-open" data-open-lightbox data-section="' +
          section.id +
          '" data-index="' +
          i +
          '" data-i18n-aria="carousel.open" aria-label="' +
          escapeHtml(t("carousel.open")) +
          '">' +
          media +
          "</button>" +
          (section.wip
            ? '<span class="wip-badge"><span class="wip-dot" aria-hidden="true"></span><span data-i18n="carousel.wip">' +
              escapeHtml(t("carousel.wip")) +
              "</span></span>"
            : "") +
          "</article>"
        );
      })
      .join("");

    const dots =
      slides.length > 1
        ? '<div class="carousel-dots" role="tablist">' +
          slides
            .map(function (_, i) {
              return (
                '<button type="button" class="dot' +
                (i === 0 ? " is-active" : "") +
                '" data-go="' +
                i +
                '" aria-label="' +
                (i + 1) +
                '" role="tab" aria-selected="' +
                (i === 0) +
                '"></button>'
              );
            })
            .join("") +
          "</div>"
        : "";

    const prevBtn =
      slides.length > 1
        ? '<button type="button" class="carousel-btn prev" data-i18n-aria="carousel.prev" aria-label="' +
          escapeHtml(t("carousel.prev")) +
          '"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M15 18l-6-6 6-6"/></svg></button>'
        : '<span class="carousel-btn-spacer" aria-hidden="true"></span>';

    const nextBtn =
      slides.length > 1
        ? '<button type="button" class="carousel-btn next" data-i18n-aria="carousel.next" aria-label="' +
          escapeHtml(t("carousel.next")) +
          '"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M9 18l6-6-6-6"/></svg></button>'
        : '<span class="carousel-btn-spacer" aria-hidden="true"></span>';

    return (
      '<section class="work-section" id="' +
      section.id +
      '" data-section="' +
      section.id +
      '"><div class="container section-head"><h3 data-i18n="' +
      section.titleKey +
      '">' +
      escapeHtml(t(section.titleKey)) +
      '</h3><p data-i18n="' +
      section.descKey +
      '">' +
      escapeHtml(t(section.descKey)) +
      "</p>" +
      (section.showcase
        ? '<a class="work-showcase" href="' +
          escapeHtml(section.showcase) +
          '" target="_blank" rel="noopener noreferrer" data-i18n="carousel.showcase">' +
          escapeHtml(t("carousel.showcase")) +
          "</a>"
        : "") +
      '</div><div class="carousel" data-carousel="' +
      section.id +
      '" aria-roledescription="carousel"><div class="carousel-stage">' +
      prevBtn +
      '<div class="coverflow" aria-live="polite"><div class="coverflow-scene">' +
      slidesHtml +
      '</div></div>' +
      nextBtn +
      '</div><p class="carousel-caption">' +
      escapeHtml(firstCaption) +
      "</p>" +
      dots +
      "</div></section>"
    );
  }

  function initCarousel(root) {
    const slides = Array.prototype.slice.call(root.querySelectorAll(".cover-card"));
    const sectionId = root.getAttribute("data-carousel");
    const section = findSection(sectionId);
    let index = 0;
    const dots = Array.prototype.slice.call(root.querySelectorAll(".dot"));
    const prev = root.querySelector(".carousel-btn.prev");
    const next = root.querySelector(".carousel-btn.next");
    const captionEl = root.querySelector(".carousel-caption");
    let autoplayTimer = null;
    let touchStartX = 0;

    function layout() {
      const n = slides.length;
      const reduce = prefersReducedMotion();
      slides.forEach(function (card, i) {
        let offset = i - index;
        if (n > 2) {
          if (offset > n / 2) offset -= n;
          if (offset < -n / 2) offset += n;
        }
        const abs = Math.abs(offset);
        const x = offset * (window.innerWidth < 981 ? 28 : 40);
        const z = reduce ? 0 : -abs * 90;
        const rotY = reduce ? 0 : offset * -32;
        const scale = offset === 0 ? 1 : Math.max(0.7, 1 - abs * 0.16);
        const opacity = abs > 2 ? 0 : Math.max(0.35, 1 - abs * 0.28);
        card.style.transform =
          "translate(-50%, -50%) translateX(" +
          x +
          "%) translateZ(" +
          z +
          "px) rotateY(" +
          rotY +
          "deg) scale(" +
          scale +
          ")";
        card.style.zIndex = String(200 - abs * 10);
        card.style.opacity = String(opacity);
        card.style.pointerEvents = abs <= 1 ? "auto" : "none";
        card.style.filter = abs === 0 ? "none" : "brightness(0.82)";
        card.setAttribute("aria-hidden", offset === 0 ? "false" : "true");
        card.classList.toggle("is-active", offset === 0);
      });

      dots.forEach(function (d, i) {
        d.classList.toggle("is-active", i === index);
        d.setAttribute("aria-selected", String(i === index));
      });

      if (captionEl && section && section.slides[index]) {
        const locale = getLocale();
        const slide = section.slides[index];
        const nextText = slide.caption[locale] || slide.caption.pt;
        if (captionEl.textContent === nextText) return;
        captionEl.classList.add("is-fading");
        window.setTimeout(function () {
          captionEl.textContent = nextText;
          captionEl.classList.remove("is-fading");
        }, 160);
      }
    }

    function go(to) {
      if (!slides.length) return;
      index = ((to % slides.length) + slides.length) % slides.length;
      layout();
    }

    function stopAutoplay() {
      if (autoplayTimer) clearInterval(autoplayTimer);
      autoplayTimer = null;
    }

    function startAutoplay() {
      if (prefersReducedMotion() || slides.length <= 1) return;
      stopAutoplay();
      autoplayTimer = setInterval(function () {
        go(index + 1);
      }, 7000);
    }

    if (prev) {
      prev.addEventListener("click", function (e) {
        e.stopPropagation();
        go(index - 1);
        startAutoplay();
      });
    }
    if (next) {
      next.addEventListener("click", function (e) {
        e.stopPropagation();
        go(index + 1);
        startAutoplay();
      });
    }
    dots.forEach(function (d) {
      d.addEventListener("click", function () {
        go(Number(d.getAttribute("data-go")));
        startAutoplay();
      });
    });

    slides.forEach(function (card) {
      card.addEventListener("click", function (e) {
        const i = Number(card.getAttribute("data-index"));
        if (i !== index) {
          e.preventDefault();
          go(i);
          startAutoplay();
        }
      });
    });

    Array.prototype.forEach.call(root.querySelectorAll("[data-open-lightbox]"), function (btn) {
      btn.addEventListener("click", function (e) {
        const i = Number(btn.getAttribute("data-index"));
        if (i !== index) {
          e.preventDefault();
          go(i);
          startAutoplay();
          return;
        }
        stopAutoplay();
        openLightbox(sectionId, index);
      });
    });

    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") {
        go(index - 1);
        startAutoplay();
      }
      if (e.key === "ArrowRight") {
        go(index + 1);
        startAutoplay();
      }
    });
    root.setAttribute("tabindex", "0");

    root.addEventListener("mouseenter", stopAutoplay);
    root.addEventListener("mouseleave", startAutoplay);
    root.addEventListener("focusin", stopAutoplay);
    root.addEventListener("focusout", function (e) {
      if (!root.contains(e.relatedTarget)) startAutoplay();
    });

    root.addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    root.addEventListener(
      "touchend",
      function (e) {
        const dx = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(dx) < 40) return;
        go(dx < 0 ? index + 1 : index - 1);
        startAutoplay();
      },
      { passive: true }
    );

    window.addEventListener(
      "resize",
      function () {
        layout();
      },
      { passive: true }
    );

    layout();
    startAutoplay();
  }

  /* —— Lightbox —— */
  const lightboxState = { sectionId: null, index: 0, busy: false };

  function findSection(id) {
    for (let i = 0; i < SECTIONS.length; i++) {
      if (SECTIONS[i].id === id) return SECTIONS[i];
    }
    return null;
  }

  function buildLightboxLayer(section, slide, caption) {
    const layer = document.createElement("div");
    layer.className = "lb-layer";
    if (slide.src) {
      const img = document.createElement("img");
      img.src = slide.src;
      img.alt = caption;
      layer.appendChild(img);
    } else {
      const ph = document.createElement("div");
      ph.className = "slide-placeholder";
      const span = document.createElement("span");
      span.textContent = t(section.wip ? "carousel.wip" : "carousel.placeholder");
      ph.appendChild(span);
      layer.appendChild(ph);
    }
    return layer;
  }

  function updateLightboxChrome(section, caption, opts) {
    opts = opts || {};
    const capEl = document.getElementById("lightbox-caption");
    const dotsWrap = document.getElementById("lightbox-dots");
    const card = document.querySelector(".lightbox-card");

    if (card) {
      let badge = card.querySelector(".wip-badge");
      if (section.wip) {
        if (!badge) {
          badge = document.createElement("span");
          badge.className = "wip-badge is-lightbox";
          card.appendChild(badge);
        }
        badge.innerHTML =
          '<span class="wip-dot" aria-hidden="true"></span><span data-i18n="carousel.wip">' +
          escapeHtml(t("carousel.wip")) +
          "</span>";
        badge.hidden = false;
      } else if (badge) {
        badge.hidden = true;
      }
    }

    if (capEl && !opts.skipCaption) {
      capEl.classList.remove("is-out");
      capEl.classList.add("is-in");
      capEl.textContent = caption;
    }

    if (dotsWrap) {
      dotsWrap.innerHTML = section.slides
        .map(function (_, i) {
          return (
            '<button type="button" class="dot' +
            (i === lightboxState.index ? " is-active" : "") +
            '" data-lb-go="' +
            i +
            '" aria-label="' +
            (i + 1) +
            '"></button>'
          );
        })
        .join("");
      Array.prototype.forEach.call(dotsWrap.querySelectorAll("[data-lb-go]"), function (btn) {
        btn.addEventListener("click", function () {
          const next = Number(btn.getAttribute("data-lb-go"));
          if (next === lightboxState.index || lightboxState.busy) return;
          const dir = next >= lightboxState.index ? 1 : -1;
          lightboxState.index = next;
          renderLightboxSlide({ animate: true, dir: dir });
        });
      });
    }

    const prev = document.getElementById("lightbox-prev");
    const next = document.getElementById("lightbox-next");
    const multi = section.slides.length > 1;
    if (prev) prev.hidden = !multi;
    if (next) next.hidden = !multi;
  }

  function paintLightboxContent(section, slide, caption) {
    const media = document.getElementById("lightbox-media");
    if (media) {
      media.innerHTML = "";
      const layer = buildLightboxLayer(section, slide, caption);
      layer.classList.add("is-shown");
      media.appendChild(layer);
    }
    updateLightboxChrome(section, caption);
  }

  function animateCaption(caption) {
    const capEl = document.getElementById("lightbox-caption");
    if (!capEl) return;
    capEl.classList.remove("is-in");
    capEl.classList.add("is-out");
    window.setTimeout(function () {
      capEl.textContent = caption;
      capEl.classList.remove("is-out");
      requestAnimationFrame(function () {
        capEl.classList.add("is-in");
      });
    }, 180);
  }

  function whenLayerReady(layer, done) {
    const img = layer.querySelector("img");
    if (!img || img.complete) {
      done();
      return;
    }
    let finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      img.removeEventListener("load", finish);
      img.removeEventListener("error", finish);
      done();
    }
    img.addEventListener("load", finish);
    img.addEventListener("error", finish);
    window.setTimeout(finish, 450);
  }

  function renderLightboxSlide(opts) {
    opts = opts || {};
    const section = findSection(lightboxState.sectionId);
    const lb = document.getElementById("lightbox");
    if (!section || !lb) return;

    const locale = getLocale();
    const slide = section.slides[lightboxState.index];
    if (!slide) return;

    const caption = slide.caption[locale] || slide.caption.pt;
    const media = document.getElementById("lightbox-media");
    const hasCurrent = media && media.querySelector(".lb-layer");
    const animate = opts.animate && hasCurrent;
    const dir = opts.dir || 1;

    if (!animate || prefersReducedMotion()) {
      paintLightboxContent(section, slide, caption);
      lightboxState.busy = false;
      return;
    }

    if (lightboxState.busy) return;
    lightboxState.busy = true;

    const outgoing = media.querySelector(".lb-layer.is-shown") || media.querySelector(".lb-layer");
    const incoming = buildLightboxLayer(section, slide, caption);
    incoming.classList.add(dir < 0 ? "is-enter-prev" : "is-enter-next");
    media.appendChild(incoming);

    animateCaption(caption);
    updateLightboxChrome(section, caption, { skipCaption: true });

    whenLayerReady(incoming, function () {
      void media.offsetWidth;
      requestAnimationFrame(function () {
        if (outgoing) {
          outgoing.classList.remove("is-shown");
          outgoing.classList.add(dir < 0 ? "is-leave-prev" : "is-leave-next");
        }
        incoming.classList.remove("is-enter-prev", "is-enter-next");
        incoming.classList.add("is-shown");

        window.setTimeout(function () {
          if (outgoing && outgoing.parentNode === media) outgoing.remove();
          Array.prototype.forEach.call(media.querySelectorAll(".lb-layer"), function (layer) {
            if (layer !== incoming) layer.remove();
          });
          lightboxState.busy = false;
        }, 580);
      });
    });
  }

  function openLightbox(sectionId, index) {
    const lb = document.getElementById("lightbox");
    if (!lb || !findSection(sectionId)) return;
    lightboxState.sectionId = sectionId;
    lightboxState.index = index || 0;
    lightboxState.busy = false;

    const media = document.getElementById("lightbox-media");
    if (media) media.innerHTML = "";

    renderLightboxSlide({ animate: false });
    lb.hidden = false;
    lb.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");

    requestAnimationFrame(function () {
      lb.classList.add("is-open");
      const capEl = document.getElementById("lightbox-caption");
      if (capEl) {
        capEl.classList.remove("is-out");
        capEl.classList.add("is-in");
      }
    });

    const closeBtn = lb.querySelector(".lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb || lb.hidden) return;
    lb.classList.remove("is-open");
    document.body.classList.remove("lightbox-open");
    window.setTimeout(function () {
      lb.hidden = true;
      lb.setAttribute("aria-hidden", "true");
      lightboxState.sectionId = null;
      lightboxState.busy = false;
    }, 420);
  }

  function lightboxStep(delta) {
    const section = findSection(lightboxState.sectionId);
    if (!section || section.slides.length < 2 || lightboxState.busy) return;
    lightboxState.index =
      (lightboxState.index + delta + section.slides.length) % section.slides.length;
    renderLightboxSlide({ animate: true, dir: delta });
  }

  function initLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb) return;

    Array.prototype.forEach.call(lb.querySelectorAll("[data-lightbox-close]"), function (el) {
      el.addEventListener("click", closeLightbox);
    });

    document.getElementById("lightbox-prev")?.addEventListener("click", function () {
      lightboxStep(-1);
    });
    document.getElementById("lightbox-next")?.addEventListener("click", function () {
      lightboxStep(1);
    });

    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") lightboxStep(-1);
      if (e.key === "ArrowRight") lightboxStep(1);
    });
  }

  function renderSections() {
    const mount = document.getElementById("works-mount");
    if (!mount) return;
    mount.innerHTML = SECTIONS.map(buildCarousel).join("");
    Array.prototype.forEach.call(mount.querySelectorAll("[data-carousel]"), initCarousel);
  }

  function refreshCaptions() {
    const locale = getLocale();
    SECTIONS.forEach(function (section) {
      const root = document.querySelector('[data-carousel="' + section.id + '"]');
      if (!root) return;
      Array.prototype.forEach.call(root.querySelectorAll(".cover-card"), function (card, i) {
        const slide = section.slides[i];
        if (!slide) return;
        const caption = slide.caption[locale] || slide.caption.pt;
        const img = card.querySelector("img");
        if (img) img.alt = caption;
        const ph = card.querySelector(".slide-placeholder span");
        if (ph) ph.textContent = t(section.wip ? "carousel.wip" : "carousel.placeholder");
        const openBtn = card.querySelector(".slide-open");
        if (openBtn) openBtn.setAttribute("aria-label", t("carousel.open"));
        const hint = card.querySelector(".slide-hint span");
        if (hint) hint.textContent = t("carousel.hint");
        const tapHint = card.querySelector(".slide-tap-hint");
        if (tapHint) tapHint.textContent = t("carousel.hintTouch");
        const wipBadge = card.querySelector(".wip-badge [data-i18n='carousel.wip']");
        if (wipBadge) wipBadge.textContent = t("carousel.wip");
      });
      const active = root.querySelector(".cover-card.is-active");
      const captionEl = root.querySelector(".carousel-caption");
      if (active && captionEl) {
        const i = Number(active.getAttribute("data-index"));
        const slide = section.slides[i];
        if (slide) captionEl.textContent = slide.caption[locale] || slide.caption.pt;
      }
    });
    if (!document.getElementById("lightbox")?.hidden) renderLightboxSlide();
  }

  function wireContact() {
    const wa = document.getElementById("contact-whatsapp");
    if (!wa) return;
    const locale = getLocale();
    const text = WA_MESSAGES[locale] || WA_MESSAGES.pt;
    wa.href =
      "https://wa.me/" + CONTACT.whatsapp + "?text=" + encodeURIComponent(text);
  }

  function initNavScroll() {
    const nav = document.querySelector(".site-nav");
    if (!nav) return;
    function onScroll() {
      nav.classList.toggle("scrolled", window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function navOffset() {
    const raw = getComputedStyle(document.documentElement).getPropertyValue("--nav-h");
    const navH = parseFloat(raw) || 64;
    return navH + 24;
  }

  function scrollToAnchor(id, behavior) {
    if (!id) return false;
    const smooth = behavior || (prefersReducedMotion() ? "auto" : "smooth");

    if (id === "top") {
      window.scrollTo({ top: 0, behavior: smooth });
      return true;
    }

    const target = document.getElementById(id);
    if (!target) return false;

    const focusEl =
      id === "works"
        ? target.querySelector(".works-head") || target
        : target.querySelector(".section-head h3") ||
          target.querySelector(".section-head h2") ||
          target.querySelector(".section-head") ||
          target;

    // Sites: um pouco mais abaixo que o offset padrão, com folga da navbar
    let offset = navOffset();
    if (id === "sites") offset = Math.max(8, offset - 20);

    const top = focusEl.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: smooth,
    });
    return true;
  }

  function initAnchorLinks() {
    document.addEventListener("click", function (e) {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const id = href.slice(1);
      if (!document.getElementById(id)) return;
      e.preventDefault();
      if (scrollToAnchor(id)) {
        history.pushState(null, "", href);
      }
    });

    if (location.hash && location.hash.length > 1) {
      const id = location.hash.slice(1);
      requestAnimationFrame(function () {
        scrollToAnchor(id, "auto");
      });
    }
  }

  function initWorksRail() {
    const rail = document.getElementById("works-rail");
    const works = document.getElementById("works");
    const pricing = document.getElementById("pricing");
    if (!rail || !works) return;

    const links = Array.prototype.slice.call(rail.querySelectorAll("[data-rail]"));
    const sections = Array.prototype.slice.call(
      document.querySelectorAll("#works-mount .work-section")
    );

    // Histerese + corte antecipado ao chegar em Preços (evita jump visual)
    const SHOW_AT = 0.55;
    const HIDE_AT = 0.4;
    const PRICING_CUTOFF = 0.72; // some a rail assim que Preços entra no terço inferior
    let railOpen = false;
    let raf = 0;

    function setVisible(on) {
      if (railOpen === on) return;
      railOpen = on;
      rail.classList.toggle("is-visible", on);
      rail.setAttribute("aria-hidden", on ? "false" : "true");
    }

    function setActive(id) {
      links.forEach(function (link) {
        link.classList.toggle("is-active", link.getAttribute("data-rail") === id);
      });
    }

    function worksViewportRatio() {
      const rect = works.getBoundingClientRect();
      const top = Math.max(rect.top, 0);
      const bottom = Math.min(rect.bottom, window.innerHeight);
      const visible = Math.max(0, bottom - top);
      return visible / Math.max(1, window.innerHeight);
    }

    function pricingIsApproaching() {
      if (!pricing) return false;
      return pricing.getBoundingClientRect().top < window.innerHeight * PRICING_CUTOFF;
    }

    function updateVisibility() {
      // Prioridade: se Preços já entrou na área útil, some a rail imediatamente
      if (pricingIsApproaching()) {
        setVisible(false);
        return;
      }
      const ratio = worksViewportRatio();
      if (!railOpen && ratio >= SHOW_AT) setVisible(true);
      else if (railOpen && ratio <= HIDE_AT) setVisible(false);
    }

    function updateActive() {
      if (!railOpen || !sections.length) return;
      const marker = window.innerHeight * 0.38;
      let current = sections[0].id;
      for (let i = 0; i < sections.length; i++) {
        const top = sections[i].getBoundingClientRect().top;
        if (top <= marker) current = sections[i].id;
      }
      setActive(current);
    }

    function onScroll() {
      if (raf) return;
      raf = window.requestAnimationFrame(function () {
        raf = 0;
        updateVisibility();
        updateActive();
      });
    }

    updateVisibility();
    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
  }

  function initReveal() {
    document.documentElement.classList.add("js-ready");
    const revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  function boot() {
    try {
      initI18n();
      renderSections();
      renderPricing();
      wireContact();
      initNavScroll();
      initAnchorLinks();
      initWorksRail();
      initReveal();
      initLightbox();
      applyI18n(getLocale());

      document.addEventListener("localechange", function () {
        renderPricing();
        refreshCaptions();
        applyI18n(getLocale());
        wireContact();
      });
    } catch (err) {
      console.error(err);
      document.documentElement.classList.remove("js-ready");
      Array.prototype.forEach.call(document.querySelectorAll(".reveal"), function (el) {
        el.classList.add("is-visible");
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
