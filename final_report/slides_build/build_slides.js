// CSE 5999 Final Presentation -- Brian Zhou
// Built with pptxgenjs by Claude (Anthropic), 6 Dec 2026, from the final report
// (../Zhou_Final_Report.tex) and the v1.1 results. Cut on 8 Dec 2026 to an
// ~8-minute, high-level talk (course guidance on Slack): 10 main slides plus
// 3 backup slides (11 Dec: architecture flowchart added as slide 4, per Danni); the 19-slide version is in git history (b8bcca0). Run: node build_slides.js
// Writes ../Zhou_Final_Presentation.pptx. Speaker notes on every slide.
const path = require("path");
const pptxgen = require("pptxgenjs");
const { applyTheme } = require(process.env.PPTX_SKILL + "/scripts/apply_theme.js");

const FIG = (f) => path.join(__dirname, "..", "figures", f);
const OUT = path.join(__dirname, "..", "Zhou_Final_Presentation.pptx");

const THEME = {
  name: "Trail",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "1C2B22", lt1: "FFFFFF", dk2: "1F3B2D", lt2: "EDF2EA",
    accent1: "2F6B47", accent2: "C8622E", accent3: "7FA65A",
    accent4: "5B7A8C", accent5: "A7B7A0", accent6: "A23B3B",
    hlink: "2F6B47", folHlink: "5B7A8C",
  },
};
const HEX = THEME.colors;

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9"; // 10 x 5.625 in
pres.author = "Brian Zhou";
pres.title = "Does Remote Sensing Beat the Trail Map?";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;

// ---------------------------------------------------------------- layouts
const footer = [
  { text: { text: "Brian Zhou  ·  CSE 5999 Final Presentation  ·  Fall 2026",
            options: { x: 0.5, y: 5.2, w: 6, h: 0.3, fontSize: 10, color: C.accent4, margin: 0 } } },
];
pres.defineSlideMaster({
  title: "TITLE_DARK",
  background: { color: C.text2 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.25, w: 8.8, h: 1.6,
      fontSize: 38, bold: true, color: C.background1, valign: "bottom", fontFace: THEME.headFontFace },
      text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 3.0, w: 8.8, h: 1.9,
      fontSize: 16, color: C.background2, valign: "top" }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "SECTION",
  background: { color: C.text2 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 2.0, w: 8.8, h: 1.0,
      fontSize: 40, bold: true, color: C.background1, valign: "middle" }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 3.0, w: 8.8, h: 0.8,
      fontSize: 18, color: C.accent3, valign: "top" }, text: "" } },
  ],
  slideNumber: { x: 9.0, y: 5.2, w: 0.5, h: 0.3, fontSize: 10, color: C.accent5, align: "right" },
});
pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: C.background1 },
  objects: [
    ...footer,
    { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.25, w: 9.0, h: 0.75,
      fontSize: 28, bold: true, color: C.text2, valign: "middle" }, text: "" } },
  ],
  slideNumber: { x: 9.0, y: 5.2, w: 0.5, h: 0.3, fontSize: 10, color: C.accent4, align: "right" },
});

// ---------------------------------------------------------------- helpers
let n = 0;
function content(title, section) {
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section });
  s.addText(title, { placeholder: "title" });
  return s;
}
function text(s, t, o) { s.addText(t, Object.assign({ isTextBox: true, margin: 0, color: C.text1, fontSize: 14, valign: "top" }, o)); }
function card(s, x, y, w, h, fill) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08,
    fill: { color: fill || C.background2 }, line: { color: fill || C.background2 }, objectName: "card" + (n++) });
}
function badge(s, x, y, label, fill) {
  s.addShape(pres.shapes.OVAL, { x, y, w: 0.42, h: 0.42, fill: { color: fill || C.accent2 },
    line: { color: fill || C.accent2 }, objectName: "badge" + (n++) });
  s.addText(String(label), { isTextBox: true, x, y, w: 0.42, h: 0.42, margin: 0, align: "center",
    valign: "middle", fontSize: 14, bold: true, color: C.background1 });
}
function stat(s, x, y, w, big, small, color) {
  text(s, big, { x, y, w, h: 0.62, fontSize: 32, bold: true, color: color || C.accent2, fontFace: THEME.headFontFace, valign: "bottom" });
  text(s, small, { x, y: y + 0.66, w, h: 0.5, fontSize: 12, color: C.text1 });
}
function img(s, file, x, y, w, h, alt) { s.addImage({ path: FIG(file), x, y, w, h, altText: alt }); }
function arrow(s, x, y, w) {
  s.addShape(pres.shapes.LINE, { x, y, w, h: 0, line: { color: HEX.accent4, width: 1.5, endArrowType: "triangle" }, objectName: "arrow" + (n++) });
}

