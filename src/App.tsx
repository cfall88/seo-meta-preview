import { useMemo, useState } from "react";
import {
  generateMetaTags,
  hostname,
  lengthState,
  RECOMMENDED,
  type SeoInput,
  type TwitterCard,
} from "./lib";

const INITIAL: SeoInput = {
  title: "Carl Fallrep, Senior Sales & Digital Marketing Consultant",
  description:
    "I help companies grow with time- and cost-effective digital marketing: SEO, paid search, CRM and content.",
  url: "https://fallrep.com",
  image: "",
  siteName: "fallrep.com",
  twitterHandle: "",
  twitterCard: "summary_large_image",
};

function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard unavailable */
    }
  }
  return (
    <button className="btn sm" type="button" onClick={copy} disabled={!text}>
      {copied ? "Copied ✓" : label}
    </button>
  );
}

function CharCount({ value, range }: { value: string; range: { min: number; max: number } }) {
  const state = lengthState(value, range);
  const cls = state === "ok" ? "count ok" : state === "long" ? "count warn" : "count";
  const note =
    state === "long" ? " (a bit long)" : state === "short" ? ` (aim for ${range.min}+)` : "";
  return (
    <span className={cls}>
      {value.trim().length} / {range.max}
      {note}
    </span>
  );
}

export default function App() {
  const [seo, setSeo] = useState<SeoInput>(INITIAL);
  const set = <K extends keyof SeoInput>(key: K, value: SeoInput[K]) =>
    setSeo((prev) => ({ ...prev, [key]: value }));

  const tags = useMemo(() => generateMetaTags(seo), [seo]);
  const host = hostname(seo.url);

  return (
    <div className="app">
      <div className="masthead">
        <span className="logo" aria-hidden="true">S</span>
        <h1>SEO Meta &amp; Social Preview</h1>
      </div>
      <p className="sub">
        Edit the fields and watch the Google result, social cards, and ready-to-paste
        meta tags update live. Everything runs in your browser.
      </p>

      <div className="grid two">
        {/* ---------------- Editor ---------------- */}
        <section className="card" aria-label="Page details">
          <h2>Page details</h2>

          <div className="field">
            <div className="row-between">
              <label htmlFor="title">Title</label>
              <CharCount value={seo.title} range={RECOMMENDED.title} />
            </div>
            <input
              id="title"
              value={seo.title}
              onChange={(e) => set("title", e.target.value)}
              placeholder="Page title"
            />
          </div>

          <div className="field">
            <div className="row-between">
              <label htmlFor="desc">Meta description</label>
              <CharCount value={seo.description} range={RECOMMENDED.description} />
            </div>
            <textarea
              id="desc"
              value={seo.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="A concise, compelling summary of the page."
            />
          </div>

          <div className="field">
            <label htmlFor="url">Canonical URL</label>
            <input
              id="url"
              value={seo.url}
              onChange={(e) => set("url", e.target.value)}
              placeholder="https://example.com/page"
            />
          </div>

          <div className="field">
            <label htmlFor="image">Social image URL</label>
            <input
              id="image"
              value={seo.image}
              onChange={(e) => set("image", e.target.value)}
              placeholder="https://example.com/og-image.jpg  (1200×630)"
            />
            <span className="hint">Recommended 1200×630 for the large card.</span>
          </div>

          <div className="field">
            <label htmlFor="site">Site name</label>
            <input
              id="site"
              value={seo.siteName}
              onChange={(e) => set("siteName", e.target.value)}
              placeholder="example.com"
            />
          </div>

          <div className="grid two" style={{ gap: 14 }}>
            <div className="field" style={{ margin: 0 }}>
              <label htmlFor="handle">Twitter / X handle</label>
              <input
                id="handle"
                value={seo.twitterHandle}
                onChange={(e) => set("twitterHandle", e.target.value)}
                placeholder="@yourhandle"
              />
            </div>
            <div className="field" style={{ margin: 0 }}>
              <label htmlFor="card">Card type</label>
              <select
                id="card"
                value={seo.twitterCard}
                onChange={(e) => set("twitterCard", e.target.value as TwitterCard)}
              >
                <option value="summary_large_image">Large image</option>
                <option value="summary">Summary</option>
              </select>
            </div>
          </div>
        </section>

        {/* ---------------- Previews ---------------- */}
        <div className="grid">
          <section className="card" aria-label="Google preview">
            <h2>Google result</h2>
            <div className="serp">
              <div className="u">{host} › {seo.url ? "…" : "page"}</div>
              <div className="t">{seo.title || "Your page title appears here"}</div>
              <div className="d">
                {seo.description || "Your meta description shows up here, giving searchers a preview of the page."}
              </div>
            </div>
          </section>

          <section className="card" aria-label="Social card preview">
            <h2>Social card</h2>
            <div className="social">
              <div
                className="img"
                style={seo.image ? { backgroundImage: `url("${seo.image}")` } : undefined}
              >
                {seo.image ? "" : "1200 × 630 image"}
              </div>
              <div className="b">
                <div className="h">{host}</div>
                <div className="st">{seo.title || "Your page title"}</div>
                <div className="sd">{seo.description || "Your description"}</div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* ---------------- Output ---------------- */}
      <section className="card" style={{ marginTop: 20 }} aria-label="Generated meta tags">
        <div className="row-between" style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
          <h2 style={{ margin: 0 }}>Meta tags for your &lt;head&gt;</h2>
          <CopyButton text={tags} label="Copy tags" />
        </div>
        <pre className="output">{tags}</pre>
      </section>

      <footer className="footer">
        Built with React, TypeScript &amp; Vite ·{" "}
        <a href="https://fallrep.com">fallrep.com</a>
      </footer>
    </div>
  );
}
