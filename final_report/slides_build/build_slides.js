// CSE 5999 Final Presentation -- Brian Zhou
// Built with pptxgenjs by Claude (Anthropic), 6 Dec 2026, from the final report
// (../Zhou_Final_Report.tex) and the v1.1 results. Run: node build_slides.js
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
s.addNotes("Hi everyone. I'm Brian. My project asks a simple question: if you want to predict how fast people hike on a trail nobody has recorded, what helps more: the tags on the trail map, or terrain measured from elevation data? My mentors are Danni Beaulieu and Tianyi Gao, and my advisor is Prof. Jacobs.");

// 2 Problem
s = content("How long will this hike take?", "Introduction");
const uses = [["Search and rescue", "Where could a lost hiker be by now?"],
              ["Firefighter escape routes", "Can a crew reach safety in time?"],
              ["Trail apps", "The time every hiker sees before starting"]];
uses.forEach(([h, d], i) => {
  const y = 1.25 + i * 1.18;
  card(s, 0.5, y, 4.3, 1.0);
  badge(s, 0.7, y + 0.29, i + 1);
  text(s, h, { x: 1.3, y: y + 0.15, w: 3.4, h: 0.35, fontSize: 16, bold: true, color: C.text2 });
  text(s, d, { x: 1.3, y: y + 0.52, w: 3.4, h: 0.35, fontSize: 13 });
});
card(s, 5.2, 1.25, 4.3, 3.36, C.text2);
text(s, "Tobler's hiking function, 1993 (v in km/h)", { x: 5.5, y: 1.45, w: 3.8, h: 0.35, fontSize: 14, color: C.accent3 });
text(s, "v = 6 · exp(−3.5 · |s + 0.05|)", { x: 5.5, y: 1.9, w: 3.8, h: 0.5, fontSize: 19, bold: true, color: C.background1, fontFace: THEME.headFontFace });
text(s, [
  { text: "Speed from slope s only", options: { bullet: true, breakLine: true } },
  { text: "Peaks at 6 km/h on a gentle descent", options: { bullet: true, breakLine: true } },
  { text: "Fit to a few published numbers, not to real hikes", options: { bullet: true, breakLine: true } },
  { text: "Still the default in GIS software", options: { bullet: true } },
], { x: 5.5, y: 2.6, w: 3.8, h: 1.9, fontSize: 14, color: C.background1, paraSpaceAfter: 6 });
s.addNotes("Knowing how long a walk takes matters for search and rescue, for firefighters' escape routes, and for the times trail apps show. The standard tool is Tobler's hiking function from 1993. It predicts speed from the slope alone, and it peaks at 6 km/h on a gentle downhill. It was fit to a few published numbers, not real GPS hikes, but it is still the default in GIS software. And it can't tell a smooth gravel path from a rocky staircase with the same slope.");

// 3 Gap
s = content("Two ways to know more about a trail", "Introduction");
card(s, 0.5, 1.2, 4.3, 2.35);
text(s, "The trail map (OSM tags)", { x: 0.75, y: 1.35, w: 3.9, h: 0.4, fontSize: 17, bold: true, color: C.accent4 });
text(s, [
  { text: "Mappers tag difficulty (sac_scale), surface, visibility", options: { bullet: true, breakLine: true } },
  { text: "But unevenly: sac_scale is on 1–96% of walked trail, by region", options: { bullet: true } },
], { x: 0.75, y: 1.85, w: 3.9, h: 1.6, fontSize: 14, paraSpaceAfter: 6 });
card(s, 5.2, 1.2, 4.3, 2.35);
text(s, "Remote sensing", { x: 5.45, y: 1.35, w: 3.9, h: 0.4, fontSize: 17, bold: true, color: C.accent2 });
text(s, [
  { text: "Lidar elevation (USGS 3DEP), land cover, satellite embeddings", options: { bullet: true, breakLine: true } },
  { text: "Covers every trail, tagged or not", options: { bullet: true } },
], { x: 5.45, y: 1.85, w: 3.9, h: 1.6, fontSize: 14, paraSpaceAfter: 6 });
stat(s, 0.5, 3.7, 1.7, "77%", "", C.accent2);
text(s, "of the 3,369 km of White Mountains trail has no GPS trace in our data. Predictions matter most where nobody has hiked.", { x: 2.2, y: 3.85, w: 7.3, h: 0.6, fontSize: 14 });
text(s, "Question: in a region the model never saw, which predicts speed better?", { x: 0.5, y: 4.6, w: 9, h: 0.4, fontSize: 16, bold: true, color: C.text2, italic: true });
s.addNotes("There are two ways to learn more about a trail than its slope. One is the trail map: OpenStreetMap volunteers tag trails with difficulty, surface and visibility. But tagging is very uneven: the difficulty tag is on 1% of walked trail in some regions and 96% in others. The other is remote sensing: lidar elevation, land cover and satellite embeddings exist for every trail. And this matters most where nobody has hiked: in the White Mountains, 77% of the trail has no GPS trace in our data. So my question: in a region the model has never seen, which one predicts speed better?");

