"use client";
import { useState } from "react";
import BirthForm from "../../components/BirthForm";
import { buildKarmaReport } from "../../lib/karmaEngine";
import {
  NORTH_NODE_SIGNS, SOUTH_NODE_SIGNS, CHIRON_SIGNS,
  SATURN_SIGNS, HOUSE_12_PLANETS, SOUL_MILESTONES, KARMIC_ASPECTS
} from "../../lib/karmaDB";
import { SIGNS, SIGNS_FA, SIGN_COLORS, PLANETS, PLANETS_FA, PLANET_SYMBOLS, PLANET_COLORS } from "../../lib/astro";

const SIGNS_FA_ARR = ["حمل","ثور","جوزا","سرطان","اسد","سنبله","میزان","عقرب","قوس","جدی","دلو","حوت"];
const DEF_FORM = { name: "", year: "1990", month: "6", day: "15", hour: "12", city: null };
const inputStyle = { background: "#ffffff0d", border: "1px solid #ffffff22", borderRadius: "8px", color: "#e8e0f0", padding: "8px 12px", fontSize: "13px", outline: "none", width: "100%", boxSizing: "border-box" };
const labelStyle = { color: "#9d8fc0", fontSize: "11px", marginBottom: "4px", display: "block" };

const TABS = [
  { id: "nodes",    fa: "گره‌های قمری",   en: "Lunar Nodes",     icon: "☊" },
  { id: "chiron",   fa: "کایرون",          en: "Chiron",          icon: "⚷" },
  { id: "saturn",   fa: "زحل کارمیک",     en: "Karmic Saturn",   icon: "♄" },
  { id: "house12",  fa: "خانه ۱۲",         en: "House 12",        icon: "🌑" },
  { id: "draconic", fa: "دراکونیک",        en: "Draconic Soul",   icon: "🐉" },
  { id: "timeline", fa: "تایم‌لاین روح",  en: "Soul Timeline",   icon: "⏳" },
  { id: "ai",       fa: "تفسیر عمیق AI",   en: "Deep AI Reading", icon: "🔮" },
];

function Section({ title, icon, color, children }) {
  return (
    <div style={{ background: color + "0d", borderRadius: "8px", padding: "10px 12px", marginBottom: "8px", borderRight: `3px solid ${color}` }}>
      <p style={{ color, fontSize: "11px", fontWeight: "600", margin: "0 0 4px" }}>{icon} {title}</p>
      <p style={{ color: "#c8b8e8", fontSize: "13px", lineHeight: "1.8", margin: 0 }}>{children}</p>
    </div>
  );
}

