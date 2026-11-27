/* Horizon Alumni seal — https://www.horizonnavy.com/horizon-alumni
   Graduates paste a small block in their website footer; this script draws the seal in it.
   One change here updates every client's site. Notes: README.md, "Horizon Alumni seal". */
(function () {
  "use strict";
  try {
    // ---------- Copy and links ----------
    var LINE_1 = "We're a proud Horizon Alumni graduate.";
    var LINE_2 = "Our marketing was built with "; // followed by the "Horizon Navy" link
    var NAME = "Horizon Navy";
    var LINE_2_END = ".";
    var RING = "HORIZON ALUMNI · A HORIZON NAVY GRADUATE ·";
    var TITLE = "Proud Horizon Alumni: a graduate of the Clear Horizon Path with Horizon Navy";
    var ALUMNI_URL = "https://www.horizonnavy.com/horizon-alumni";
    var HOME_URL = "https://www.horizonnavy.com";

    // ---------- Styles ----------
    var THEMES = ["transparent", "dark", "light"]; // the first one is the default
    var INNER_FILL = { transparent: "none", dark: "#172b52", light: "#ffffff" };
    var FONT = "\"HN Seal Archivo\",\"Archivo\",\"Helvetica Neue\",Arial,sans-serif";
    var CSS =
      // The host site can still place the seal (margins, alignment), but not reshape it.
      ":host{display:block!important;box-sizing:border-box!important;width:auto!important;height:auto!important;min-width:0!important;max-width:100%!important;min-height:0!important;max-height:none!important;" +
        "padding:0!important;border:0!important;background:none!important;box-shadow:none!important;overflow:visible!important;transform:none!important;filter:none!important;opacity:1!important;font-size:0!important;line-height:0!important;text-indent:0!important}" +
      "*{box-sizing:border-box}" +
      // Nothing is inherited from the host site except its text color (and whether it's hidden).
      ".seal{all:initial;box-sizing:border-box;direction:ltr;visibility:inherit;pointer-events:inherit;color:inherit;" +
        "display:inline-flex;align-items:center;gap:16px;max-width:100%;vertical-align:top;" +
        "font-family:" + FONT + ";font-weight:300;font-size:18px;line-height:1.3;text-align:left;" +
        "-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;-webkit-text-size-adjust:100%;text-size-adjust:100%}" +
      ".seal--dark,.seal--light{border-radius:60px;padding:14px 24px 14px 14px}" +
      ".seal--dark{background:#101d3a;color:#f4f0d8}" +
      ".seal--light{background:#f4f7fb;color:#172b52;border:1px solid #dde3ea}" +
      "a{color:inherit;text-decoration:none;cursor:pointer;border-radius:3px;outline:none}" +
      "a:focus-visible{outline:2px solid #3fa7d0;outline-offset:3px;box-shadow:0 0 0 1px currentColor}" +
      ".mark{flex:none;display:block;width:80px;height:80px;border-radius:50%}" +
      "svg{display:block;width:80px;height:80px}" +
      ".lines{display:block;min-width:0}" +
      ".line{display:block;margin:0}" +
      ".rule{display:block;height:1px;margin:9px 0;background:currentColor;opacity:.22}" +
      ".line--2{font-size:13px;line-height:1.4}" +
      ".seal--transparent .line--2{color:color-mix(in srgb,currentColor 72%,transparent)}" +
      ".seal--dark .line--2{color:#dde3ea}" +
      ".seal--light .line--2{color:#5c6f92}" +
      ".line--2 a{font-weight:500;text-decoration:underline;text-decoration-thickness:.5px;text-underline-offset:3px;" +
        "text-decoration-color:color-mix(in srgb,currentColor 45%,transparent)}";

    // ---------- Font (from horizonnavy.com, or from the copy of the site being previewed) ----------
    var script = document.currentScript;
    var from = script && /^https?:\/\/[^\/]+(?=\/seal\/embed\.js)/.exec(script.src || "");
    var FONTS = (from ? from[0] : HOME_URL) + "/assets/fonts/Archivo-";

    function loadFont() {
      // Browsers ignore @font-face inside a Shadow DOM, so the font is added to the page under its own name.
      // It downloads in the background, only when a seal is on the page.
      if (window.__hnSealFont || !window.FontFace || !document.fonts) return;
      window.__hnSealFont = true;
      [["300", "Light"], ["500", "Medium"]].forEach(function (f) {
        document.fonts.add(new FontFace("HN Seal Archivo", "url(" + FONTS + f[1] + ".woff2) format(\"woff2\")", { weight: f[0], style: "normal", display: "swap" }));
      });
    }

    // ---------- Markup ----------
    function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }

    function svg(theme, id) {
      var type = " fill=\"currentColor\" font-family=\"" + esc(FONT) + "\" font-weight=\"500\"";
      return "<svg viewBox=\"0 0 260 260\" width=\"80\" height=\"80\" aria-hidden=\"true\" focusable=\"false\">" +
        "<defs><path id=\"" + id + "\" d=\"M130,130 m-104,0 a104,104 0 1,1 208,0 a104,104 0 1,1 -208,0\"/></defs>" +
        "<circle cx=\"130\" cy=\"130\" r=\"123\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\"0.4\"/>" +
        "<circle cx=\"130\" cy=\"130\" r=\"90\" fill=\"" + INNER_FILL[theme] + "\" stroke=\"currentColor\" stroke-opacity=\"0.25\"/>" +
        "<text" + type + " font-size=\"13\"><textPath href=\"#" + id + "\" textLength=\"648\" lengthAdjust=\"spacing\">" + esc(RING) + "</textPath></text>" +
        // The eye: same drawing as assets/img/eye-navy.svg.
        "<g transform=\"translate(88 84) scale(0.21)\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"17\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M200 10v38M110 32l22 32M290 32l-22 32\"/><path d=\"M12 182C92 62 308 62 388 182C308 291 92 291 12 182Z\"/><circle cx=\"200\" cy=\"178\" r=\"86\"/><circle cx=\"200\" cy=\"178\" r=\"37\" fill=\"currentColor\" stroke=\"none\"/></g>" +
        "<text x=\"130\" y=\"176\" text-anchor=\"middle\"" + type + " font-size=\"11.5\" letter-spacing=\"0.5\" opacity=\"0.8\">horizonnavy.com</text>" +
        "</svg>";
    }

    function markup(theme, id) {
      var alumni = " href=\"" + ALUMNI_URL + "\" target=\"_blank\" rel=\"noopener\" title=\"" + esc(TITLE) + "\"";
      return "<div class=\"seal seal--" + theme + "\" lang=\"en\">" +
        // The seal repeats line 1's link, so keyboards and screen readers meet it once.
        "<a class=\"mark\"" + alumni + " tabindex=\"-1\" aria-hidden=\"true\">" + svg(theme, id) + "</a>" +
        "<div class=\"lines\">" +
          "<p class=\"line line--1\"><a" + alumni + ">" + esc(LINE_1) + "</a></p>" +
          "<span class=\"rule\"></span>" +
          "<p class=\"line line--2\">" + esc(LINE_2) + "<a href=\"" + HOME_URL + "\" target=\"_blank\" rel=\"noopener\">" + esc(NAME) + "</a>" + esc(LINE_2_END) + "</p>" +
        "</div>" +
      "</div>";
    }

    var count = 0;
    function render(el) {
      if (el.shadowRoot || !el.attachShadow) return;
      var asked = (el.getAttribute("data-theme") || "").trim().toLowerCase();
      var theme = THEMES.indexOf(asked) > -1 ? asked : THEMES[0];

      // Everything that can fail comes before the Shadow DOM, which is what replaces the plain link.
      var box = document.createElement("template");
      box.innerHTML = markup(theme, "hn-ring-" + Math.random().toString(36).slice(2, 8) + "-" + (++count));
      var sheet = null, style = null;
      try {
        sheet = new CSSStyleSheet(); // works even where the site's security policy blocks inline styles
        sheet.replaceSync(CSS);
        if (!("adoptedStyleSheets" in document)) sheet = null;
      } catch (e) { sheet = null; }
      if (!sheet) {
        style = document.createElement("style");
        style.textContent = CSS;
      }

      var root = el.attachShadow({ mode: "open" });
      try {
        if (sheet) root.adoptedStyleSheets = [sheet];
        else root.appendChild(style);
        root.appendChild(box.content);
      } catch (e) {
        root.innerHTML = "<slot></slot>"; // show the plain link again
      }
    }

    function run() {
      try {
        var all = document.querySelectorAll(".horizon-alumni-seal");
        if (!all.length) return;
        for (var i = 0; i < all.length; i++) {
          try { render(all[i]); } catch (e) { /* the plain link stays */ }
        }
        loadFont();
      } catch (e) { /* the plain link stays */ }
    }

    run();
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  } catch (e) { /* the plain link stays */ }
})();
