// One-off migration helper: converts sections of the old single-page index.html into JSX view components.
import fs from "node:fs";
import { parseFragment, parse } from "parse5";

const SRC = process.argv[2];
const OUT = process.argv[3];
const html = fs.readFileSync(SRC, "utf8");
const doc = parse(html);

const SPECIALTIES = ["Orthopaedic surgery", "General surgery", "Plastic & reconstructive surgery", "Cardiothoracic surgery", "Neurosurgery", "Urology", "Vascular surgery", "Ear, nose & throat (ENT)", "Paediatric surgery", "Ophthalmology"];
const LOCATIONS = ["Brisbane, QLD", "Gold Coast, QLD", "Sydney, NSW", "Melbourne, VIC", "Perth, WA", "Adelaide, SA"];
const SURG = { s1: "dr-alex-sample", s2: "dr-jordan-example", s3: "dr-priya-placeholder", s4: "dr-sam-demo", s5: "dr-morgan-testcase", s6: "dr-riley-mockup", s7: "dr-casey-prototype", s8: "dr-taylor-specimen" };
const PAGES = ["find-a-surgeon", "for-patients", "referrals", "for-surgeons", "education", "products", "lifestyle", "resources", "stats", "listing-policy", "editorial-policy", "privacy", "contact", "sign-in", "build-notes"];

function mapHash(h) {
  if (h === "home") return "/";
  if (h.startsWith("profile-")) return `/find-a-surgeon/${SURG[h.slice(8)]}/`;
  if (h.startsWith("guide-")) return `/resources/patient-guides/${h.slice(6)}/`;
  if (h.startsWith("stats-")) return `/stats/${h.slice(6)}/`;
  if (h === "article-sample") return "/resources/patient-guides/how-to-choose-a-surgeon/";
  if (h === "claim") return "/for-surgeons/#claim";
  if (h === "referral-interest") return "/referrals/#referral-interest";
  if (PAGES.includes(h)) return `/${h}/`;
  throw new Error("Unmapped hash: " + h);
}

const ATTR = { class: "className", for: "htmlFor", tabindex: "tabIndex", colspan: "colSpan", rowspan: "rowSpan", readonly: "readOnly", autocomplete: "autoComplete", novalidate: "noValidate", crossorigin: "crossOrigin", "stroke-width": "strokeWidth", "stroke-linecap": "strokeLinecap", "stroke-linejoin": "strokeLinejoin", "stroke-dasharray": "strokeDasharray", "stop-color": "stopColor", "font-family": "fontFamily", "font-size": "fontSize", "font-weight": "fontWeight", "text-anchor": "textAnchor" };
const BOOL = new Set(["hidden", "required", "disabled", "readonly", "novalidate"]);
const DROP = new Set(["data-search-form", "data-specialty-select", "data-location-select", "data-spec", "data-loc"]);
const INLINE_PARENTS = new Set(["p", "span", "li", "a", "label", "td", "th", "dd", "dt", "strong", "em", "h1", "h2", "h3", "h4", "summary", "legend", "small", "code"]);
const VOID = new Set(["input", "br", "img", "hr", "meta", "link", "source"]);

const camel = (p) => p.trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase());
function styleObj(s) {
  const parts = s.split(";").map((x) => x.trim()).filter(Boolean).map((d) => {
    const i = d.indexOf(":");
    const k = d.slice(0, i).trim(), v = d.slice(i + 1).trim();
    return `${JSON.stringify(k.startsWith("--") ? k : camel(k))}: ${JSON.stringify(v)}`;
  });
  return `{{ ${parts.join(", ")} }}`;
}
const escText = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\{/g, "&#123;").replace(/\}/g, "&#125;");
const attr = (n, name) => n.attrs?.find((a) => a.name === name)?.value;
const hasClass = (n, c) => (attr(n, "class") || "").split(/\s+/).includes(c);

const usedComponents = new Set();
let needsLink = false;