// ================================================================ slides
// 1 Title
pres.addSection({ title: "Introduction" });
let s = pres.addSlide({ masterName: "TITLE_DARK", sectionTitle: "Introduction" });
s.addText("Does Remote Sensing Beat the Trail Map?", { placeholder: "title" });
s.addText([
  { text: "Predicting hiking speed in regions a model has never seen", options: { fontSize: 20, color: C.accent3, breakLine: true } },
  { text: " ", options: { fontSize: 10, breakLine: true } },
  { text: "Brian Zhou  ·  CSE 5999 Independent Study  ·  Fall 2026", options: { breakLine: true } },
  { text: "Mentors: Danni Beaulieu, Tianyi Gao  ·  Advisor: Prof. Nathan Jacobs" },
], { placeholder: "body" });
s.addNotes("Hi, I'm Brian. My project asks one question: for a trail nobody has recorded, what predicts how fast people hike it better, the tags on the trail map or terrain measured from elevation data? I worked with Danni Beaulieu and Tianyi Gao, and Prof. Jacobs is my advisor. (About 20 seconds.)");

// 2 Problem + question
s = content("How long will this hike take?", "Introduction");
card(s, 0.5, 1.2, 4.3, 3.3, C.text2);
text(s, "Today: Tobler's formula (1993)", { x: 0.75, y: 1.38, w: 3.9, h: 0.38, fontSize: 16, bold: true, color: C.accent3 });
text(s, [
  { text: "Speed from slope only", options: { bullet: true, breakLine: true } },
  { text: "Built from a few published numbers, not real hikes", options: { bullet: true, breakLine: true } },
  { text: "Still the default for search and rescue, fire crews and trail apps", options: { bullet: true } },
], { x: 0.75, y: 1.9, w: 3.9, h: 2.5, fontSize: 15, color: C.background1, paraSpaceAfter: 8 });
card(s, 5.2, 1.2, 4.3, 1.55);
text(s, "The trail map", { x: 5.45, y: 1.32, w: 3.9, h: 0.36, fontSize: 16, bold: true, color: C.accent4 });
text(s, "Volunteers tag difficulty and surface, but unevenly: the difficulty tag is on 1% to 96% of trail, by region", { x: 5.45, y: 1.72, w: 3.9, h: 0.95, fontSize: 14 });
card(s, 5.2, 2.95, 4.3, 1.55);
text(s, "Remote sensing", { x: 5.45, y: 3.07, w: 3.9, h: 0.36, fontSize: 16, bold: true, color: C.accent2 });
text(s, "Lidar elevation, land cover, satellite and aerial photos: covers every trail", { x: 5.45, y: 3.47, w: 3.9, h: 0.95, fontSize: 14 });
text(s, "Which one predicts speed better on trails in a region the model has never seen?", { x: 0.5, y: 4.62, w: 9, h: 0.45, fontSize: 16, bold: true, italic: true, color: C.text2 });
s.addNotes("Knowing how long a hike takes matters for search and rescue, for fire crews and for the times trail apps show. The standard tool is still Tobler's formula from 1993. It uses only the slope, and it was built from a few published numbers, not real hikes. There are two ways to know more about a trail. The trail map: volunteers tag difficulty and surface, but very unevenly. Or remote sensing: elevation from lidar, land cover and photos, which cover every trail. My question: which one works better in a region the model has never seen? That matters most, because most trails have never been recorded.");

// 3 What I did
pres.addSection({ title: "Approach" });
s = content("What I did", "Approach");
img(s, "fig_map.png", 0.5, 1.2, 5.3, 2.74, "Map of the 16 regions; circle area is walking hours");
text(s, "16 mountain regions; circle area = hours of hiking", { x: 0.5, y: 4.02, w: 5.3, h: 0.3, fontSize: 11, color: C.accent4 });
const did = [["Collect", "285 thousand 50 m trail pieces from public GPS hikes"],
             ["Describe", "Map tags vs terrain from lidar elevation (and land cover, satellite, photos)"],
             ["Test", "Train on 15 regions, predict the 16th; repeat for all 16"]];