export default function KarmaPage() {
  const [lang, setLang] = useState("fa");
  const [form, setForm] = useState(DEF_FORM);
  const [report, setReport] = useState(null);
  const [tab, setTab] = useState("nodes");
  const [aiText, setAiText] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [error, setError] = useState("");
  const t = (fa, en) => lang === "fa" ? fa : en;

  function calculate() {
    setError(""); setAiText("");
    if (!form.city) { setError(t("شهر تولد را انتخاب کنید", "Select birth city")); return; }
    try {
      const r = buildKarmaReport(+form.year, +form.month, +form.day, +form.hour, form.city.lat, form.city.lon, lang);
      setReport(r); setTab("nodes");
    } catch (e) { setError(e.message); }
  }

  async function getAI() {
    if (!report) return;
    setAiLoading(true); setAiText("");
    const saturnSignStr = SIGNS[Math.floor(report.planets.Saturn / 30) % 12];
    const prompt = lang === "fa"
      ? `تو یک اختربین کارمیک و روحانی حرفه‌ای هستی. یک تحلیل عمیق کارمیک و روحانی به فارسی بنویس:\n\nنام: ${form.name||"نامشخص"}\nگره شمالی: ${report.northNodeSign} خانه ${report.northNodeHouse}\nگره جنوبی: ${report.southNodeSign} خانه ${report.southNodeHouse}\nکایرون: ${report.chironSign} خانه ${report.chironHouse}\nسیاره‌های خانه ۱۲: ${report.h12Planets.map(p=>p.name).join(", ")||"هیچ"}\nزحل در: ${saturnSignStr}\nاسپکت‌های کارمیک: ${report.karmicAspects.map(a=>`${a.p1} ${a.type} ${a.p2}`).join(", ")}\n\nبا تفصیل بنویس:\n1. زندگی‌های قبل — چه کسی بودی؟\n2. کارمای اصلی این زندگی\n3. مأموریت روح — چرا آمده‌ای؟\n4. زخم‌های کارمیک\n5. مسیر شفا\n6. پیش‌بینی روحانی — مهم‌ترین دوره‌های تحول`
      : `You are a professional karmic astrologer. Write a deep karmic analysis:\n\nName: ${form.name||"Unknown"}\nNorth Node: ${report.northNodeSign} House ${report.northNodeHouse}\nSouth Node: ${report.southNodeSign} House ${report.southNodeHouse}\nChiron: ${report.chironSign} House ${report.chironHouse}\nHouse 12 Planets: ${report.h12Planets.map(p=>p.name).join(", ")||"None"}\nSaturn in: ${saturnSignStr}\nKarmic Aspects: ${report.karmicAspects.map(a=>`${a.p1} ${a.type} ${a.p2}`).join(", ")}\n\nWrite in depth:\n1. Past Lives — who were you?\n2. Main karma of this life\n3. Soul mission — why did you come?\n4. Karmic wounds\n5. Healing path\n6. Spiritual prediction — most important transformation periods`;
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, messages: [{ role: "user", content: prompt }] })
      });
      const data = await res.json();
      setAiText(data.content?.map(b => b.text||"").join("") || "Error");
    } catch { setAiText(t("خطا","Error")); }
    setAiLoading(false);
  }

  const cardStyle = (color="#7c3aed") => ({ background:"#ffffff08", borderRadius:"12px", padding:"16px", border:`1px solid ${color}33`, marginBottom:"12px" });
  const tagStyle = (color) => ({ display:"inline-block", padding:"2px 10px", borderRadius:"20px", background:color+"22", color, fontSize:"11px", fontWeight:"600", margin:"2px" });

  const northNodeData = report && NORTH_NODE_SIGNS[report.northNodeSign];
  const southNodeData = report && SOUTH_NODE_SIGNS[report.southNodeSign];
  const chironData = report && CHIRON_SIGNS[report.chironSign];
  const saturnSignStr = report && SIGNS[Math.floor(report.planets.Saturn / 30) % 12];
  const saturnData = saturnSignStr && SATURN_SIGNS[saturnSignStr];

  return (
    <div style={{ minHeight:"100vh", background:"#06061a", color:"#e8e0f0", fontFamily:lang==="fa"?"'Vazirmatn','Segoe UI',sans-serif":"'Crimson Pro',Georgia,serif", direction:lang==="fa"?"rtl":"ltr" }}>
      <div style={{ position:"fixed", inset:0, zIndex:0, background:"radial-gradient(ellipse at 30% 20%,#2a0a4a22 0%,transparent 60%),radial-gradient(ellipse at 70% 80%,#0a1a4a22 0%,transparent 60%)", pointerEvents:"none" }} />
      <div style={{ position:"relative", zIndex:1, maxWidth:"900px", margin:"0 auto", padding:"20px 16px" }}>

        <div style={{ textAlign:"center", marginBottom:"24px" }}>
          <div style={{ fontSize:"32px", marginBottom:"6px" }}>🐉 ☊ ⚷</div>
          <h1 style={{ margin:0, fontSize:"22px", fontWeight:"700", letterSpacing:"2px", color:"#c4a8ff" }}>{t("کارما · روح · زندگی قبلی","Karma · Soul · Past Lives")}</h1>
          <p style={{ margin:"6px 0 0", fontSize:"12px", color:"#9d8fc0" }}>{t("تحلیل کامل مسیر روحانی","Complete Spiritual Path Analysis")}</p>
          <div style={{ marginTop:"10px", display:"flex", justifyContent:"center", gap:"12px", alignItems:"center" }}>
            <a href="/" style={{ color:"#9d8fc0", fontSize:"12px", textDecoration:"none", borderBottom:"1px solid #ffffff22" }}>← {t("چارت‌ها","Charts")}</a>
            <button onClick={() => setLang(l=>l==="fa"?"en":"fa")} style={{ padding:"5px 12px", borderRadius:"16px", border:"1px solid #ffffff22", background:"transparent", color:"#9d8fc0", cursor:"pointer", fontSize:"11px" }}>{lang==="fa"?"EN":"فا"}</button>
          </div>
        </div>

        <div style={{ background:"#ffffff08", borderRadius:"16px", padding:"20px", border:"1px solid #ffffff11", marginBottom:"16px" }}>
          <BirthForm form={form} setForm={setForm} lang={lang} label={t("اطلاعات تولد","Birth Information")} inputStyle={inputStyle} labelStyle={labelStyle} />
          {error && <p style={{ color:"#FF4136", fontSize:"12px", margin:"8px 0 0" }}>{error}</p>}
          <button onClick={calculate} style={{ marginTop:"16px", width:"100%", padding:"13px", background:"linear-gradient(135deg,#6d28d9,#4c1d95)", border:"none", borderRadius:"10px", color:"#fff", fontSize:"14px", fontWeight:"600", cursor:"pointer" }}>
            🐉 {t("کشف مسیر روحانی‌ام","Reveal My Soul Path")}
          </button>
        </div>

        {report && (
          <div style={{ background:"#ffffff08", borderRadius:"16px", border:"1px solid #ffffff11", overflow:"hidden" }}>
            <div style={{ padding:"14px 20px", borderBottom:"1px solid #ffffff11", display:"flex", flexWrap:"wrap", gap:"6px" }}>
              <span style={tagStyle("#FFD700")}>☊ {t(report.northNodeSignFa, report.northNodeSign)} H{report.northNodeHouse}</span>
              <span style={tagStyle("#C0C0C0")}>☋ {t(report.southNodeSignFa, report.southNodeSign)} H{report.southNodeHouse}</span>
              <span style={tagStyle("#FF8C00")}>⚷ {t(report.chironSignFa, report.chironSign)} H{report.chironHouse}</span>
              {report.h12Planets.length>0 && <span style={tagStyle("#CE93D8")}>🌑 H12: {report.h12Planets.map(p=>p.name).join(", ")}</span>}
            </div>

            <div style={{ display:"flex", borderBottom:"1px solid #ffffff11", overflowX:"auto" }}>
              {TABS.map(tb => (
                <button key={tb.id} onClick={() => setTab(tb.id)} style={{ flex:"0 0 auto", padding:"11px 12px", border:"none", background:tab===tb.id?"#c4a8ff11":"transparent", borderBottom:tab===tb.id?"2px solid #c4a8ff":"2px solid transparent", color:tab===tb.id?"#c4a8ff":"#9d8fc0", cursor:"pointer", fontSize:"11px", whiteSpace:"nowrap" }}>{tb.icon} {t(tb.fa,tb.en)}</button>
              ))}
            </div>

            <div style={{ padding:"20px" }}>

              {tab==="nodes" && northNodeData && (
                <div>
                  <div style={cardStyle("#FFD700")}>
                    <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"12px" }}>
                      <span style={{ fontSize:"28px" }}>☊</span>
                      <div>
                        <div style={{ color:"#FFD700", fontWeight:"700", fontSize:"15px" }}>{t("گره شمالی","North Node")} — {t(report.northNodeSignFa,report.northNodeSign)}</div>
                        <div style={{ color:"#9d8fc0", fontSize:"11px" }}>{t(`خانه ${report.northNodeHouse} · مسیر روح در این زندگی`,`House ${report.northNodeHouse} · Soul path in this life`)}</div>
                      </div>
                    </div>
                    <Section title={t("زندگی‌های گذشته","Past Lives")} icon="⏮" color="#FFD700">{lang==="fa"?northNodeData.fa.pastLife:northNodeData.en.pastLife}</Section>
                    <Section title={t("کارمای اصلی","Main Karma")} icon="⚖" color="#FF8C00">{lang==="fa"?northNodeData.fa.karma:northNodeData.en.karma}</Section>
                    <Section title={t("مسیر روح","Soul Path")} icon="🌟" color="#4CAF50">{lang==="fa"?northNodeData.fa.soulPath:northNodeData.en.soulPath}</Section>
                    <Section title={t("درس اصلی","Key Lesson")} icon="📖" color="#00BCD4">{lang==="fa"?northNodeData.fa.lesson:northNodeData.en.lesson}</Section>
                  </div>
                  <div style={cardStyle("#C0C0C0")}>
                    <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"10px" }}>
                      <span style={{ fontSize:"24px" }}>☋</span>
                      <div>
                        <div style={{ color:"#C0C0C0", fontWeight:"700", fontSize:"14px" }}>{t("گره جنوبی","South Node")} — {t(report.southNodeSignFa,report.southNodeSign)}</div>
                        <div style={{ color:"#9d8fc0", fontSize:"11px" }}>{t("استعدادهای قدیمی و الگوهایی که باید رها کنی","Old talents and patterns to release")}</div>
                      </div>
                    </div>
                    <p style={{ color:"#c8b8e8", fontSize:"13px", lineHeight:"1.8", margin:0 }}>{southNodeData&&(lang==="fa"?southNodeData.fa:southNodeData.en)}</p>
                  </div>
                </div>
              )}

              {tab==="chiron" && chironData && (
                <div style={cardStyle("#FF8C00")}>
                  <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"14px" }}>
                    <span style={{ fontSize:"28px" }}>⚷</span>
                    <div>
                      <div style={{ color:"#FF8C00", fontWeight:"700", fontSize:"15px" }}>{t("کایرون","Chiron")} — {t(report.chironSignFa,report.chironSign)}</div>
                      <div style={{ color:"#9d8fc0", fontSize:"11px" }}>{t(`خانه ${report.chironHouse} · زخم روحانی`,`House ${report.chironHouse} · Spiritual wound`)}</div>
                    </div>
                  </div>
                  <Section title={t("زخم اصلی","Core Wound")} icon="💔" color="#FF4136">{lang==="fa"?chironData.fa.wound:chironData.en.wound}</Section>
                  <Section title={t("مسیر شفا","Healing Path")} icon="💫" color="#4CAF50">{lang==="fa"?chironData.fa.healing:chironData.en.healing}</Section>
                  <div style={{ background:"#FF8C0011", borderRadius:"8px", padding:"12px", marginTop:"8px" }}>
                    <p style={{ color:"#c8b8e8", fontSize:"12px", lineHeight:"1.7", margin:0 }}>{t("کایرون در سن ۴۹-۵۱ به جای تولدش برمی‌گردد — این بزرگ‌ترین فرصت شفای نهایی زخم اولیه است.","Chiron returns to its birth position at age 49-51 — this is the greatest opportunity for final healing of the original wound.")}</p>
                  </div>
                </div>
              )}

              {tab==="saturn" && (
                <div style={cardStyle("#607D8B")}>
                  <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"14px" }}>
                    <span style={{ fontSize:"28px" }}>♄</span>
                    <div>
                      <div style={{ color:"#90A4AE", fontWeight:"700", fontSize:"15px" }}>{t("زحل کارمیک","Karmic Saturn")} — {saturnSignStr}</div>
                      <div style={{ color:"#9d8fc0", fontSize:"11px" }}>{t("درس‌های سنگین کارمیک این زندگی","Heavy karmic lessons of this life")}</div>
                    </div>
                  </div>
                  {saturnData && <>
                    <Section title={t("درس زحل","Saturn Lesson")} icon="📚" color="#90A4AE">{lang==="fa"?saturnData.fa.lesson:saturnData.en.lesson}</Section>
                    <Section title={t("کارمای زحل","Saturn Karma")} icon="⚖" color="#FF8C00">{lang==="fa"?saturnData.fa.karma:saturnData.en.karma}</Section>
                  </>}
                  {report.karmicAspects.filter(a=>a.p1==="Saturn"||a.p2==="Saturn").length>0 && (
                    <div style={{ marginTop:"12px" }}>
                      <p style={{ color:"#9d8fc0", fontSize:"11px", margin:"0 0 8px" }}>{t("اسپکت‌های کارمیک زحل","Saturn karmic aspects")}</p>
                      {report.karmicAspects.filter(a=>a.p1==="Saturn"||a.p2==="Saturn").map((asp,i)=>(
                        <div key={i} style={{ background:"#607D8B11", borderRadius:"8px", padding:"10px", marginBottom:"6px" }}>
                          <div style={{ color:"#90A4AE", fontSize:"12px", fontWeight:"600", marginBottom:"4px" }}>{asp.p1} {asp.type} {asp.p2} ({asp.orb}°)</div>
                          <p style={{ color:"#c8b8e8", fontSize:"12px", margin:0, lineHeight:"1.7" }}>{KARMIC_ASPECTS[`${asp.p1}-${asp.p2}`]?.[lang]||KARMIC_ASPECTS[`${asp.p2}-${asp.p1}`]?.[lang]||t("اسپکت کارمیک مهم","Important karmic aspect")}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {tab==="house12" && (
                <div style={cardStyle("#9C27B0")}>
                  <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"14px" }}>
                    <span style={{ fontSize:"28px" }}>🌑</span>
                    <div>
                      <div style={{ color:"#CE93D8", fontWeight:"700", fontSize:"15px" }}>{t("خانه ۱۲ — پنهان‌ترین لایه روح","House 12 — Deepest Layer of Soul")}</div>
                      <div style={{ color:"#9d8fc0", fontSize:"11px" }}>{t("کارما، رازها، زندگی قبلی","Karma, secrets, past lives")}</div>
                    </div>
                  </div>
                  {report.h12Planets.length===0
                    ? <p style={{ color:"#9d8fc0", fontSize:"13px" }}>{t("هیچ سیاره‌ای در خانه ۱۲ نیست.","No planets in House 12.")}</p>
                    : report.h12Planets.map((p,i)=>{
                        const data=HOUSE_12_PLANETS[p.name]; if(!data) return null;
                        const pIdx=PLANETS.indexOf(p.name);
                        return (
                          <div key={i} style={{ background:"#9C27B011", borderRadius:"10px", padding:"14px", marginBottom:"10px", border:"1px solid #9C27B033" }}>
                            <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"8px" }}>
                              <span style={{ color:PLANET_COLORS[pIdx]||"#fff", fontSize:"20px" }}>{PLANET_SYMBOLS[pIdx]||p.name[0]}</span>
                              <span style={{ color:PLANET_COLORS[pIdx]||"#CE93D8", fontWeight:"600", fontSize:"13px" }}>{lang==="fa"?PLANETS_FA[pIdx]:p.name} {t("در خانه ۱۲","in House 12")}</span>
                            </div>
                            <p style={{ color:"#c8b8e8", fontSize:"13px", lineHeight:"1.8", margin:"0 0 8px" }}>{lang==="fa"?data.fa.meaning:data.en.meaning}</p>
                            <div style={{ background:"#ffffff08", borderRadius:"6px", padding:"8px 10px" }}>
                              <span style={{ color:"#9d8fc0", fontSize:"10px" }}>⏮ {t("زندگی قبل","Past Life")}: </span>
                              <span style={{ color:"#c8b8e8", fontSize:"12px" }}>{lang==="fa"?data.fa.pastLife:data.en.pastLife}</span>
                            </div>
                          </div>
                        );
                      })
                  }
                </div>
              )}

              {tab==="draconic" && (
                <div style={cardStyle("#FF5722")}>
                  <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"14px" }}>
                    <span style={{ fontSize:"28px" }}>🐉</span>
                    <div>
                      <div style={{ color:"#FFAB91", fontWeight:"700", fontSize:"15px" }}>{t("چارت دراکونیک — هویت روح","Draconic Chart — Soul Identity")}</div>
                      <div style={{ color:"#9d8fc0", fontSize:"11px" }}>{t("چارت واقعی روح قبل از این زندگی","Soul's true chart before this life")}</div>
                    </div>
                  </div>
                  <Section title={t("چارت دراکونیک چیست؟","What is the Draconic Chart?")} icon="🔮" color="#FFAB91">
                    {t(`چارت دراکونیک با کم کردن طول گره شمالی (${Math.floor(report.northNode)}°) از همه سیاره‌ها به دست می‌آید. این چارت نشان می‌دهد روح تو در عمیق‌ترین لایه‌اش — قبل از این زندگی — چه هویتی داشته.`,
                       `The Draconic chart is calculated by subtracting the North Node longitude (${Math.floor(report.northNode)}°) from all planets. It reveals your soul's deepest identity before this life.`)}
                  </Section>
                  <div style={{ background:"#ffffff08", borderRadius:"8px", padding:"12px", marginTop:"8px" }}>
                    <p style={{ color:"#9d8fc0", fontSize:"11px", margin:"0 0 10px" }}>{t("سیاره‌های روح در دراکونیک","Soul planets in Draconic")}</p>
                    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))", gap:"6px" }}>
                      {Object.entries(report.planets).slice(0,10).map(([p,lon])=>{
                        const dracLon=((lon-report.northNode+360)%360);
                        const dracSign=Math.floor(dracLon/30)%12;
                        const pIdx=PLANETS.indexOf(p);
                        return (
                          <div key={p} style={{ display:"flex", alignItems:"center", gap:"6px", background:"#ffffff08", borderRadius:"6px", padding:"6px 8px" }}>
                            <span style={{ color:PLANET_COLORS[pIdx]||"#fff", fontSize:"14px" }}>{PLANET_SYMBOLS[pIdx]||p[0]}</span>
                            <div>
                              <div style={{ color:"#c8b8e8", fontSize:"11px" }}>{lang==="fa"?PLANETS_FA[pIdx]:p}</div>
                              <div style={{ color:"#9d8fc0", fontSize:"10px" }}>{lang==="fa"?SIGNS_FA_ARR[dracSign]:SIGNS[dracSign]}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {tab==="timeline" && (
                <div>
                  <p style={{ color:"#9d8fc0", fontSize:"12px", marginBottom:"16px" }}>{t("نقاط کارمیک کلیدی در مسیر زندگی","Key karmic turning points in your life journey")}</p>
                  <div style={{ position:"relative" }}>
                    <div style={{ position:"absolute", top:0, bottom:0, [lang==="fa"?"right":"left"]:"20px", width:"2px", background:"linear-gradient(to bottom,#7c3aed44,#c4a8ff44,#7c3aed44)" }} />
                    {report.timeline.map((m,i)=>{
                      const currentAge=new Date().getFullYear()-+form.year;
                      const isPast=m.age<currentAge-2, isCurrent=Math.abs(m.age-currentAge)<=2;
                      const typeColors={saturn_return:"#90A4AE",chiron_return:"#FF8C00",uranus_opposition:"#00BCD4",jupiter_return:"#FFD700",node_return:"#C4A8FF"};
                      const color=typeColors[m.type]||"#7c3aed";
                      return (
                        <div key={i} style={{ [lang==="fa"?"paddingRight":"paddingLeft"]:"48px", paddingBottom:"12px", position:"relative" }}>
                          <div style={{ position:"absolute", [lang==="fa"?"right":"left"]:"13px", top:"6px", width:"14px", height:"14px", borderRadius:"50%", background:isCurrent?color:(isPast?"#ffffff15":color+"44"), border:`2px solid ${isCurrent?color:(isPast?"#ffffff15":color)}`, boxShadow:isCurrent?`0 0 10px ${color}`:"none" }} />
                          <div style={{ background:isCurrent?color+"22":"#ffffff08", borderRadius:"10px", padding:"10px 14px", border:`1px solid ${isCurrent?color+"55":"#ffffff11"}`, opacity:isPast?0.45:1 }}>
                            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"4px" }}>
                              <span style={{ color:isCurrent?color:"#c8b8e8", fontWeight:"600", fontSize:"13px" }}>{lang==="fa"?m.fa:m.en}</span>
                              {isCurrent&&<span style={{ color, fontSize:"10px", background:color+"22", padding:"2px 8px", borderRadius:"10px" }}>{t("الان ▲","NOW ▲")}</span>}
                            </div>
                            <p style={{ color:"#9d8fc0", fontSize:"11px", margin:0, lineHeight:"1.6" }}>{lang==="fa"?m.desc_fa:m.desc_en}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div style={{ marginTop:"16px", borderTop:"1px solid #ffffff11", paddingTop:"16px" }}>
                    <p style={{ color:"#9d8fc0", fontSize:"11px", margin:"0 0 10px" }}>{t("چرخه‌های روحانی کلاسیک","Classic Spiritual Cycles")}</p>
                    {SOUL_MILESTONES.map((m,i)=>(
                      <div key={i} style={{ display:"flex", alignItems:"baseline", gap:"10px", padding:"6px 0", borderBottom:"1px solid #ffffff08" }}>
                        <span style={{ color:"#7c3aed", fontSize:"12px", minWidth:"48px", fontWeight:"600" }}>{t(`سن ${m.age}`,`Age ${m.age}`)}</span>
                        <span style={{ color:"#c8b8e8", fontSize:"12px" }}>{lang==="fa"?m.fa:m.en}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab==="ai" && (
                <div>
                  {!aiText&&!aiLoading&&(
                    <div style={{ textAlign:"center", padding:"24px" }}>
                      <div style={{ fontSize:"48px", marginBottom:"12px" }}>🔮</div>
                      <p style={{ color:"#9d8fc0", marginBottom:"8px", fontSize:"13px" }}>{t("تفسیر عمیق AI از مسیر کارمیک شما","Deep AI reading of your karmic path")}</p>
                      <p style={{ color:"#7a6d90", marginBottom:"16px", fontSize:"11px" }}>{t("زندگی قبل · کارما · مأموریت روح · زخم‌ها · شفا · پیش‌بینی","Past lives · Karma · Soul mission · Wounds · Healing · Prediction")}</p>
                      <button onClick={getAI} style={{ padding:"12px 28px", background:"linear-gradient(135deg,#6d28d9,#4c1d95)", border:"none", borderRadius:"10px", color:"#fff", fontSize:"14px", fontWeight:"600", cursor:"pointer" }}>✨ {t("دریافت تفسیر عمیق","Get Deep Reading")}</button>
                    </div>
                  )}
                  {aiLoading&&(
                    <div style={{ textAlign:"center", padding:"40px" }}>
                      <div style={{ fontSize:"36px", animation:"spin 3s linear infinite", display:"inline-block" }}>🐉</div>
                      <p style={{ color:"#9d8fc0", marginTop:"12px", fontSize:"13px" }}>{t("در حال غواصی در اعماق روح...","Diving into the depths of your soul...")}</p>
                    </div>
                  )}
                  {aiText&&(
                    <div>
                      <div style={{ whiteSpace:"pre-wrap", lineHeight:"2", fontSize:"13px", color:"#c8b8e8" }}>{aiText}</div>
                      <button onClick={getAI} style={{ marginTop:"14px", padding:"7px 14px", background:"transparent", border:"1px solid #ffffff22", borderRadius:"8px", color:"#9d8fc0", cursor:"pointer", fontSize:"12px" }}>🔄 {t("تفسیر مجدد","Re-read")}</button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        <p style={{ textAlign:"center", color:"#ffffff22", fontSize:"11px", marginTop:"32px" }}>🐉 Celestial Insight · Karma & Soul ✦</p>
      </div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@400;600&display=swap');
        * { box-sizing: border-box; }
        input:focus { border-color: #6d28d9 !important; }
        @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        ::-webkit-scrollbar{width:4px;height:4px}
        ::-webkit-scrollbar-thumb{background:#ffffff22;border-radius:4px}
      `}</style>
    </div>
  );
}
