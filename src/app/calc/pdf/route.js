import { NextResponse } from "next/server";
import { renderToStaticMarkup } from "react-dom/server.browser";
import { calcSessionOk } from "../../../lib/calc-gate";
import ProposalSheet from "../ProposalSheet";
import { PRESETS } from "../presets";
import { PROPOSAL_CSS } from "../proposalCss";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Renders the commercial proposal to a real PDF file with headless Chromium
// (@sparticuz/chromium on Vercel, a local Chrome when CHROME_PATH is set).
export async function POST(request) {
  if (!(await calcSessionOk())) return new NextResponse("Unauthorized", { status: 401 });
  const { preset, project, roles, calc } = await request.json();
  const P = PRESETS.find((p) => p.id === preset);
  if (!P || !project || !calc) return new NextResponse("Bad request", { status: 400 });

  const base = process.env.PDF_ASSET_BASE || new URL(request.url).origin;
  const body = renderToStaticMarkup(<ProposalSheet P={P} project={project} calc={calc} roles={roles || []} base={base} />);
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Oswald:wght@300;400&display=block" rel="stylesheet">
<style>
  @page { size: A4; margin: 0; }
  html, body { margin: 0; padding: 0; background: #fff; }
  * { -webkit-print-color-adjust: exact; print-color-adjust: exact; box-sizing: border-box; }
  .calc-pdf { display: block; }
  ${PROPOSAL_CSS}
</style></head><body>${body}</body></html>`;

  let browser;
  try {
    const puppeteer = (await import("puppeteer-core")).default;
    let launch;
    if (process.env.CHROME_PATH) {
      launch = { executablePath: process.env.CHROME_PATH, args: ["--no-sandbox", "--disable-dev-shm-usage"], headless: true };
    } else {
      const chromium = (await import("@sparticuz/chromium")).default;
      launch = { executablePath: await chromium.executablePath(), args: chromium.args, headless: true };
    }
    browser = await puppeteer.launch(launch);
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0", timeout: 45000 });
    await page.evaluate(() => document.fonts && document.fonts.ready);
    const pdf = await page.pdf({ format: "A4", printBackground: true, preferCSSPageSize: true });
    const name = `Belenko-proposal-${String(project.name || P.label).replace(/[^\w\-]+/g, "-")}.pdf`;
    return new NextResponse(Buffer.from(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${name}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (e) {
    console.error("[calc/pdf]", e);
    return new NextResponse("PDF render failed: " + (e.message || e), { status: 500 });
  } finally {
    if (browser) await browser.close().catch(() => {});
  }
}
