// Styles of the commercial-proposal sheet. Used twice: injected into the /calc page
// for browser printing and into the standalone HTML that the PDF endpoint renders.
export const PROPOSAL_CSS = String.raw`
.pp, .pp :is(p, li, td, th, span, a, div, strong, h2, h3, small, b, ol, ul, footer, header) { font-family: 'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif; letter-spacing: 0; text-transform: none; }
.pp :is(h1, .pp-h1, .pp-stats strong) { font-family: 'Oswald', 'Inter', sans-serif; }
.pp { font-family: 'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 17.25pt; line-height: 25.5pt; color: #111; font-feature-settings: "kern", "liga", "onum" 0, "tnum"; hyphens: auto; -webkit-hyphens: auto; }
.pp-page { position: relative; width: 210mm; height: 297mm; padding: 26mm 24mm 36mm 20mm; box-sizing: border-box; page-break-after: always; break-after: page; overflow: hidden; background: #fff; }
.pp-page:last-child { page-break-after: auto; break-after: auto; }
.pp p { margin: 0; text-align: left; }
.pp p + p { text-indent: 1.5em; }
.pp-logo { display: block; height: 6.5mm; width: auto; }
.pp-logo.big { height: 11mm; }
.pp-logo.head { height: 5mm; }
.pp :is(.pp-caps, .pp-h2, .pp-run, .pp-head span, .pp-eyebrow, .pp-stats span, .pp-flow strong, .pp-contact-grid span, .pp-sub, .pp-note b) { font-family: 'Oswald', 'Inter', sans-serif; font-weight: 400; text-transform: uppercase; letter-spacing: .14em; font-size: 11pt; }
.pp .pp-h1 { font-weight: 400; font-size: 32pt; line-height: 37pt; letter-spacing: .02em; text-transform: uppercase; margin: 0 0 13mm; }
.pp-cont { font-family: 'Oswald', 'Inter', sans-serif; text-transform: uppercase; letter-spacing: .06em; font-size: 14pt; color: #555; margin: 0 0 12mm; }
.pp-h1.num { font-size: 32pt; }
.pp-h1 + p, .pp-h1 + .pp-lead { margin-top: 0; }
.pp .pp-h2 { color: #333; margin: 16mm 0 6mm; }
.pp-lead { font-size: 16pt; line-height: 24pt; margin: 0 0 8mm !important; max-width: 100%; }
.pp-page > p, .pp-letter, .pp-list { max-width: 100%; }
.pp-small, .pp-muted { font-size: 14.25pt; line-height: 20.25pt; color: #555; }
.pp-gantt { display: block; width: 100%; height: auto; margin: 7mm 0 0; }
.pp-gantt + .pp-note { margin-top: 3mm !important; }
.pp-note { font-size: 12.5pt; line-height: 17.5pt; color: #444; margin-top: 7mm !important; max-width: 100%; text-indent: 0 !important; }
.pp-note b { color: #111; margin-right: .3em; }
.pp-head { display: flex; justify-content: space-between; align-items: center; color: #555; padding-bottom: 3mm; margin-bottom: 16mm; border-bottom: .25pt solid #111; }
.pp-foot { position: absolute; left: 20mm; right: 24mm; bottom: 16mm; display: flex; justify-content: space-between; font-size: 11pt; color: #555; }
.pp-folio { color: #111; font-variant-numeric: lining-nums; }
.pp-cover { color: #fff; background: #111; padding: 20mm 24mm; }
.pp-cover-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: .5; }
.pp-cover > .pp-cover-top { position: absolute; top: 20mm; left: 24mm; }
.pp-cover-top div:last-child { font-size: 15pt; opacity: .85; margin-top: 3mm; letter-spacing: .04em; }
.pp-cover > .pp-cover-mid { position: absolute; left: 24mm; right: 24mm; top: 38.2%; }
.pp-eyebrow { opacity: .85; margin-bottom: 7mm; }
.pp .pp-cover h1 { font-weight: 400; font-size: 60pt; line-height: 66pt; margin: 0; max-width: 155mm; letter-spacing: .02em; text-transform: uppercase; }
.pp-cover > .pp-cover-bottom { position: absolute; left: 24mm; right: 24mm; bottom: 20mm; font-size: 18pt; line-height: 25.5pt; }
.pp-cover-area { font-size: 21pt; margin: 3mm 0 9mm; }
.pp-cover-row { display: flex; justify-content: space-between; font-size: 15pt; opacity: .9; }
.pp-toc { list-style: none; padding: 0; margin: 0 0 0 auto; width: 86mm; }
.pp-toc li { display: flex; justify-content: space-between; padding: 2.2mm 0; font-size: 17.25pt; }
.pp-toc li span:last-child { color: #555; }
.pp-half-img { position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: 34%; object-fit: cover; }
.pp-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 7mm 10mm; margin: 10mm 0 0; max-width: 100%; }
.pp-stats strong { display: block; font-weight: 400; font-size: 30pt; line-height: 1; margin-bottom: 3.5mm; }
.pp-stats span { font-size: 15pt; color: #555; }
.pp-flow { list-style: none; padding: 0; margin: 0; max-width: 100%; }
.pp-flow li { display: grid; grid-template-columns: 38mm 1fr; gap: 0 6mm; padding: 3.2mm 0; border-top: .25pt solid #bbb; }
.pp-flow li:first-child { border-top: 0; }
.pp-flow strong { padding-top: 1mm; }
.pp-flow span { color: #333; }
.pp-letter { font-size: 18pt; line-height: 27.75pt; padding-top: 22mm; }
.pp-letter p { margin: 0; }
.pp-letter p + p { text-indent: 0; margin-top: 5.5mm; }
.pp-scope { columns: 1; }
.pp-scope-block { break-inside: avoid; margin-bottom: 7mm; }
.pp-scope h3 { font-size: 17.25pt; font-weight: 600; margin: 0 0 3.5mm; }
.pp-scope ul { margin: 0; padding: 0; list-style: none; font-size: 13pt; line-height: 18pt; color: #222; }
.pp-scope li, .pp-list li { padding-left: 4mm; text-indent: -4mm; }
.pp-scope li::before, .pp-list li::before { content: "–"; display: inline-block; width: 4mm; text-indent: 0; }
.pp-intro { margin-bottom: 4mm !important; }
.pp-two { display: grid; grid-template-columns: 1fr; gap: 8mm 0; align-items: start; }
.pp-two .pp-table { font-size: 14pt; }
.pp-two .pp-table td { padding: 1.6mm 0; }
.pp-two .pp-table .pp-num { width: 16mm; }
.pp-two .pp-table .pp-unit { width: 34mm; padding-left: 3mm; }
.pp-two .pp-table .pp-num { width: 14mm; }
.pp-two .pp-table .pp-unit { width: 22mm; white-space: nowrap; }
.pp-list { list-style: none; padding: 0; margin: 6mm 0 10mm; }
.pp-list li { margin-bottom: 1.2mm; }
.pp-sub { border-bottom: .25pt solid #111; padding-bottom: 2.5mm; margin: 9mm 0 5mm; color: #111; }
.pp-table { width: 100%; border-collapse: collapse; font-size: 17.25pt; }
.pp-table td { padding: 2.4mm 0; border-bottom: .25pt solid #ccc; vertical-align: top; }
.pp-table td + td { padding-left: 3mm; }
.pp-table .pp-idx { width: 14mm; color: #555; }
.pp-table .pp-num { text-align: right; white-space: nowrap; width: 30mm; font-variant-numeric: tabular-nums lining-nums; }
.pp-table .pp-unit { width: 40mm; color: #555; font-size: 13pt; }
.pp-table .pp-total td { border-top: .6pt solid #111; border-bottom: 0; padding-top: 2.5mm; }
.pp-contact-grid { display: grid; grid-template-columns: 1fr; justify-items: start; gap: 9mm; font-size: 13pt; line-height: 19pt; margin-top: 4mm; }
.pp-contact-grid span { display: block; color: #555; margin-bottom: 3mm; }
.pp-contact-grid b { display: block; font-weight: 400; }
.pp-contact-logo { position: absolute; left: 20mm; bottom: 36mm; }
.pp-list { font-size: 12.5pt; line-height: 17pt; }
.pp-list li { padding: .6mm 0; }
.pp-intro { margin-bottom: 4mm; }
.pp-list + .pp-scope-p { font-size: 12.5pt; line-height: 17pt; margin-top: 3mm; }
.pp-profile .pp-lead { font-size: 15pt; line-height: 22pt; margin-bottom: 5mm !important; }
.pp-profile > p { font-size: 15pt; line-height: 22pt; }
.pp-profile .pp-stats { margin-top: 8mm; gap: 6mm 10mm; }
.pp-profile .pp-stats strong { font-size: 28pt; margin-bottom: 2.5mm; }
.pp-profile .pp-h2 { margin: 7mm 0 2mm; }
.pp-scope-block { margin-bottom: 8mm; }
.pp-scope h3 { font-size: 14pt; margin: 0 0 2.5mm; }
.pp-scope ul.pp-numbered li, .pp-scope ul.pp-dash li { padding-left: 13mm; text-indent: -13mm; }
.pp-scope ul.pp-numbered li::before { content: none; }
.pp-scope ul.pp-dash li::before { content: "–"; display: inline-block; width: 13mm; text-indent: 0; }
.pp-li-n { display: inline-block; width: 13mm; text-indent: 0; color: #555; font-variant-numeric: tabular-nums; }
.pp-result { font-size: 12.5pt; line-height: 17pt; margin: 2.5mm 0 0; color: #222; }
.pp-result b { font-weight: 600; color: #111; }
.pp-scope-p { font-size: 13pt; line-height: 18pt; margin: 0 0 2.5mm; }
.pp-scope-h4 { font-family: 'Oswald', 'Inter', sans-serif; font-weight: 400; text-transform: uppercase; letter-spacing: .14em; font-size: 10.5pt; margin: 5mm 0 2.5mm; }
.pp-table tr.pp-key td { font-weight: 600; font-size: 16pt; padding-top: 3.5mm; padding-bottom: 3.5mm; }
.pp-table tr.pp-key td.pp-num { font-size: 21pt; line-height: 1; }
.pp-table tr.pp-key-big td { font-size: 17pt; }
.pp-table tr.pp-key-big td.pp-num { font-size: 24pt; line-height: 1; font-weight: 600; }
.pp-pay th { text-align: left; font-family: 'Oswald', 'Inter', sans-serif; font-weight: 400; text-transform: uppercase; letter-spacing: .14em; font-size: 9.5pt; color: #555; padding: 0 0 2mm; border-bottom: .25pt solid #111; }
.pp-pay th.pp-pct, .pp-pay td.pp-pct { text-align: right; width: 18mm; white-space: nowrap; font-variant-numeric: tabular-nums; }
.pp-pay th + th { padding-left: 3mm; }
.pp-list-sm { font-size: 12pt; line-height: 16.5pt; margin: 0; }
.pp-list-sm li { padding: .4mm 0; }
.pp-fees .pp-sub { margin: 6mm 0 3mm; padding-bottom: 2mm; }
.pp-fees .pp-table td { padding: 1.6mm 0; }
.pp-fees .pp-table tr.pp-key td { padding-top: 2.5mm; padding-bottom: 2.5mm; }
.pp-fees .pp-table tr.pp-key-big td.pp-num { font-size: 20pt; }
.pp-fees .pp-note { font-size: 11pt; line-height: 15pt; margin-top: 3mm !important; }
.pp-fees .pp-list-sm { font-size: 11.5pt; line-height: 15.5pt; }
.pp-fees .pp-h1 { margin-bottom: 9mm; }
.pp-awards { display: flex; align-items: center; gap: 12mm; margin-top: 4mm; }
.pp-award { height: 14mm; width: auto; object-fit: contain; }
.pp-award-rbda { height: 9mm; }
.pp-fees { padding-top: 18mm; }
.pp-fees .pp-h1 { font-size: 23pt; line-height: 27pt; margin-bottom: 5mm; }
.pp-fees .pp-head { margin-bottom: 10mm; }
.pp-fees .pp-sub { margin: 4mm 0 2mm; }
.pp-fees .pp-note { font-size: 9.5pt; line-height: 12.5pt; margin-top: 3mm !important; }
.pp-fees .pp-list-sm { font-size: 11pt; line-height: 14.5pt; }
.pp-fees .pp-table { font-size: 14pt; }
.pp-sched td { padding: 1.5mm 0; }
.pp-sched + .pp-foot { }
.pp-page:has(.pp-sched) .pp-h1 { margin-bottom: 9mm; }
.pp-page:has(.pp-sched) .pp-sub { margin-top: 0; }
.pp-sched .pp-unit { width: 34mm; }
.pp-fees .pp-table td { padding: 1.3mm 0; }
.pp-fees .pp-head { margin-bottom: 7mm; }
.pp-fees .pp-list-sm li { padding: .2mm 0; }
`
