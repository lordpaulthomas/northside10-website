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

const logoPath = path.join(root, "public/images/northside-logo-red.png");
const logoDataUri = `data:image/png;base64,${readFileSync(logoPath).toString("base64")}`;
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
    --crimson:#B22222; --crimson-deep:#5E1010; --charcoal:#0B0B0B;
    --white:#F9F9F9; --gold:#D4AF37;
  }
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{width:1200px;height:630px;overflow:hidden}
  .card{
    position:relative;width:1200px;height:630px;overflow:hidden;
    font-family:'Montserrat',system-ui,sans-serif;
    background:linear-gradient(118deg,#C62B2B 0%,var(--crimson) 34%,#7E1616 72%,var(--crimson-deep) 100%);
  }
  /* warm gold glow pooled behind the compass */
  .glow{
    position:absolute;width:760px;height:760px;right:-120px;top:50%;
    transform:translateY(-50%);border-radius:50%;
    background:radial-gradient(circle, rgba(212,175,55,.34) 0%, rgba(212,175,55,.10) 36%, rgba(212,175,55,0) 62%);
    z-index:1;
  }
  /* film grain */
  .grain{position:absolute;inset:0;opacity:.07;mix-blend-mode:overlay;z-index:2;pointer-events:none}
  /* corner vignette for depth */
  .card::after{
    content:"";position:absolute;inset:0;z-index:2;pointer-events:none;
    background:radial-gradient(125% 95% at 50% 42%, rgba(0,0,0,0) 54%, rgba(0,0,0,.34) 100%);
  }
  /* thin gold hairline frame + corner ticks */
  .frame{position:absolute;inset:26px;border:1.5px solid rgba(212,175,55,.42);border-radius:5px;z-index:4;pointer-events:none}
  .tick{position:absolute;width:20px;height:20px;border-color:var(--gold);z-index:5}
  .tick.tl{top:20px;left:20px;border-top:2px solid;border-left:2px solid}
  .tick.tr{top:20px;right:20px;border-top:2px solid;border-right:2px solid}
  .tick.bl{bottom:20px;left:20px;border-bottom:2px solid;border-left:2px solid}
  .tick.br{bottom:20px;right:20px;border-bottom:2px solid;border-right:2px solid}

  .content{position:absolute;inset:0;display:flex;align-items:center;z-index:3}
  .left{flex:1;padding:70px 0 70px 80px;max-width:740px}
  .kicker{display:flex;align-items:center;gap:13px;margin-bottom:26px}
  .kicker .pip{width:11px;height:11px;background:var(--gold);transform:rotate(45deg);box-shadow:0 0 0 3px rgba(212,175,55,.22)}
  .kicker .txt{font-weight:700;font-size:16px;letter-spacing:3.4px;text-transform:uppercase;color:var(--gold);white-space:nowrap}
  .headline{
    font-family:'Bodoni Moda',serif;font-weight:800;color:var(--white);
    font-size:82px;line-height:.98;letter-spacing:-.5px;text-shadow:0 4px 18px rgba(0,0,0,.30);
  }
  .headline .gold{color:var(--gold);font-style:italic;font-weight:500}
  .divider{width:92px;height:5px;background:var(--gold);border-radius:4px;margin:32px 0 26px}
  .subline{font-weight:600;font-size:22px;color:rgba(249,249,249,.93);letter-spacing:.1px;white-space:nowrap}
  /* call-to-action pill */
  .cta{display:inline-flex;align-items:center;gap:11px;margin-top:30px;
    background:linear-gradient(180deg,#E2C250,#D4AF37);color:var(--charcoal);
    font-weight:800;font-size:17px;letter-spacing:1.6px;text-transform:uppercase;
    padding:15px 30px;border-radius:999px;box-shadow:0 12px 26px rgba(0,0,0,.32);}
  .cta .arw{font-size:18px;font-weight:800}

  /* poster-style footer row */
  .footer{position:absolute;left:80px;right:80px;bottom:52px;z-index:4;display:flex;align-items:center;justify-content:space-between}
  .footer .url{font-weight:800;font-size:19px;letter-spacing:1.5px;color:var(--white);text-transform:lowercase}
  .footer .addr{font-weight:600;font-size:14px;letter-spacing:2.4px;color:rgba(249,249,249,.72);text-transform:uppercase}

  /* right: compass focal + restrained bursts */
  .right{width:440px;height:100%;position:relative;display:flex;align-items:center;justify-content:center}
  /* concentric compass-bezel rings for a designed, nautical halo */
  .ring{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);border-radius:50%;z-index:1}
  .ring.r1{width:404px;height:404px;border:1.5px solid rgba(212,175,55,.26)}
  .ring.r2{width:470px;height:470px;border:1.5px solid rgba(249,249,249,.14)}
  .logo{width:330px;height:330px;object-fit:contain;filter:brightness(0) invert(1) drop-shadow(0 14px 30px rgba(0,0,0,.40));z-index:3}
  .burst{position:absolute;background:var(--gold);border-radius:6px;z-index:2;opacity:.9}
  .burst.w{background:var(--white);opacity:.85}
  .b1{width:46px;height:8px;top:112px;left:52px;transform:rotate(-30deg)}
  .b2{width:30px;height:8px;top:150px;left:30px;transform:rotate(16deg)}
  .b3{width:52px;height:8px;bottom:122px;right:44px;transform:rotate(26deg)}
  .b4{width:30px;height:8px;bottom:160px;right:118px;transform:rotate(-12deg)}
</style>
</head>
<body>
  <div class="card">
    <div class="glow"></div>
    <svg class="grain" xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/></filter>
      <rect width="100%" height="100%" filter="url(#n)"/>
    </svg>

    <div class="content">
      <div class="left">
        <div class="kicker"><span class="pip"></span><span class="txt">Del Ray &middot; Alexandria, Virginia</span></div>
        <div class="headline">Good&nbsp;people.<br/>Cold&nbsp;drinks.<br/><span class="gold">Big moments.</span></div>
        <div class="divider"></div>
        <div class="subline">Southern comfort food &middot; Craft cocktails &middot; Weekend brunch</div>
        <div class="cta">Order Online <span class="arw">&rarr;</span></div>
      </div>
      <div class="right">
        <span class="ring r1"></span>
        <span class="ring r2"></span>
        <span class="burst w b1"></span>
        <span class="burst b2"></span>
        <span class="burst b3"></span>
        <span class="burst w b4"></span>
        <img class="logo" src="${logoDataUri}" alt="Northside 10" />
      </div>
    </div>

    <div class="footer">
      <span class="url">thenorthside10.com</span>
      <span class="addr">10 East Glebe Rd</span>
    </div>

    <div class="frame"></div>
    <span class="tick tl"></span><span class="tick tr"></span>
    <span class="tick bl"></span><span class="tick br"></span>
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