// Replacement hooks. Return a JSX string to replace the whole element, or {inner} to replace its children.
function hook(n, ctx) {
  const id = attr(n, "id");
  if (n.tagName === "form" && n.attrs.some((a) => a.name === "data-search-form")) {
    usedComponents.add("SearchForm");
    return `<SearchForm variant="${id === "resultsSearch" ? "results" : "home"}" />`;
  }
  if (hasClass(n, "results-layout")) { usedComponents.add("SurgeonResults"); return `<SurgeonResults />`; }
  if (hasClass(n, "tabs")) { usedComponents.add("ResourceTabs"); return `<ResourceTabs />`; }
  if (id === "panel-pat" || id === "panel-sur") return "";
  if (id === "refDone" || id === "claimDone") return "";
  if (n.tagName === "form" && (id === "refForm" || id === "claimForm")) {
    usedComponents.add("ValidatedForm");
    const doneId = id === "refForm" ? "refDone" : "claimDone";
    const done = findById(ctx.root, doneId);
    const doneInner = done.childNodes.map((c) => conv(c, ctx, done)).join("");
    const doneCls = attr(done, "class");
    const formAttrs = attrs(n);
    return `<ValidatedForm name="${id}" doneClassName="${doneCls}" done={<>${doneInner}</>}><form${formAttrs}>${n.childNodes.map((c) => conv(c, ctx, n)).join("")}</form></ValidatedForm>`;
  }
  const inner = { specChips: "<SpecialtyChips />", locChips: "<LocationChips />", eduCards: "<PartnerCards items={EDU_CARDS} />", prodCards: "<PartnerCards items={PRODUCT_CARDS} />", solCards: "<PartnerCards items={SOLUTION_CARDS} />", lifeCards: "<PartnerCards items={LIFESTYLE_CARDS} />", hubCards: "<HubCards />", swatches: "<Swatches />" }[id];
  if (inner) { usedComponents.add(inner.match(/<(\w+)/)[1]); const m = inner.match(/items=\{(\w+)\}/); if (m) usedComponents.add("@" + m[1]); return { inner }; }
  if (hasClass(n, "sf-disclaimer-slot")) { usedComponents.add("StatsDisclaimer"); return { inner: `<StatsDisclaimer idSuffix="${ctx.disc++}" />` }; }
  return null;
}

function findById(node, id) {
  if (attr(node, "id") === id) return node;
  for (const c of node.childNodes || []) { const r = findById(c, id); if (r) return r; }
  return null;
}

function attrs(n) {
  let out = "";
  for (const a of n.attrs) {
    if (DROP.has(a.name)) continue;
    if (a.name === "id" && n.tagName === "section" && false) continue;
    let name = ATTR[a.name] || a.name;
    if (a.name === "style") { out += ` style=${styleObj(a.value)}`; continue; }
    if (a.name === "href" && n.tagName === "a") continue; // handled separately
    if (a.name === "checked") { out += " defaultChecked"; continue; }
    if (a.name === "value" && (n.tagName === "input" || n.tagName === "textarea") && attr(n, "type") !== "checkbox") { name = "defaultValue"; }
    if (BOOL.has(a.name)) { out += ` ${name}`; continue; }
    out += ` ${name}=${JSON.stringify(a.value)}`;
  }
  return out;
}

function conv(n, ctx, parent) {
  if (n.nodeName === "#comment") return "";
  if (n.nodeName === "#text") {
    const t = n.value;
    if (!t.trim()) {
      if (t.includes("\n")) return parent && INLINE_PARENTS.has(parent.tagName) ? '{" "}' : "";
      return '{" "}';
    }
    if (t.includes("\n")) {
      const norm = t.replace(/\s+/g, " ");
      const lead = /^\s/.test(t) ? '{" "}' : "", trail = /\s$/.test(t) ? '{" "}' : "";
      return lead + escText(norm.trim()) + trail;
    }
    // Preserve edge spaces explicitly (JSX keeps same-line spaces, but be safe)
    const lead = t.startsWith(" ") ? '{" "}' : "", trail = t.endsWith(" ") && t.trim() ? '{" "}' : "";
    return lead + escText(t.trim()) + trail;
  }
  const r = hook(n, ctx);
  if (typeof r === "string") return r;
  const tag = n.tagName;
  let a = attrs(n);
  let children;
  if (r && r.inner) children = r.inner;
  else if (tag === "select" && n.attrs.some((x) => x.name === "data-specialty-select" || x.name === "data-location-select")) {
    const list = n.attrs.some((x) => x.name === "data-specialty-select") ? SPECIALTIES : LOCATIONS;
    children = n.childNodes.map((c) => conv(c, ctx, n)).join("") + list.map((s) => `<option value=${JSON.stringify(s)}>${escText(s)}</option>`).join("");
  } else children = n.childNodes.map((c) => conv(c, ctx, n)).join("");

  if (tag === "a") {
    let href = attr(n, "href") || "";
    const spec = attr(n, "data-spec"), loc = attr(n, "data-loc");
    if (href.startsWith("#") && href !== "#main") {
      let path = mapHash(href.slice(1));
      if (spec || loc) {
        const u = new URLSearchParams(); if (spec) u.set("specialty", spec); if (loc) u.set("location", loc);
        path += "?" + u.toString();
      }
      needsLink = true;
      return `<Link href=${JSON.stringify(path)}${a}>${children}</Link>`;
    }
    return `<a href=${JSON.stringify(href)}${a}>${children}</a>`;
  }
  if (VOID.has(tag)) return `<${tag}${a} />`;
  if (tag === "textarea") return `<textarea${a} />`;
  if (!children) return `<${tag}${a}></${tag}>`;
  return `<${tag}${a}>${children}</${tag}>`;
}

