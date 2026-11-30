// Generates the social share (Open Graph) card for The Sweetside Cafe & Creamery.
// Sister card to the Northside 10 card (same layout system, Sweetside's pastel brand).
// Renders to PNG at 2x with headless Chromium; shell step downscales to 1200x630.
//   node scripts/generate-og-sweetside.mjs
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

// The Sweetside logo lives as a base64 PNG embedded in the SVG; pull it out.
const svg = readFileSync(path.join(root, "public/sweetside-logo.svg"), "utf8");
const m = svg.match(/data:image\/png;base64,[^"']+/);
if (!m) throw new Error("Could not find embedded logo PNG in sweetside-logo.svg");
const logoDataUri = m[0];
const outPath = path.join(root, "public/images/og-sweetside@2x.png");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@600;700;800&display=swap" rel="stylesheet" />
<style>
  :root{
    --coral:#F2766F; --teal:#4FB8AD; --teal-deep:#2E7D74; --yellow:#F3D96B;
    --cream:#FFFCF7; --peach:#FDEDE2; --mint:#E9F6F2; --ink:#3C5B57;
  }
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{width:1200px;height:630px;overflow:hidden}
  .card{
    position:relative;width:1200px;height:630px;overflow:hidden;
    font-family:'Nunito',system-ui,sans-serif;
    background:linear-gradient(118deg,#FDF1E6 0%,var(--cream) 42%,var(--mint) 100%);
  }
  /* soft pastel glow behind the logo */
  .glow{
    position:absolute;width:700px;height:700px;right:-90px;top:50%;transform:translateY(-50%);
    border-radius:50%;
    background:radial-gradient(circle, rgba(79,184,173,.22) 0%, rgba(242,118,111,.10) 42%, rgba(79,184,173,0) 66%);
    z-index:1;
  }
  /* rounded sweet frame + coral corner dots */
  .frame{position:absolute;inset:26px;border:2px solid rgba(79,184,173,.38);border-radius:18px;z-index:4;pointer-events:none}
  .dot{position:absolute;width:13px;height:13px;border-radius:50%;background:var(--coral);z-index:5}
  .dot.tl{top:33px;left:33px} .dot.tr{top:33px;right:33px}
  .dot.bl{bottom:33px;left:33px} .dot.br{bottom:33px;right:33px}

  .content{position:absolute;inset:0;display:flex;align-items:center;z-index:3}
  .left{flex:1;padding:66px 0 66px 80px;max-width:660px}
  .kicker{display:flex;align-items:center;gap:12px;margin-bottom:24px}
  .kicker .pip{width:13px;height:13px;border-radius:50%;background:var(--coral);box-shadow:0 0 0 4px rgba(242,118,111,.18)}
  .kicker .txt{font-weight:800;font-size:16px;letter-spacing:2.6px;text-transform:uppercase;color:var(--teal-deep);white-space:nowrap}
  .headline{
    font-family:'Fredoka',sans-serif;font-weight:600;color:var(--teal-deep);
    font-size:72px;line-height:1.02;letter-spacing:-.5px;
  }
  .headline .coral{color:var(--coral)}
  .divider{width:92px;height:6px;background:var(--coral);border-radius:6px;margin:30px 0 26px}
  .subline{font-weight:700;font-size:22px;color:var(--ink);letter-spacing:.1px;white-space:nowrap}
  /* call-to-action pill */
  .cta{display:inline-flex;align-items:center;gap:11px;margin-top:28px;
    background:var(--coral);color:#FFF9F4;font-family:'Nunito',sans-serif;font-weight:800;
    font-size:17px;letter-spacing:1.2px;text-transform:uppercase;
    padding:15px 30px;border-radius:999px;box-shadow:0 12px 24px rgba(242,118,111,.40);}
  .cta .arw{font-size:18px;font-weight:800}

  .footer{position:absolute;left:80px;right:80px;bottom:50px;z-index:4;display:flex;align-items:center;justify-content:space-between}
  .footer .url{font-family:'Fredoka',sans-serif;font-weight:600;font-size:21px;letter-spacing:.4px;color:var(--coral)}
  .footer .addr{font-weight:800;font-size:14px;letter-spacing:2.4px;color:var(--teal-deep);text-transform:uppercase;opacity:.85}

  /* right: logo (multiply drops its white box) + sweet accents */
  .right{width:500px;height:100%;position:relative;display:flex;align-items:center;justify-content:center}
  .logo{width:474px;height:auto;object-fit:contain;mix-blend-mode:multiply;z-index:3}
  .sprinkle{position:absolute;border-radius:8px;z-index:2}
  .s1{width:40px;height:9px;background:var(--coral);top:116px;left:46px;transform:rotate(-28deg)}
  .s2{width:28px;height:9px;background:var(--teal);top:150px;left:20px;transform:rotate(18deg)}
  .s3{width:42px;height:9px;background:var(--yellow);bottom:120px;right:40px;transform:rotate(26deg)}
  .s4{width:26px;height:9px;background:var(--coral);bottom:158px;right:116px;transform:rotate(-12deg)}
  .s5{width:34px;height:9px;background:var(--teal);top:92px;right:84px;transform:rotate(38deg)}
  .d1{width:12px;height:12px;border-radius:50%;background:var(--yellow);top:150px;right:40px}
  .d2{width:11px;height:11px;border-radius:50%;background:var(--teal);bottom:116px;left:58px}
  .d3{width:10px;height:10px;border-radius:50%;background:var(--coral);top:210px;left:16px}
</style>
</head>
<body>
  <div class="card">
    <div class="glow"></div>
    <div class="content">
      <div class="left">
        <div class="kicker"><span class="pip"></span><span class="txt">Del Ray &middot; Alexandria, Virginia</span></div>
        <div class="headline">Fresh&nbsp;coffee.<br/>Cold&nbsp;scoops.<br/><span class="coral">Sweet moments.</span></div>
        <div class="divider"></div>
        <div class="subline">Espresso bar &middot; Handmade ice cream &middot; Pastries</div>
        <div class="cta">Visit Us <span class="arw">&rarr;</span></div>
      </div>
      <div class="right">
        <span class="sprinkle s1"></span>
        <span class="sprinkle s2"></span>
        <span class="sprinkle s3"></span>
        <span class="sprinkle s4"></span>
        <span class="sprinkle s5"></span>
        <span class="sprinkle d1"></span>
        <span class="sprinkle d2"></span>
        <span class="sprinkle d3"></span>
        <img class="logo" src="${logoDataUri}" alt="The Sweetside Cafe and Creamery" />
      </div>
    </div>
    <div class="footer">
      <span class="url">thesweetside.cafe</span>
      <span class="addr">Alexandria, VA</span>
    </div>
    <div class="frame"></div>
    <span class="dot tl"></span><span class="dot tr"></span>
    <span class="dot bl"></span><span class="dot br"></span>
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
