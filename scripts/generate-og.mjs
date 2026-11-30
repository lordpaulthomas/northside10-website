// Generates the social share (Open Graph) card for Northside 10.
// Renders brand-styled HTML to an exact 1200x630 PNG using headless Chromium.
// Re-run after tweaking the design:  node scripts/generate-og.mjs
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const logoPath = path.join(root, "public/images/northside-logo-red.png");
const logoDataUri = `data:image/png;base64,${readFileSync(logoPath).toString("base64")}`;
const outPath = path.join(root, "public/images/og-northside.png");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,600;0,6..96,700;0,6..96,800;1,6..96,500&family=Montserrat:wght@500;600;700;800&display=swap" rel="stylesheet" />
<style>
  :root{
    --crimson:#B22222;
    --crimson-deep:#7E1616;
    --charcoal:#0B0B0B;
    --white:#F9F9F9;
    --gold:#D4AF37;
  }
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{width:1200px;height:630px;overflow:hidden}
  .card{
    position:relative;width:1200px;height:630px;
    background:
      radial-gradient(130% 120% at 22% 30%, #C62B2B 0%, var(--crimson) 42%, var(--crimson-deep) 100%);
    font-family:'Montserrat',system-ui,sans-serif;
    overflow:hidden;
  }
  /* soft vignette for depth */
  .card::after{
    content:"";position:absolute;inset:0;
    background:radial-gradient(120% 90% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,.28) 100%);
    pointer-events:none;
  }
  /* giant faint compass watermark */
  .watermark{
    position:absolute;right:-150px;top:50%;transform:translateY(-50%);
    width:720px;height:720px;
    background:var(--mark);background-size:contain;background-repeat:no-repeat;
    filter:brightness(0) invert(1);
    opacity:.07;
  }
  .content{position:absolute;inset:0;display:flex;align-items:center;z-index:2}
  .left{flex:1;padding:62px 0 62px 76px;max-width:730px}
  .eyebrow{
    font-weight:700;font-size:19px;letter-spacing:2.6px;text-transform:uppercase;
    color:var(--gold);margin-bottom:26px;white-space:nowrap;
  }
  .headline{
    font-family:'Bodoni Moda',serif;font-weight:800;color:var(--white);
    font-size:86px;line-height:.98;letter-spacing:-.5px;
    text-shadow:0 3px 14px rgba(0,0,0,.28);
  }
  .headline .gold{color:var(--gold);font-style:italic;font-weight:500}
  .divider{width:92px;height:5px;background:var(--gold);border-radius:4px;margin:34px 0 28px}
  .subline{
    font-weight:600;font-size:23px;color:rgba(249,249,249,.94);letter-spacing:.1px;white-space:nowrap;
  }
  .foot{
    position:absolute;left:76px;bottom:46px;z-index:3;
    font-weight:800;font-size:21px;letter-spacing:2px;color:var(--white);
    text-transform:lowercase;
  }
  .foot .dot{color:var(--gold);margin:0 10px}
  /* right side: logo + playful bursts */
  .right{
    width:430px;height:100%;position:relative;display:flex;align-items:center;justify-content:center;
  }
  .logo{
    width:338px;height:338px;object-fit:contain;
    filter:brightness(0) invert(1) drop-shadow(0 10px 22px rgba(0,0,0,.35));
    z-index:2;
  }
  .burst{position:absolute;background:var(--gold);border-radius:6px;z-index:1;opacity:.95}
  .burst.w{background:var(--white)}
  .b1{width:58px;height:9px;top:120px;left:40px;transform:rotate(-30deg)}
  .b2{width:40px;height:9px;top:92px;left:120px;transform:rotate(14deg)}
  .b3{width:66px;height:9px;bottom:130px;right:34px;transform:rotate(26deg)}
  .b4{width:38px;height:9px;bottom:168px;right:120px;transform:rotate(-12deg)}
  .b5{width:46px;height:9px;top:60px;right:70px;transform:rotate(40deg)}
  .b6{width:52px;height:9px;bottom:84px;left:70px;transform:rotate(-20deg)}
</style>
</head>
<body>
  <div class="card">
    <div class="watermark" style="--mark:url('${logoDataUri}')"></div>
    <div class="content">
      <div class="left">
        <div class="eyebrow">Southern Comfort Food &nbsp;&middot;&nbsp; Craft Cocktails</div>
        <div class="headline">Good&nbsp;people.<br/>Cold&nbsp;drinks.<br/><span class="gold">Big moments.</span></div>
        <div class="divider"></div>
        <div class="subline">Daily specials &middot; Weekend brunch &middot; Alexandria, VA</div>
      </div>
      <div class="right">
        <span class="burst w b1"></span>
        <span class="burst b2"></span>
        <span class="burst b3"></span>
        <span class="burst w b4"></span>
        <span class="burst b5"></span>
        <span class="burst w b6"></span>
        <img class="logo" src="${logoDataUri}" alt="Northside 10" />
      </div>
    </div>
    <div class="foot">thenorthside10.com<span class="dot">&middot;</span>10 east glebe rd</div>
  </div>
</body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
await page.screenshot({ path: outPath, clip: { x: 0, y: 0, width: 1200, height: 630 } });
await browser.close();
console.log("Wrote", outPath);