// 4 Summary
s = content("What I did", "Introduction");
const did = [["A dataset", "284,711 walked 50 m segments from public GPS traces in 16 regions"],
             ["A hard test", "Hold out whole regions; score full predicted ranges (CRPS)"],
             ["The answer", "Terrain from elevation transfers; map tags much less"],
             ["Readable models", "A one-input hiking formula, and a small network that outputs Tobler's constants"]];
did.forEach(([h, d], i) => {
  const y = 1.2 + i * 0.95;
  badge(s, 0.5, y + 0.05, i + 1);
  text(s, h, { x: 1.1, y, w: 5.2, h: 0.35, fontSize: 16, bold: true, color: C.text2 });
  text(s, d, { x: 1.1, y: y + 0.38, w: 5.2, h: 0.45, fontSize: 13 });
});
card(s, 6.7, 1.2, 2.8, 3.6, C.background2);
stat(s, 6.95, 1.45, 2.4, "+2.1–2.8%", "better than a refitted slope curve in unseen regions (terrain)");
stat(s, 6.95, 2.9, 2.4, "14 of 16", "regions where terrain beats tags", C.accent1);
s.addNotes("In short, I did four things. I built a dataset of about 285 thousand walked 50-meter trail segments from public GPS traces in 16 regions. I set up a hard test: train on all regions but one and test on the one left out. The answer: terrain from elevation data transfers to new regions, improving the score by 2 to 3 percent and beating map tags in 14 of 16 regions. And I made two readable models, which I'll show later.");

// 5 Related work: hiking
pres.addSection({ title: "Related work" });
s = content("Prior work tests inside its own area", "Related work");
const rows = [
  ["Campbell et al. 2019, 2022", "Strava, AllTrails (Utah, CA)", "Slope percentile curves", "Within area"],
  ["Wood et al. 2023", "England and Wales", "Slope, OSM class, lidar", "10-fold CV"],
  ["Huang et al. 2026", "Hong Kong", "16 factors, boosted trees", "Random split"],
  ["Šerić et al. 2022", "One Croatian range", "Sentinel-2 imagery", "One range"],
  ["HikingTTE 2024", "hikr.org", "Hiker's early pace", "Within data"],
  ["STRIDE 2024", "Timed field walks", "Lidar slope, vegetation", "Field calibration"],
];
const hdr = ["Paper", "Data", "Inputs", "How tested"].map((t) => ({ text: t, options: { bold: true, color: HEX.lt1, fill: { color: HEX.dk2 } } }));
s.addTable([hdr, ...rows.map((r) => r.map((t) => ({ text: t })))], {
  x: 0.5, y: 1.15, w: 9.0, colW: [2.5, 2.3, 2.4, 1.8], fontSize: 12, fontFace: THEME.bodyFontFace,
  color: HEX.dk1, border: { type: "solid", pt: 0.5, color: HEX.accent5 }, fill: { color: HEX.lt1 }, rowH: 0.34, margin: 0.05,
});
card(s, 0.5, 3.75, 9.0, 1.15, C.background2);
text(s, "This project", { x: 0.75, y: 3.85, w: 2, h: 0.35, fontSize: 15, bold: true, color: C.accent2 });
text(s, "Holds out whole regions  ·  compares map tags with remote sensing head to head  ·  scores full predicted ranges, not one number", { x: 0.75, y: 4.22, w: 8.5, h: 0.6, fontSize: 14 });
s.addNotes("Many studies have improved on Tobler with GPS data. Campbell and colleagues fit curves to Strava and AllTrails hikes. Wood and colleagues added OSM terrain classes and lidar in England. Huang used boosted trees with weather in Hong Kong. Others used satellite imagery or the hiker's early pace, and STRIDE uses lidar from timed field walks. But they all test inside the area they trained on. My project holds out whole regions, compares tags with remote sensing directly, and scores the full predicted range.");