did.forEach(([h, d], i) => {
  const y = 1.2 + i * 1.12;
  badge(s, 6.1, y + 0.02, i + 1);
  text(s, h, { x: 6.65, y, w: 2.85, h: 0.34, fontSize: 16, bold: true, color: C.text2 });
  text(s, d, { x: 6.65, y: y + 0.36, w: 2.85, h: 0.7, fontSize: 13 });
});
s.addNotes("Here is what I did, in three steps. First, I collected public GPS hikes from OpenStreetMap in 16 mountain regions and cut them into about 285 thousand 50-meter pieces of trail, each with its walking speed. Second, I described each piece in two ways: with the tags from the trail map, and with terrain measured from lidar elevation, plus land cover, satellite data and photos. Third, the test: train on 15 regions and predict the one left out, for all 16.");

// 4 Architecture flowchart (Danni, 11 Dec: show how it works right after the data)
s = content("How it works: inputs, models, score", "Approach");
function box(s, x, y, w, h, fill, line, name) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.07, fill: { color: fill },
    line: { color: line || fill, width: 1 }, objectName: name + (n++) });
}
function head(s, x, w, num, t) {
  badge(s, x, 1.1, num, C.accent2);
  text(s, t, { x: x + 0.5, y: 1.1, w: w - 0.5, h: 0.42, fontSize: 14, bold: true, color: C.text2, valign: "middle" });
}
function flowArrow(s, x, y, w) {
  s.addShape(pres.shapes.LINE, { x, y, w, h: 0, line: { color: HEX.accent4, width: 2.25, endArrowType: "triangle" }, objectName: "flow" + (n++) });
}
// column 1: inputs
head(s, 0.5, 2.6, 1, "Each 50 m trail piece");
const ins = [["Slope", "from the 5 m elevation grid"], ["OSM tags", "difficulty, surface, width"],
             ["Terrain", "12 measures from lidar elevation"], ["Land cover", "NLCD, 30 m"],
             ["AlphaEarth", "Google satellite embeddings, 10 m"], ["Lidar vegetation", "understory, canopy"]];
ins.forEach(([h, d], i) => {
  const y = 1.66 + i * 0.555, dark = h === "Terrain";
  box(s, 0.5, y, 2.6, 0.48, dark ? C.text2 : C.background2, null, "in");
  s.addText([{ text: h + "  ", options: { bold: true, color: dark ? C.background1 : C.text2 } },
             { text: d, options: { color: dark ? C.background2 : C.text1 } }],
    { isTextBox: true, x: 0.62, y, w: 2.4, h: 0.48, margin: 0, fontSize: 11, valign: "middle" });
});
flowArrow(s, 3.17, 3.2, 0.36);
// column 2: models
head(s, 3.6, 3.3, 2, "Models, trained on 15 regions");
box(s, 3.6, 1.66, 3.3, 0.78, C.background1, C.accent5, "m");
s.addText([{ text: "Reference curve", options: { bold: true, color: C.text2, breakLine: true } },
           { text: "Tobler's shape refitted to real hikes; slope only" }],
  { isTextBox: true, x: 3.75, y: 1.66, w: 3.05, h: 0.78, margin: 0, fontSize: 11, color: C.text1, valign: "middle" });
box(s, 3.6, 2.55, 3.3, 0.78, C.background1, C.accent5, "m");
s.addText([{ text: "Additive model, boosted trees", options: { bold: true, color: C.text2, breakLine: true } },
           { text: "slope + one input group at a time" }],
  { isTextBox: true, x: 3.75, y: 2.55, w: 3.05, h: 0.78, margin: 0, fontSize: 11, color: C.text1, valign: "middle" });
