import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";
import sharp from "sharp";

const ink = "#133033";
const paper = "#efe6d4";
const artwork = new Map();
function figureFor(route) {
  if (route === "/tools/deluxe-reward-calculator") return ["cart", "#f2b33d"];
  if (route === "/tools/stl-reward-tier-builder") return ["lantern", "#5cc0a4"];
  if (route === "/tools/book-print-run-calculator") return ["easel", "#f58468"];
  if (route === "/tools/ttrpg-pledge-planner") return ["planning", "#c3b6f0"];
  if (route === "/tools/prototype-shot-planner") return ["stall", "#5cc0a4"];
  if (route === "/tools/kickstarter-launch-readiness") return ["post", "#f2b33d"];

  if (/shopify|preorder|store/.test(route)) return ["shop", "#5cc0a4"];
  if (/shipping|survey|backer|pledge|after-|fulfill/.test(route)) return ["post", "#c3b6f0"];
  if (/price|cost|funding|fees|budget|pricing|tariff/.test(route)) return ["cart", "#f2b33d"];
  if (/design|video|creative|photography|graphics|image/.test(route)) return ["easel", "#f58468"];
  if (/agency|marketing|advertising|audience|email/.test(route)) return ["stall", "#5cc0a4"];
  if (/vs-|alternatives|compare|rules|benchmark|statistics/.test(route)) return ["lantern", "#f2b33d"];
  return ["planning", "#f58468"];
}

async function card(route, title) {
  const [figure, accent] = figureFor(route);
  if (!artwork.has(figure)) {
    const png = await sharp("public/images/world/standee-" + figure + "-v1.webp").png().toBuffer();
    artwork.set(figure, "data:image/png;base64," + png.toString("base64"));
  }
  const label = route.startsWith("/tools") ? "FREE LAUNCH TOOLS" : route.startsWith("/guides") ? "CREATOR GUIDES" : "CREATOR RESOURCES";
  const element = h("div", {style:{display:"flex",width:"100%",height:"100%",backgroundColor:ink,color:paper,padding:60}},
    h("div",{style:{display:"flex",width:662,flexDirection:"column",justifyContent:"space-between"}},
      h("div",{style:{display:"flex",alignItems:"center",fontSize:36,letterSpacing:-1}},
        h("div",{style:{width:26,height:26,backgroundColor:accent,transform:"rotate(45deg)",marginRight:18,borderRadius:5}}),
        "Guildframe"),
      h("div",{style:{fontSize:title.length>50?62:70,letterSpacing:-2.7,lineHeight:1.08}},title),
      h("div",{style:{display:"flex",alignItems:"center",fontSize:21,letterSpacing:3,color:accent}},
        h("div",{style:{width:55,height:2,backgroundColor:accent,marginRight:20}}),label)),
    h("div",{style:{display:"flex",width:418,height:510,alignItems:"center",justifyContent:"center"}},
      h("div",{style:{display:"flex",position:"absolute",width:398,height:398,borderRadius:200,backgroundColor:accent}}),
      h("div",{style:{display:"flex",position:"absolute",width:368,height:368,borderRadius:184,border:"2px solid "+ink}}),
      h("img",{src:artwork.get(figure),width:408,height:460,style:{objectFit:"contain"}})));
  return new ImageResponse(element,{width:1200,height:630}).arrayBuffer();
}

// Use the finished page title so the card and the page cannot drift apart.
export async function buildShareCards(root) {
  const xml = await readFile(path.join(root,"sitemap.xml"),"utf8");
  for (const group of ["guides","resources","tools"]) await mkdir(path.join(root,"share",group),{recursive:true});
  let count=0;
  for (const [,url] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const route=new URL(url).pathname;
    if (!/^\/(guides|resources|tools)(\/[a-z0-9-]+)?$/.test(route)) continue;
    const html=await readFile(path.join(root,route+".html"),"utf8");
    const title=html.match(/<title>([^<]+)<\/title>/)?.[1].replace(/ \| Guildframe$/,"")
      .replaceAll("&amp;","&").replaceAll("&#x27;","'").replaceAll("&quot;",'"');
    if (!title || title.length>75) throw new Error("Check preview title for "+route);
    const pixels = await card(route,title);
    await sharp(Buffer.from(pixels)).jpeg({quality:86}).toFile(path.join(root,"share",route+".jpg"));
    count++;
  }
  console.log("Generated "+count+" guide, resource and tool cards.");
}