// 6 Related work: CV
s = content("From computer vision: speed from overhead data", "Related work");
const cv = [
  ["Speed from overhead imagery", "RasterNet (CVPRW 2020)\nDynamic traffic modeling (CVPR 2020)\nProbabilistic traffic (ECCV 2024)", "I bring this from roads to trails, keep predicted ranges, and test new regions"],
  ["Pretrained geospatial encoders", "SatlasPretrain, Swin Transformer (ICCV 2023, 2021)\nAlphaEarth embeddings (2025)", "I test them as inputs: aerial chips and satellite embeddings"],
  ["Learning methods", "Heteroscedastic uncertainty (NeurIPS 2017)\nControlNet zero-init (ICCV 2023)\nLightGBM (NeurIPS 2017); domain generalization (ICLR 2021)", "Used in learned Tobler and in the test design"],
];
cv.forEach(([h, papers, use], i) => {
  const x = 0.5 + i * 3.08;
  card(s, x, 1.2, 2.84, 3.7);
  text(s, h, { x: x + 0.2, y: 1.35, w: 2.45, h: 0.6, fontSize: 15, bold: true, color: C.text2 });
  text(s, papers, { x: x + 0.2, y: 2.0, w: 2.45, h: 1.6, fontSize: 12 });
  text(s, use, { x: x + 0.2, y: 3.75, w: 2.45, h: 1.0, fontSize: 13, bold: true, color: C.accent2 });
});
s.addNotes("The closest work in computer vision comes from Prof. Jacobs' group: RasterNet and later papers learn road traffic speed from aerial imagery and lidar, and the newest predicts full speed distributions. I bring that idea from cars on roads to people on trails. I also test pretrained encoders, SatlasPretrain and Google's AlphaEarth embeddings, as inputs. And I borrow methods: predicting uncertainty, starting a network from a known model like ControlNet does, boosted trees, and the domain-generalization rule that you must not tune on the test region.");

// 7 Pipeline
pres.addSection({ title: "Approach" });
s = content("From GPS traces to 50 m segments", "Approach");
const steps = [["Download", "OSM GPS points, GPX files, lab crawl"], ["Clean", "Thin to 5 s, split gaps, mark stops"],
               ["Map-match", "Snap to the OSM trail graph (HMM)"], ["Segment", "50 m pieces: speed, slope, tags"],
               ["Covariates", "Terrain, land cover, embeddings, lidar"], ["Evaluate", "Hold out regions, score CRPS"]];
steps.forEach(([h, d], i) => {
  const x = 0.5 + i * 1.53;
  card(s, x, 1.3, 1.3, 1.9);
  badge(s, x + 0.44, 1.42, i + 1, i === 5 ? C.accent1 : C.accent2);
  text(s, h, { x: x + 0.08, y: 1.95, w: 1.14, h: 0.35, fontSize: 14, bold: true, color: C.text2, align: "center" });
  text(s, d, { x: x + 0.08, y: 2.32, w: 1.14, h: 0.85, fontSize: 11, align: "center" });
  if (i < 5) arrow(s, x + 1.32, 2.25, 0.19);
});
text(s, "Four real segments", { x: 0.5, y: 3.45, w: 4, h: 0.3, fontSize: 13, bold: true, color: C.text2 });
const ex = [["Region", "Slope", "km/h", "sac_scale", "Pitch SD"], ["White Mtns", "+0.25", "1.03", "mountain_hiking", "0.272"],
            ["Yosemite", "+0.02", "3.70", "(missing)", "0.019"], ["Front Range", "−0.18", "2.47", "mountain_hiking", "0.071"]];
s.addTable(ex.map((r, i) => r.map((t) => ({ text: t, options: i === 0 ? { bold: true, color: HEX.lt1, fill: { color: HEX.dk2 } } : {} }))), {
  x: 0.5, y: 3.78, w: 6.0, colW: [1.3, 0.9, 0.8, 1.8, 1.2], fontSize: 11, fontFace: THEME.bodyFontFace, color: HEX.dk1,
  border: { type: "solid", pt: 0.5, color: HEX.accent5 }, fill: { color: HEX.lt1 }, rowH: 0.28, margin: 0.04,
});
text(s, "Pitch SD = spread of the 5 m grades inside the segment: a rocky staircase vs smooth trail of similar slope.", { x: 6.8, y: 3.8, w: 2.7, h: 1.1, fontSize: 12, color: C.accent4 });
s.addNotes("Here is the pipeline. I download public GPS traces from OpenStreetMap, plus original GPX files and our lab's crawl. I clean them, map-match them onto the trail network with a hidden Markov model, and cut the matched path into 50-meter segments, each with its moving speed, slope and tags. Then I attach remote-sensing inputs and run the evaluation. The table shows real segments: a rocky White Mountains climb at 1 km per hour against smooth Yosemite trail at 3.7. Pitch SD, the spread of the small grades inside a segment, turns out to be the key terrain measure.");