box(s, 3.6, 3.44, 3.3, 1.5, C.text2, null, "m");
text(s, "Learned Tobler", { x: 3.75, y: 3.52, w: 3.0, h: 0.3, fontSize: 12, bold: true, color: C.accent3 });
const lt = ["Terrain", "Small network\n19→32→32→5", "Tobler's\nconstants"];
lt.forEach((t, i) => {
  const x = 3.72 + i * 1.07;
  box(s, x, 3.88, 0.88, 0.62, C.background1, null, "lt");
  text(s, t, { x, y: 3.88, w: 0.88, h: 0.62, fontSize: 9, align: "center", valign: "middle", color: C.text2 });
  if (i < 2) flowArrow(s, x + 0.89, 4.19, 0.17);
});
text(s, "its own speed curve for every trail piece", { x: 3.75, y: 4.56, w: 3.05, h: 0.3, fontSize: 10, italic: true, color: C.background2 });
flowArrow(s, 6.97, 3.2, 0.36);
// column 3: output and score
head(s, 7.4, 2.1, 3, "Predict, score");
box(s, 7.4, 1.66, 2.1, 1.3, C.background2, null, "out");
s.addText([{ text: "A range of speeds", options: { bold: true, color: C.text2, breakLine: true } },
           { text: "for each trail piece, not just one number" }],
  { isTextBox: true, x: 7.52, y: 1.66, w: 1.9, h: 1.3, margin: 0, fontSize: 11, color: C.text1, valign: "middle" });
s.addShape(pres.shapes.LINE, { x: 8.45, y: 3.0, w: 0, h: 0.38, line: { color: HEX.accent4, width: 2.25, endArrowType: "triangle" }, objectName: "flowdown" });
box(s, 7.4, 3.44, 2.1, 1.5, C.background1, C.accent1, "score");
s.addText([{ text: "Score on the 16th region", options: { bold: true, color: C.accent1, breakLine: true } },
           { text: "CRPS: % better than the reference curve. Repeat for all 16." }],
  { isTextBox: true, x: 7.52, y: 3.44, w: 1.9, h: 1.5, margin: 0, fontSize: 11, color: C.text1, valign: "middle" });
s.addNotes("Here is how it works after the data processing. Each 50-meter trail piece gets its inputs: the slope, the map tags, terrain measured from lidar elevation, land cover, Google's AlphaEarth satellite embeddings, and lidar vegetation. Then the models, trained on 15 regions. The reference is Tobler's curve refitted to real hikes, using slope only. The additive model and boosted trees add one input group at a time. And learned Tobler is a small network that reads the terrain and outputs Tobler's own constants, so every trail piece gets its own speed curve. Each model predicts a range of speeds, and I score it on the 16th region against the reference curve.");

pres.addSection({ title: "Results" });
// 5 Tobler
s = content("Tobler is too fast, and wrong downhill", "Results");
img(s, "fig_curve.png", 0.5, 1.15, 4.6, 3.88, "Speed vs slope with Tobler, Campbell and the refitted curve; downhill/uphill ratios");
stat(s, 5.6, 1.15, 3.9, "4.2 km/h", "real peak speed, near level trail (Tobler: 6 km/h)");
stat(s, 5.6, 2.35, 3.9, "−11.8%", "how much worse Tobler predicts than a curve refitted to real hikes, in new regions; worse in all 16", C.accent6);
stat(s, 5.6, 3.55, 3.9, "8–24%", "faster downhill than uphill, same hiker, same trail (Tobler: 42%)", C.accent1);
s.addNotes("First result: Tobler's function is off. Real hikers peak around 4.2 km/h on level trail, not 6. In unseen regions Tobler scores almost 12 percent worse than the refitted curve, and it's worse in every one of the 16 regions. On the right panel, using the same hiker on the same trail going out and back, descending is only 8 to 24 percent faster than climbing, not the 42 percent Tobler implies.");

