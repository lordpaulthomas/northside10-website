// Generates the social share (Open Graph) card for Northside 10.
// Also doubles as a portfolio "project cover" image.
// Renders brand-styled HTML to PNG with headless Chromium at 2x, then the
// shell step downscales to an exact 1200x630 for the OG tag.
//   node scripts/generate-og.mjs   ->  public/images/og-northside@2x.png (2400x1260)
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const b64 = (p) => `data:image/png;base64,${readFileSync(path.join(root, p)).toString("base64")}`;
// two logo styles: the crimson compass badge + the "Northside10" wordmark lockup
const compassUri = b64("public/images/northside-logo-red.png");
const wordmarkUri = b64("public/images/northside-logo.001.png");
const outPath = path.join(root, "public/images/og-northside@2x.png");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,600;0,6..96,700;0,6..96,800;1,6..96,500;1,6..96,600&family=Montserrat:wght@500;600;700;800&display=swap" rel="stylesheet" />
<style>
  :root{
    --crimson:#B22222; --crimson-deep:#7E1616; --charcoal:#0B0B0B;
    --ink:#2E2E2E; --white:#F9F9F9; --gold:#D4AF37;
  }
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{width:1200px;height:630px;overflow:hidden}
  .card{
    position:relative;width:1200px;height:630px;overflow:hidden;
    font-family:'Montserrat',system-ui,sans-serif;
    background:linear-gradient(135deg,#FFFFFF 0%,#FCFAF7 52%,#F3EFE8 100%);
  }
  /* two logo styles, used as faint overlapping watermarks */
  .wm{position:absolute;mix-blend-mode:multiply;z-index:1;pointer-events:none}
  .wm.wordmark{width:900px;left:50%;bottom:-250px;transform:translateX(-50%) rotate(-3deg);opacity:.05}
  .wm.stamp{width:150px;opacity:.05}
  .wm.s1{top:60px;left:150px;transform:rotate(-12deg)}
  .wm.s2{bottom:70px;left:60px;transform:rotate(8deg)}
  /* warm gold glow pooled behind the crisp compass */
  .glow{
    position:absolute;width:560px;height:560px;right:-20px;top:50%;
    transform:translateY(-50%);border-radius:50%;
    background:radial-gradient(circle, rgba(212,175,55,.26) 0%, rgba(178,34,34,.07) 44%, rgba(212,175,55,0) 66%);
    z-index:2;
  }
  /* subtle paper grain */
  .grain{position:absolute;inset:0;opacity:.035;mix-blend-mode:multiply;z-index:2;pointer-events:none}
  /* thin crimson hairline frame */
  .frame{position:absolute;inset:26px;border:1.5px solid rgba(178,34,34,.30);border-radius:5px;z-index:4;pointer-events:none}

  .content{position:absolute;inset:0;display:flex;align-items:center;z-index:3}
  .left{flex:1;padding:70px 0 70px 80px;max-width:740px}
  .kicker{display:flex;align-items:center;gap:13px;margin-bottom:26px}
  .kicker .pip{width:11px;height:11px;background:var(--gold);transform:rotate(45deg);box-shadow:0 0 0 3px rgba(212,175,55,.22)}
  .kicker .txt{font-weight:700;font-size:16px;letter-spacing:3.4px;text-transform:uppercase;color:var(--crimson);white-space:nowrap}
  .headline{
    font-family:'Bodoni Moda',serif;font-weight:800;color:var(--charcoal);
    font-size:82px;line-height:.98;letter-spacing:-.5px;
  }
  .headline .accent{color:var(--crimson);font-style:italic;font-weight:600}
  .subline{margin-top:40px;font-weight:600;font-size:22px;color:var(--ink);letter-spacing:.1px;white-space:nowrap}
  /* call-to-action pill */
  .cta{display:inline-flex;align-items:center;gap:11px;margin-top:30px;
    background:linear-gradient(180deg,#C62B2B,#B22222);color:#fff;
    font-weight:800;font-size:17px;letter-spacing:1.6px;text-transform:uppercase;
    padding:15px 30px;border-radius:999px;box-shadow:0 12px 26px rgba(178,34,34,.30);}
  .cta .arw{font-size:18px;font-weight:800}

  /* poster-style footer row */
  .footer{position:absolute;left:80px;right:80px;bottom:52px;z-index:4;display:flex;align-items:center;justify-content:space-between}
  .footer .url{font-weight:800;font-size:19px;letter-spacing:1.5px;color:var(--crimson);text-transform:lowercase}
  .footer .addr{font-weight:700;font-size:14px;letter-spacing:2.4px;color:rgba(46,46,46,.6);text-transform:uppercase}

  /* right: crisp crimson compass focal */
  .right{width:440px;height:100%;position:relative;display:flex;align-items:center;justify-content:center}
  .logo{width:342px;height:342px;object-fit:contain;filter:drop-shadow(0 16px 30px rgba(178,34,34,.22));z-index:3}
</style>
</head>
<body>
  <div class="card">
    <!-- faint watermark layer: both logo styles -->
    <img class="wm wordmark" src="${wordmarkUri}" alt="" />
    <img class="wm stamp s1" src="${compassUri}" alt="" />
    <img class="wm stamp s2" src="${compassUri}" alt="" />
    <div class="glow"></div>
    <svg class="grain" xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/></filter>
      <rect width="100%" height="100%" filter="url(#n)"/>
    </svg>

    <div class="content">
      <div class="left">
        <div class="kicker"><span class="pip"></span><span class="txt">Del Ray &middot; Alexandria, Virginia</span></div>
        <div class="headline">Good&nbsp;people.<br/>Cold&nbsp;drinks.<br/><span class="accent">Big moments.</span></div>
        <div class="subline">Southern comfort food &middot; Craft cocktails &middot; Weekend brunch</div>
        <div class="cta">Order Online <span class="arw">&rarr;</span></div>
      </div>
      <div class="right">
        <img class="logo" src="${compassUri}" alt="Northside 10" />
      </div>
    </div>

    <div class="footer">
      <span class="url">thenorthside10.com</span>
      <span class="addr">10 East Glebe Rd</span>
    </div>

    <div class="frame"></div>
  </div>
</body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
await page.setContent(html, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
await page.screenshot({ path: outPath, clip: { x: 0, y: 0, width: 1200, height: 630 } });
await browser.close();
console.log("Wrote", outPath);