// 8 Dataset
s = content("The dataset: 16 mountain regions", "Approach");
img(s, "fig_map.png", 0.5, 1.2, 5.6, 2.89, "Map of the 16 regions; circle area is walking hours");
text(s, "Circle area = walking hours. Inset: the White Mountains' 34,607 segments, colored by speed.", { x: 0.5, y: 4.2, w: 5.6, h: 0.5, fontSize: 11, color: C.accent4 });
stat(s, 6.5, 1.15, 3.0, "284,711", "walked 50 m segments (14,236 km)");
stat(s, 6.5, 2.15, 3.0, "1,861", "outings (group hikes), the unit we resample", C.accent1);
stat(s, 6.5, 3.15, 3.0, "4,623 h", "of moving time, 15 US regions + Vancouver", C.accent4);
s.addNotes("The data cover 16 mountain regions, 15 in the US and one near Vancouver, chosen for relief, trail density and lidar coverage. In total there are about 285 thousand walked segments, 14 thousand kilometers, from 1,861 outings and 4,600 hours of moving time. An outing is a group hike; I resample outings, not segments, so friends hiking together don't count twice. One honest caveat: these are OpenStreetMap uploaders, not a random sample of hikers.");

// 9 Inputs
s = content("Six groups of inputs", "Approach");
const groups = [["Slope", "In the walking direction, from the 5 m elevation grid", C.background2],
                ["OSM tags", "Difficulty, visibility, surface, width, highway type", C.background2],
                ["Terrain", "Read every 1 m along the path: pitch spread, steepest pitch, relief, side slope", C.text2],
                ["30 m land cover", "Land cover class and tree canopy (NLCD 2021)", C.background2],
                ["Satellite embeddings", "AlphaEarth: 64 numbers per 10 m pixel", C.background2],
                ["Lidar vegetation", "Understory, canopy cover and height (14 regions)", C.background2]];
groups.forEach(([h, d, fill], i) => {
  const x = 0.5 + (i % 3) * 3.08, y = 1.2 + Math.floor(i / 3) * 1.62;
  card(s, x, y, 2.84, 1.42, fill);
  const dark = fill === C.text2;
  text(s, h, { x: x + 0.2, y: y + 0.15, w: 2.45, h: 0.38, fontSize: 16, bold: true, color: dark ? C.background1 : C.text2 });
  text(s, d, { x: x + 0.2, y: y + 0.56, w: 2.45, h: 0.8, fontSize: 12, color: dark ? C.background2 : C.text1 });
});
text(s, "Control: \"hidden climbing\" = the extra time Tobler predicts if a segment is walked as ten 5 m pieces instead of at its average grade.", { x: 0.5, y: 4.5, w: 9, h: 0.55, fontSize: 13, italic: true, color: C.accent4 });
s.addNotes("Each segment gets six groups of inputs: slope; the OSM tags; terrain, measured every meter along the path from the 5 m and 1 m lidar elevation grids; 30-meter land cover; Google's AlphaEarth satellite embeddings; and lidar vegetation in the 14 regions with point clouds. Terrain is the one to watch. As a control, hidden climbing measures how much extra time Tobler would predict if you walk the segment as ten small pieces instead of one average slope.");

// 10 Models
s = content("Models: from one formula to boosted trees", "Approach");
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

// 11 Test
s = content("The test: hold out a whole region", "Approach");
const ladder = [["New hikes", "5 folds of outings"], ["New hikers", "5 folds of uploaders"], ["New places", "5 folds of 10 km squares"],
                ["Unseen region", "Leave one region out: 16 folds (headline)"], ["Even harder", "Whole zone; West ↔ East; region + all its hikers"]];