function walk(node, fn) { fn(node); (node.childNodes || []).forEach((c) => walk(c, fn)); }

// Collect targets
const views = {};
let footer, proto, mcta;
walk(doc, (n) => {
  const v = n.attrs && attr(n, "data-view");
  if (v) views[v] = n;
  if (n.tagName === "footer") footer = n;
  if (n.tagName === "div" && hasClass(n, "proto")) proto = n;
  if (n.tagName === "div" && hasClass(n, "mcta")) mcta = n;
});

const COMPONENT_IMPORTS = {
  SearchForm: 'import SearchForm from "@/components/SearchForm";',
  SurgeonResults: 'import SurgeonResults from "@/components/SurgeonResults";',
  ResourceTabs: 'import ResourceTabs from "@/components/ResourceTabs";',
  ValidatedForm: 'import ValidatedForm from "@/components/ValidatedForm";',
  SpecialtyChips: 'import { SpecialtyChips, LocationChips } from "@/components/Chips";',
  LocationChips: 'import { SpecialtyChips, LocationChips } from "@/components/Chips";',
  PartnerCards: 'import PartnerCards from "@/components/PartnerCards";',
  HubCards: 'import HubCards from "@/components/HubCards";',
  Swatches: 'import Swatches from "@/components/Swatches";',
  StatsDisclaimer: 'import StatsDisclaimer from "@/components/StatsDisclaimer";',
};

function emit(name, node, { stripDataView = true } = {}) {
  usedComponents.clear(); needsLink = false;
  const ctx = { root: node, disc: 0 };
  if (stripDataView) node.attrs = node.attrs.filter((a) => a.name !== "data-view");
  const jsx = conv(node, ctx, null);
  const imports = new Set();
  if (needsLink) imports.add('import Link from "next/link";');
  const siteImports = [];
  for (const c of usedComponents) {
    if (c.startsWith("@")) siteImports.push(c.slice(1));
    else imports.add(COMPONENT_IMPORTS[c]);
  }
  if (siteImports.length) imports.add(`import { ${siteImports.join(", ")} } from "@/lib/site";`);
  const src = `// Converted from the original prototype markup.\n${[...imports].join("\n")}\n\nexport default function ${name}() {\n  return (\n    ${jsx}\n  );\n}\n`;
  fs.writeFileSync(`${OUT}/${name}.tsx`, src);
}

const NAMES = { home: "HomeView", "find-a-surgeon": "FindASurgeonView", "for-patients": "ForPatientsView", referrals: "ReferralsView", "for-surgeons": "ForSurgeonsView", education: "EducationView", products: "ProductsView", lifestyle: "LifestyleView", resources: "ResourcesView", "article-sample": "ArticleSampleView", stats: "StatsView", "listing-policy": "ListingPolicyView", "editorial-policy": "EditorialPolicyView", privacy: "PrivacyView", contact: "ContactView", "sign-in": "SignInView", "build-notes": "BuildNotesView" };
for (const [v, name] of Object.entries(NAMES)) emit(name, views[v]);
emit("FooterView", footer, { stripDataView: false });
emit("ProtoBannerView", proto, { stripDataView: false });
emit("MobileCtaView", mcta, { stripDataView: false });

// Also extract the CSS and the SVG sprite
const css = html.match(/<style>([\s\S]*?)<\/style>/)[1];
fs.writeFileSync(`${OUT}/../../app/prototype.css`, css);
const sprite = html.match(/<svg width="0" height="0"[\s\S]*?<\/svg>/)[0];
fs.writeFileSync(`${OUT}/../sprite.html`, sprite);
console.log("ok", Object.keys(views).length, "views");