// 6 Main result
s = content("Terrain transfers; map tags much less", "Results");
const cats = ["OSM tags", "30 m land cover", "AlphaEarth embeddings", "Lidar vegetation", "Terrain", "Terrain + AlphaEarth + tags"];
s.addChart(pres.charts.BAR, [
  { name: "Additive", labels: cats, values: [0.8, -0.6, 1.3, 0.4, 2.1, 3.4] },
  { name: "Trees", labels: cats, values: [0.2, -1.4, 1.2, 0.2, 2.8, 3.7] },
], {
  x: 0.5, y: 1.1, w: 5.9, h: 3.9, barDir: "bar", barGrouping: "clustered",
  chartColors: [HEX.accent4, HEX.accent2], catAxisOrientation: "maxMin", catAxisLabelPos: "low",
  showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "+0.0;-0.0", dataLabelFontSize: 10, dataLabelColor: HEX.dk1,
  dataLabelFontFace: "+mn-lt", catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt", legendFontFace: "+mn-lt", titleFontFace: "+mn-lt",
  catAxisLabelColor: HEX.dk1, valAxisLabelColor: HEX.accent4, catAxisLabelFontSize: 11, valAxisLabelFontSize: 10,
  valGridLine: { color: "DDE3DA", size: 0.5 }, catGridLine: { style: "none" }, valAxisMinVal: -2, valAxisMaxVal: 4.5,
  showLegend: true, legendPos: "b", legendFontSize: 11,
  showTitle: true, title: "CRPS skill (%) in unseen regions", titleFontSize: 12, titleColor: HEX.dk2,
});
stat(s, 6.8, 1.15, 2.7, "+2.1 / +2.8%", "better than the slope curve in new regions, with terrain");
stat(s, 6.8, 2.35, 2.7, "14 of 16", "held-out regions where terrain beats tags", C.accent1);
card(s, 6.8, 3.45, 2.7, 1.55, C.background2);
text(s, "Why: terrain is the trail's real shape. Tags depend on who mapped the area.", { x: 6.95, y: 3.55, w: 2.45, h: 0.75, fontSize: 13, italic: true, color: C.text2 });
text(s, "AlphaEarth = Google's satellite embeddings: 64 numbers for every 10 m pixel, learned from many satellites.", { x: 6.95, y: 4.32, w: 2.45, h: 0.62, fontSize: 10, color: C.accent4 });
s.addNotes("This is the main result, all in regions the model never saw. Map tags help by less than one percent. Land cover actually hurts. Google's AlphaEarth satellite embeddings, 64 numbers that summarize each 10-meter spot from many satellites, help about half as much as terrain. Terrain helps most, 2 to 3 percent, and it beats map tags in 14 of the 16 regions. Why? Terrain is the trail's real shape: steep, rocky trail slows people the same way everywhere. Tags depend on who mapped the area. I also tried aerial photos: they help in places the model already knows, but not in new ones, because trees often hide the trail.");

// 7 Example map
s = content("Example: pace on every White Mountains trail", "Results");
img(s, "fig_wm_pace.png", 0.5, 1.1, 9.0, 2.93, "Predicted pace on all White Mountains trails: Tobler, terrain-adjusted, difference");
text(s, [
  { text: "A one-input terrain formula, fitted on the other 15 regions, gives a pace for all 3,369 km of trail, 77% of it never hiked in our data. ", options: {} },
  { text: "Red: terrain predicts slower than Tobler (most trail). Blue: faster on the steepest, steppiest pitches.", options: { color: C.accent4 } },
], { x: 0.5, y: 4.15, w: 9.0, h: 0.9, fontSize: 13 });
s.addNotes("This is what it looks like in practice. I made a simple hiking formula with one extra terrain input, fit it on the other 15 regions, and used it to predict a pace for every trail in the White Mountains: 3,369 kilometers, and 77 percent of it nobody in my data ever hiked. On the right, red means slower than Tobler, which is most of the trail. Blue means a bit faster, on the very steepest pitches.");

// 8 Whole hikes
s = content("Over a whole hike, the hiker matters most", "Results");
s.addChart(pres.charts.BAR, [{ name: "Median time error (%)", labels: ["Slope curve", "+ terrain", "+ hiker's own pace", "+ both"], values: [13.5, 13.1, 9.9, 9.3] }], {
  x: 0.5, y: 1.1, w: 5.6, h: 3.9, barDir: "col", chartColors: [HEX.accent1],
  showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0.0\"%\"", dataLabelFontSize: 11, dataLabelColor: HEX.dk1,
  dataLabelFontFace: "+mn-lt", catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt", titleFontFace: "+mn-lt",
  catAxisLabelColor: HEX.dk1, valAxisLabelColor: HEX.accent4, catAxisLabelFontSize: 11, valAxisLabelFontSize: 10,
  valGridLine: { color: "DDE3DA", size: 0.5 }, catGridLine: { style: "none" }, valAxisMinVal: 0, valAxisMaxVal: 16,
  showLegend: false, showTitle: true, title: "Median error in moving time, 1,288 hikes in unseen regions", titleFontSize: 12, titleColor: HEX.dk2,
});
card(s, 6.5, 1.2, 3.0, 3.6, C.background2);
text(s, "Why", { x: 6.75, y: 1.35, w: 2.6, h: 0.38, fontSize: 16, bold: true, color: C.accent2 });
text(s, [
  { text: "Per-segment gains are a few percent: GPS noise and the person dominate", options: { bullet: true, breakLine: true } },
  { text: "The pace on the first km cuts the error by a quarter", options: { bullet: true, breakLine: true } },
  { text: "Terrain still adds on top of it", options: { bullet: true } },
], { x: 6.75, y: 1.85, w: 2.6, h: 2.8, fontSize: 13, paraSpaceAfter: 8 });
s.addNotes("Last result, over whole hikes. Predicting the total moving time from the slope alone is off by 13.5 percent, and terrain brings that to 13.1. But if you know how fast this hiker walked the first kilometer, the error drops to 9.9 percent, and 9.3 with both. So the person hiking matters more than the trail, and terrain still adds a little on top.");