ladder.forEach(([h, d], i) => {
  const y = 1.2 + i * 0.74;
  const hl = i === 3;
  card(s, 0.5 + i * 0.25, y, 4.6, 0.62, hl ? C.text2 : C.background2);
  text(s, h, { x: 0.7 + i * 0.25, y: y + 0.12, w: 1.6, h: 0.38, fontSize: 14, bold: true, color: hl ? C.background1 : C.text2, valign: "middle" });
  text(s, d, { x: 2.3 + i * 0.25, y: y + 0.12, w: 2.75, h: 0.38, fontSize: 12, color: hl ? C.background2 : C.text1, valign: "middle" });
});
card(s, 6.1, 1.2, 3.4, 3.62, C.background2);
text(s, "How it is scored", { x: 6.35, y: 1.35, w: 3.0, h: 0.38, fontSize: 16, bold: true, color: C.accent2 });
text(s, [
  { text: "Every model predicts a range, not one number", options: { bullet: true, breakLine: true } },
  { text: "CRPS scores the range: think MAE for distributions", options: { bullet: true, breakLine: true } },
  { text: "Skill = % better than the refitted slope curve", options: { bullet: true, breakLine: true } },
  { text: "Tuning and calibration use training regions only", options: { bullet: true } },
], { x: 6.35, y: 1.85, w: 3.0, h: 2.9, fontSize: 13, paraSpaceAfter: 8 });
s.addNotes("The tests get harder step by step: new hikes, new hikers, new 10-kilometer squares, and the headline: leave one whole region out, 16 times. Even harder checks hold out a whole climate zone, train on the West and test on the East, or remove a region together with everyone who ever hiked there. Each model predicts a range of speeds, and I score it with CRPS, which you can think of as mean absolute error for distributions. Skill is the percent improvement over the refitted slope curve. All tuning uses only the training regions.");

// 12 Tobler
pres.addSection({ title: "Results" });
s = content("Tobler is too fast, and wrong downhill", "Results");
img(s, "fig_curve.png", 0.5, 1.15, 4.6, 3.88, "Speed vs slope with Tobler, Campbell and the refitted curve; downhill/uphill ratios");
stat(s, 5.6, 1.15, 3.9, "4.2 km/h", "real peak speed, near level trail (Tobler: 6 km/h)");
stat(s, 5.6, 2.35, 3.9, "−11.8%", "Tobler's CRPS skill in unseen regions; worse in all 16", C.accent6);
stat(s, 5.6, 3.55, 3.9, "8–24%", "faster downhill than uphill, same hiker, same trail (Tobler: 42%)", C.accent1);
s.addNotes("First result: Tobler's function is off. Real hikers peak around 4.2 km/h on level trail, not 6. In unseen regions Tobler scores almost 12 percent worse than the refitted curve, and it's worse in every one of the 16 regions. On the right panel, using the same hiker on the same trail going out and back, descending is only 8 to 24 percent faster than climbing, not the 42 percent Tobler implies.");

// 13 Main result chart
s = content("Terrain transfers; map tags much less", "Results");
const cats = ["OSM tags", "30 m land cover", "Embeddings", "Lidar vegetation", "Terrain", "Terrain + emb. + tags"];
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
stat(s, 6.8, 1.15, 2.7, "+2.1 / +2.8%", "terrain, additive / trees; 95% interval [1.3, 3.2] / [1.8, 4.2]");
stat(s, 6.8, 2.35, 2.7, "14 of 16", "held-out regions where terrain beats tags", C.accent1);
stat(s, 6.8, 3.55, 2.7, "+3.0 (+4.0)", "learned Tobler: ties the trees; beats them with its own spread", C.accent4);
s.addNotes("This is the main result, all in regions the model never saw. Map tags add less than one percent, and with trees almost nothing. 30-meter land cover actually hurts. Satellite embeddings help about half as much as terrain. Terrain gives 2.1 percent with the additive model and 2.8 with trees, and it beats tags in 14 of 16 regions. The difference between terrain and tags is above zero in every bootstrap draw. Learned Tobler ties the boosted trees, and with its own uncertainty it beats them, while staying a readable formula.");

// 14 Per region
s = content("Region by region", "Results");
img(s, "fig_skill_regions.png", 0.5, 1.15, 9.0, 2.89, "CRPS skill by model and by held-out region, terrain vs tags");
text(s, [
  { text: "(a) ", options: { bold: true } }, { text: "Light: new hikes in known regions. Dark: unseen regions. Most inputs lose their gain in new regions; terrain keeps it.", options: { breakLine: true } },
  { text: "(b) ", options: { bold: true } }, { text: "Each region held out in turn. Terrain beats tags in 14 of 16; Yosemite loses, the North Shore ties." },
], { x: 0.5, y: 4.15, w: 9.0, h: 0.95, fontSize: 13, paraSpaceAfter: 4 });
s.addNotes("Here's the same result broken down. On the left, light bars are new hikes in known regions and dark bars are unseen regions: most inputs shrink a lot in new regions, but terrain keeps its gain. On the right, each dot is one held-out region. Terrain, in orange, beats tags in 14 of 16. Yosemite is the one loss, and the North Shore is a tie.");

