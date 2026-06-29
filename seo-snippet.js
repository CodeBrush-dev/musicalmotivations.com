// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.musicalmotivations.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.musicalmotivations.com/","title_tag":"Music Learning Adventures for Kids | Musical Motivations","meta_description":"Engaging music stories and educational music for kids. Music Motivations offers children’s music books and resources that make piano study fun and motivating."},{"page_url":"https://www.musicalmotivations.com/portfolio","title_tag":"Piano Method Book & Music Lesson Materials | Musical Motivations","meta_description":"Storyline based learning piano method book for kids. Discover engaging music stories, note recognition games, and music lesson materials for classroom and private study."},{"page_url":"https://www.musicalmotivations.com/pricing-policy","title_tag":"Music Lesson Materials PDF Agreement | Musical Motivations","meta_description":"PDF use agreement for educational music for kids and music lesson materials. Learn how teachers and institutions may use Musical Motivations resources in class."},{"page_url":"https://www.musicalmotivations.com/contact","title_tag":"Contact Musical Motivations | Music Learning Adventures","meta_description":"Contact Musical Motivations about children’s music books, piano method books, and music curriculum resources for classroom teachers and private lessons."},{"page_url":"https://www.musicalmotivations.com/scale-masters-club","title_tag":"Music Lesson Materials: Scales Club | Musical Motivations","meta_description":"Scale Masters Club for young pianists. Structured scale levels support educational music for kids and complement piano method books and music lesson materials."},{"page_url":"https://www.musicalmotivations.com/our-story","title_tag":"Our Story in Educational Music for Kids | Musical Motivations","meta_description":"Learn the story behind Musical Motivations, creators of engaging music stories, piano method books, and music curriculum resources for children and classroom teachers."},{"page_url":"https://www.musicalmotivations.com/coloring-pages","title_tag":"Children’s Music Books Coloring Pages | Musical Motivations","meta_description":"Download free music-themed coloring pages featuring characters from children’s music books and engaging music stories to support educational music for kids."}],"keywords":["Music Learning Adventures","Children's Music Books","Piano Method Book","Music Lesson Materials","Engaging Music Stories","Educational Music for Kids","Note Recognition Games","Music Curriculum Resources","Classroom Teachers LAL Math","Storyline Based Learning"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.musicalmotivations.com/#organization",
  "name": "Musical Motivations",
  "url": "https://www.musicalmotivations.com/",
  "description": "Musical Motivations offers story-based piano and music learning resources for children and students, including the \"Cara and Donny's Musical Adventure\" method book and the novel series \"The Case of the Hidden Treasure\".",
  "logo": {
    "@type": "ImageObject",
    "url": "https://static.wixstatic.com/media/4b2081_44e23d66823c494bb1802d85a412ee35.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/4b2081_44e23d66823c494bb1802d85a412ee35.png"
  },
  "image": [
    "https://static.wixstatic.com/media/4b2081_630182306fbd471e98fe459dd63b42fd~mv2.webp/v1/fill/w_250,h_312,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Case%20of%20the%20hidden%20treasure%20cover%20(1).webp",
    "https://static.wixstatic.com/media/4b2081_aeb5c0095d654426af0f43c5510bae0c~mv2.jpg/v1/fill/w_600,h_374,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Paperback%20(1).jpg",
    "https://static.wixstatic.com/media/4b2081_4fd0fe09521e43ffbc413d134f02bac5~mv2.png/v1/fill/w_563,h_661,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/Cara%20Donny%20method%20Book%20Cover%20Roosevelt.png"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-908-377-9876",
    "contactType": "customer service",
    "email": "MusicalMotivations@gmail.com"
  },
  "founder": {
    "@type": "Person",
    "name": "Thomas Langmaack",
    "jobTitle": "Author",
    "description": "Author of \"The Case of the Hidden Treasure\" and creator of the story-based piano method \"Cara and Donny's Musical Adventure\"."
  },
  "sameAs": [
    "https://youtu.be/sR2034W6zow"
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