// 9 Takeaways
pres.addSection({ title: "Conclusions" });
s = content("Takeaways", "Conclusions");
const take = ["Tobler's formula is too fast, and overstates how much faster people go downhill",
              "Terrain from elevation data works in new regions; trail-map tags much less",
              "Aerial photos and AlphaEarth embeddings mostly recognize the place, so they don't carry over",
              "Over a whole hike, the hiker's own pace matters most"];
take.forEach((t, i) => {
  const y = 1.2 + i * 0.9;
  badge(s, 0.5, y, i + 1);
  text(s, t, { x: 1.1, y: y - 0.02, w: 4.7, h: 0.8, fontSize: 15 });
});
card(s, 6.1, 1.2, 3.4, 3.62, C.background2);
text(s, "Next", { x: 6.35, y: 1.35, w: 3.0, h: 0.38, fontSize: 16, bold: true, color: C.accent1 });
text(s, [
  { text: "Paper going to IGARSS 2027", options: { bullet: true, breakLine: true } },
  { text: "Start from terrain, then adapt to the hiker as they walk", options: { bullet: true, breakLine: true } },
  { text: "Test outside North America", options: { bullet: true } },
], { x: 6.35, y: 1.85, w: 3.0, h: 2.9, fontSize: 14, paraSpaceAfter: 8 });
s.addNotes("To sum up. Tobler's formula is too fast and overstates the downhill speed-up. Terrain from elevation data works in regions the model never saw; map tags much less. Photos and satellite data mostly recognize the place, so they don't carry over. And over a whole hike, the hiker's own pace matters most. Next: the paper is going to IGARSS 2027, and I'd like to combine terrain with the hiker's pace as they walk, and test outside North America.");

// 10 Thanks
s = pres.addSlide({ masterName: "SECTION", sectionTitle: "Conclusions" });
s.addText("Thank you! Questions?", { placeholder: "title" });
s.addText("Thanks to Danni Beaulieu and Tianyi Gao (mentors), Prof. Nathan Jacobs (advisor) and Jonathan Lin (lab OSM crawl). Claude (Anthropic), an AI assistant, wrote much of the code and drafted the paper, report and these slides. Data: OpenStreetMap contributors, USGS 3DEP, NLCD, Copernicus, AlphaEarth, Clay, NAIP.",
  { placeholder: "body", fontSize: 13 });
s.addNotes("Thank you. Thanks to Danni and Tianyi, Prof. Jacobs, and Jonathan Lin for the lab's data. I also used Claude, an AI assistant, for much of the code and for drafting the paper, report and these slides. Happy to take questions.");

pres.addSection({ title: "Backup" });
// 11 Backup: per region
s = content("Backup: region by region", "Backup");
img(s, "fig_skill_regions.png", 0.5, 1.15, 9.0, 2.89, "CRPS skill by model and by held-out region, terrain vs tags");
text(s, [
  { text: "(a) ", options: { bold: true } }, { text: "Light: new hikes in known regions. Dark: unseen regions. Most inputs lose their gain in new regions; terrain keeps it.", options: { breakLine: true } },
  { text: "(b) ", options: { bold: true } }, { text: "Each region held out in turn. Terrain beats tags in 14 of 16; Yosemite loses, the North Shore ties." },
], { x: 0.5, y: 4.15, w: 9.0, h: 0.95, fontSize: 13, paraSpaceAfter: 4 });
s.addNotes("Here's the same result broken down. On the left, light bars are new hikes in known regions and dark bars are unseen regions: most inputs shrink a lot in new regions, but terrain keeps its gain. On the right, each dot is one held-out region. Terrain, in orange, beats tags in 14 of 16. Yosemite is the one loss, and the North Shore is a tie.");