// 15 Other checks
s = content("What else I checked", "Results");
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

// 16 Example output
s = content("Example: pace on every White Mountains trail", "Results");
img(s, "fig_wm_pace.png", 0.5, 1.1, 9.0, 2.93, "Predicted pace on all White Mountains trails: Tobler, terrain-adjusted, difference");
text(s, [
  { text: "Eq. 1, fitted on the other 15 regions, gives a pace for all 3,369 km of trail, 77% of it never hiked in our data. ", options: {} },
  { text: "Red: terrain predicts slower than Tobler (most trail). Blue: faster on the steepest, steppiest pitches.", options: { color: C.accent4 } },
], { x: 0.5, y: 4.15, w: 9.0, h: 0.9, fontSize: 13 });
s.addNotes("Here's what the simple formula, Equation 1, can do. I fit it on the other 15 regions and apply it to every trail in the White Mountains, 3,369 kilometers, most of which nobody in my data has hiked. On the right, red means terrain predicts slower than Tobler, which is most of the trail. Blue means faster on the very steepest pitches, because steppy trail is slow everywhere and less sensitive to grade.");

// 17 Whole hikes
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
s.addNotes("Last result, over whole hikes. The median error in moving time is 13.5 percent with the slope curve and 13.1 with terrain. But if you use the hiker's own pace on the first kilometer, it drops to 9.9, and to 9.3 with both. So who is hiking matters more than the terrain, and terrain still adds a little on top.");

// 18 Conclusions
pres.addSection({ title: "Conclusions" });
s = content("Takeaways and future work", "Conclusions");
const take = ["Tobler's function is too fast on gentle trail and overstates the downhill speed-up",
              "Terrain from elevation data transfers to new regions; map tags keep only part of their gain",
              "Imagery and embeddings mostly recognize the place, so they transfer poorly",
              "A one-input formula and learned Tobler stay readable; the hiker's own pace matters most"];
take.forEach((t, i) => {
  const y = 1.2 + i * 0.9;
  badge(s, 0.5, y, i + 1);
  text(s, t, { x: 1.1, y: y - 0.02, w: 4.6, h: 0.8, fontSize: 14 });
});
card(s, 6.1, 1.2, 3.4, 3.62, C.background2);
text(s, "Future work", { x: 6.35, y: 1.35, w: 3.0, h: 0.38, fontSize: 16, bold: true, color: C.accent1 });
text(s, [
  { text: "Start from terrain, adapt to the hiker as they walk", options: { bullet: true, breakLine: true } },
  { text: "Test a better global bare-earth elevation model", options: { bullet: true, breakLine: true } },
  { text: "Release the cleaned dataset (if the lab approves)", options: { bullet: true, breakLine: true } },
  { text: "Paper submitted to IGARSS 2027", options: { bullet: true } },
], { x: 6.35, y: 1.85, w: 3.0, h: 2.9, fontSize: 13, paraSpaceAfter: 8 });
s.addNotes("To sum up: Tobler's function is too fast on gentle trail and overstates the downhill speed-up. Terrain measured from elevation data transfers to regions the model never saw, while map tags keep only part of their gain. Imagery and embeddings mostly recognize the place, so they don't transfer. And simple, readable models work, though the hiker's own pace matters most. Next, I'd like to combine terrain with the hiker's pace as they walk, test a better global elevation model, and release the dataset. The paper is being submitted to IGARSS 2027.");

// 19 Thanks
s = pres.addSlide({ masterName: "SECTION", sectionTitle: "Conclusions" });
s.addText("Thank you! Questions?", { placeholder: "title" });
s.addText("Thanks to Danni Beaulieu and Tianyi Gao (mentors), Prof. Nathan Jacobs (advisor) and Jonathan Lin (lab OSM crawl). Claude (Anthropic), an AI assistant, wrote much of the code and drafted the paper, report and these slides. Data: OpenStreetMap contributors, USGS 3DEP, NLCD, Copernicus, AlphaEarth, Clay, NAIP.",
  { placeholder: "body", fontSize: 13 });
s.addNotes("Thank you. Thanks to my mentors Danni and Tianyi, Prof. Jacobs, and Jonathan Lin for the lab's OpenStreetMap data. I also used Claude, an AI assistant, for much of the code and for drafting the paper, report and these slides. Happy to take questions.");

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