// 12 Backup: other checks
s = content("Backup: what else I checked", "Backup");
const checks = [["Aerial imagery", "Two ways: landscape squares and trail-centred photos", "+1.0 in known regions, about +0.2 in new ones. The trail was visible in only 7 of 20 photos I checked by hand."],
                ["Coarser elevation", "Average the 5 m grid to 10 m and 30 m", "10 m keeps the whole gain; 30 m keeps most. The free global radar DEM sees the forest canopy and loses to tags."],
                ["Robustness", "Newer hikes, every GPS rate, a whole zone out, West ↔ East, new hikers", "The terrain gain holds in every test: +1.7% to +2.4% (additive)."]];
checks.forEach(([h, how, res], i) => {
  const x = 0.5 + i * 3.08;
  card(s, x, 1.2, 2.84, 3.7);
  badge(s, x + 0.2, 1.35, i + 1, C.accent1);
  text(s, h, { x: x + 0.75, y: 1.38, w: 1.95, h: 0.38, fontSize: 15, bold: true, color: C.text2, valign: "middle" });
  text(s, how, { x: x + 0.2, y: 1.95, w: 2.45, h: 0.9, fontSize: 12, italic: true, color: C.accent4 });
  text(s, res, { x: x + 0.2, y: 2.9, w: 2.45, h: 1.9, fontSize: 13 });
});
s.addNotes("I checked three more things. Aerial imagery: I tried two ways of using aerial photos, and both help in known regions but not in new ones. When I checked 20 trail photos by hand, I could see the trail in only 7, because trees and shadow hide it. Coarser elevation: averaging to 10 meters loses nothing and 30 meters keeps most of the gain, but the free global radar elevation model sees the top of the forest, not the ground, and then terrain no longer beats tags. And robustness: the terrain gain holds for newer hikes, every GPS rate, whole zones held out, and new hikers.");

// 13 Backup: model details
s = content("Backup: model details", "Backup");
const models = [["Baselines", "Tobler 1993, Campbell 2022 curve, STRIDE 2024"],
                ["Reference", "Tobler's shape refitted to our data; every score is vs this"],
                ["Additive + trees", "Each input group: ridge on binned inputs, and boosted trees"],
                ["Eq. 1, one input", "ln v = a0 + a1·z − (k0 + k1·z)·|s + s0|,  z = steppiness"]];
models.forEach(([h, d], i) => {
  const y = 1.2 + i * 0.93;
  badge(s, 0.5, y + 0.03, i + 1, C.accent4);
  text(s, h, { x: 1.1, y, w: 4.3, h: 0.33, fontSize: 15, bold: true, color: C.text2 });
  text(s, d, { x: 1.1, y: y + 0.35, w: 4.3, h: 0.5, fontSize: 12 });
});
card(s, 5.7, 1.2, 3.8, 3.7, C.background2);
text(s, "Learned Tobler", { x: 5.95, y: 1.32, w: 3.3, h: 0.38, fontSize: 16, bold: true, color: C.accent2 });
const flow = ["12 terrain measures", "Small network\n19 → 32 → 32 → 5", "Tobler's constants\npeak speed, k up, k down, peak slope, spread"];
flow.forEach((t, i) => {
  const y = 1.82 + i * 0.98;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.0, y, w: 3.2, h: 0.72, rectRadius: 0.06, fill: { color: C.background1 }, line: { color: C.accent5, width: 1 }, objectName: "lt" + i });
  text(s, t, { x: 6.1, y: y + 0.04, w: 3.0, h: 0.64, fontSize: 12, align: "center", valign: "middle" });
  if (i < 2) s.addShape(pres.shapes.LINE, { x: 7.6, y: y + 0.74, w: 0, h: 0.22, line: { color: HEX.accent4, width: 1.5, endArrowType: "triangle" }, objectName: "ltarrow" + i });
});
s.addNotes("I compare several kinds of models. The baselines are Tobler, Campbell's published curve and STRIDE. The reference is Tobler's shape refitted to my data; every score is relative to it. Then each input group goes into two models: an additive one and boosted trees. Equation 1 is a simple hiking formula with one extra input, steppiness, that anyone can compute from an elevation map. And learned Tobler is a small neural network that reads the terrain and outputs Tobler's own constants for each segment, so you can still read what it learned.");


(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
