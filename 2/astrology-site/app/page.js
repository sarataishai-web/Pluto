"use client";
import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import BirthForm from "../components/BirthForm";
import PlanetTable from "../components/PlanetTable";
import AspectsPanel from "../components/AspectsPanel";
import AIPanel from "../components/AIPanel";
import {
  calcPlanets, getHouses, getAspects, getCrossAspects,
  calcSolarReturn, calcLunarReturn, calcProgression,
  calcComposite, calcDraconic, calcHeliocentric, calcD9,
  SIGNS, SIGNS_FA, SIGN_COLORS, SIGN_SYMBOLS,
  PLANETS, PLANETS_FA, PLANET_SYMBOLS, PLANET_COLORS,
  getSign, getDegInSign, formatDeg, getPlanetHouse
} from "../lib/astro";
import { PLANET_IN_SIGN, PLANET_IN_HOUSE, ASPECTS_CLASSICAL, LIFE_TIMELINE_PERIODS, RELOCATION_CITIES } from "../lib/classicalDB";

const ChartWheel = dynamic(() => import("../components/ChartWheel"), { ssr: false });

const CHART_TYPES = [
  { id:"natal",        fa:"نواتال",         en:"Natal",         icon:"☉" },
  { id:"transit",      fa:"ترنزیت",         en:"Transit",       icon:"☿" },
  { id:"solar",        fa:"سولار ریترن",    en:"Solar Return",  icon:"☀" },
  { id:"lunar",        fa:"لونار ریترن",    en:"Lunar Return",  icon:"☽" },
  { id:"progression",  fa:"پروگرسیون",      en:"Progression",   icon:"⚷" },
  { id:"synastry",     fa:"سینستری",        en:"Synastry",      icon:"♥" },
  { id:"composite",    fa:"کامپوزیت",       en:"Composite",     icon:"⊕" },
  { id:"draconic",     fa:"دراکونیک",       en:"Draconic",      icon:"🐉" },
  { id:"heliocentric", fa:"هلیوسنتریک",    en:"Heliocentric",  icon:"🌞" },
  { id:"d9",           fa:"نوامسا D9",      en:"D9 Navamsa",    icon:"◈" },
  { id:"relocation",   fa:"ریلوکیشن",       en:"Relocation",    icon:"🌍" },
];

const PANELS = [
  { id:"chart",     fa:"چارت",        en:"Chart" },
  { id:"planets",   fa:"سیاره‌ها",    en:"Planets" },
  { id:"aspects",   fa:"اسپکت‌ها",   en:"Aspects" },
  { id:"classical", fa:"تفسیر کلاسیک",en:"Classical" },
  { id:"timeline",  fa:"تایم‌لاین",   en:"Timeline" },
  { id:"ai",        fa:"تفسیر AI",    en:"AI Reading" },
];

const DEF_FORM  = { name:"", year:"1990", month:"06", day:"15", hour:"12", minute:"00", city:null };
const DEF_FORM2 = { name:"", year:"1992", month:"03", day:"20", hour:"12", minute:"00", city:null };

// Styles — light purple theme
const IS = { background:"#1e1535", border:"1px solid #4a3570", borderRadius:"8px", color:"#e2d9f3", padding:"8px 12px", fontSize:"13px", outline:"none", width:"100%", boxSizing:"border-box" };
const LS = { color:"#9d8fc0", fontSize:"11px", marginBottom:"4px", display:"block" };

function Card({ color="#7c3aed", children, style={} }) {
  return <div style={{ background:"#ffffff0a", borderRadius:"12px", padding:"14px", border:`1px solid ${color}44`, marginBottom:"10px", ...style }}>{children}</div>;
}
function SectionTitle({ color="#a78bfa", children }) {
  return <div style={{ color, fontSize:"12px", fontWeight:"700", marginBottom:"8px", borderBottom:`1px solid ${color}33`, paddingBottom:"6px" }}>{children}</div>;
}

export default function Home() {
  const [lang, setLang]       = useState("fa");
  const [chartType, setChartType] = useState("natal");
  const [panel, setPanel]     = useState("chart");
  const [form, setForm]       = useState(DEF_FORM);
  const [form2, setForm2]     = useState(DEF_FORM2);
  const [progAge, setProgAge] = useState("30");
  const [result, setResult]   = useState(null);
  const [result2, setResult2] = useState(null);
  const [error, setError]     = useState("");
  const t = (fa,en) => lang==="fa"?fa:en;
  const ct = CHART_TYPES.find(c=>c.id===chartType);
  const needsSecond = ["synastry","composite"].includes(chartType);

  function validate(f) {
    if (!f.city) return t("شهر تولد را انتخاب کنید","Select birth city");
    if (!f.year||!f.month||!f.day) return t("تاریخ تولد را کامل وارد کنید","Enter full birth date");
    return null;
  }

  function buildNatal(f) {
    const hourDecimal = parseFloat(f.hour||12) + parseFloat(f.minute||0)/60;
    const planets = calcPlanets(+f.year,+f.month,+f.day, hourDecimal, f.city.lat, f.city.lon);
    const houses  = getHouses(planets.Ascendant);
    return { planets, houses, aspects:getAspects(planets), name:f.name };
  }

  function calculate() {
    setError("");
    const err = validate(form); if (err){setError(err);return;}
    try {
      const natal = buildNatal(form);
      if (chartType==="natal") { setResult(natal); setResult2(null); }
      else if (chartType==="transit") {
        const now = new Date();
        const tr = calcPlanets(now.getFullYear(),now.getMonth()+1,now.getDate(),now.getHours()+now.getMinutes()/60,form.city.lat,form.city.lon);
        setResult({...natal, label:t("نواتال","Natal")});
        setResult2({planets:tr, houses:getHouses(tr.Ascendant), aspects:getCrossAspects(natal.planets,tr), name:t("ترنزیت","Transits")});
      } else if (chartType==="solar") {
        const sr = calcSolarReturn(natal.planets.Sun,+form.year,new Date().getFullYear(),form.city.lat,form.city.lon);
        if(!sr){setError(t("خطا","Error"));return;}
        setResult({...sr, aspects:getAspects(sr.planets), name:t("سولار ریترن","Solar Return")}); setResult2(null);
      } else if (chartType==="lunar") {
        const now=new Date();
        const lr=calcLunarReturn(natal.planets.Moon,now.getFullYear(),now.getMonth()+1,now.getDate(),form.city.lat,form.city.lon);
        if(!lr){setError(t("خطا","Error"));return;}
        setResult({...lr, aspects:getAspects(lr.planets), name:t("لونار ریترن","Lunar Return")}); setResult2(null);
      } else if (chartType==="progression") {
        const prog=calcProgression(+form.year,+form.month,+form.day,+form.hour,parseInt(progAge)||30,form.city.lat,form.city.lon);
        setResult({...prog, aspects:getAspects(prog.planets), name:t(`پروگرسیون سن ${progAge}`,`Progression Age ${progAge}`)}); setResult2(null);
      } else if (chartType==="synastry") {
        const e2=validate(form2); if(e2){setError(e2);return;}
        const natal2=buildNatal(form2);
        setResult({...natal, label:form.name||t("نفر اول","Person 1")});
        setResult2({...natal2, aspects:getCrossAspects(natal.planets,natal2.planets), label:form2.name||t("نفر دوم","Person 2")});
      } else if (chartType==="composite") {
        const e2=validate(form2); if(e2){setError(e2);return;}
        const natal2=buildNatal(form2);
        const comp=calcComposite(natal.planets,natal2.planets);
        setResult({...comp, aspects:getAspects(comp.planets), name:t("کامپوزیت","Composite")}); setResult2(null);
      } else if (chartType==="draconic") {
        const drac=calcDraconic(natal.planets);
        setResult({...drac, aspects:getAspects(drac.planets), name:t("دراکونیک","Draconic")}); setResult2(null);
      } else if (chartType==="heliocentric") {
        const helio=calcHeliocentric(+form.year,+form.month,+form.day,+form.hour);
        setResult({...helio, aspects:getAspects(helio.planets), name:t("هلیوسنتریک","Heliocentric")}); setResult2(null);
      } else if (chartType==="d9") {
        const d9=calcD9(natal.planets);
        setResult({...d9, aspects:getAspects(d9.planets), name:t("نوامسا D9","D9 Navamsa")}); setResult2(null);
      } else if (chartType==="relocation") {
        setResult({...natal, name:t("ریلوکیشن","Relocation")}); setResult2(null);
      }
      setPanel("chart");
    } catch(e){ setError(e.message); }
  }

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(135deg,#0d0821 0%,#130f2b 50%,#0d1525 100%)", color:"#e2d9f3", fontFamily:lang==="fa"?"'Vazirmatn','Segoe UI',sans-serif":"'Crimson Pro',Georgia,serif", direction:lang==="fa"?"rtl":"ltr" }}>
      <div style={{ position:"fixed",inset:0,zIndex:0,background:"radial-gradient(ellipse at 20% 30%,#3b1d7a18 0%,transparent 55%),radial-gradient(ellipse at 80% 70%,#1a3a6a18 0%,transparent 55%)",pointerEvents:"none" }}/>

      <div style={{ position:"relative",zIndex:1,maxWidth:"980px",margin:"0 auto",padding:"24px 16px" }}>

        {/* Header */}
        <div style={{ textAlign:"center",marginBottom:"28px" }}>
          <div style={{ fontSize:"28px",marginBottom:"6px",letterSpacing:"8px" }}>✦ ☽ ✦</div>
          <h1 style={{ margin:0,fontSize:"24px",fontWeight:"800",letterSpacing:"3px",background:"linear-gradient(135deg,#c4a8ff,#89b4ff)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>
            {t("اختربینی هوشمند","Celestial Insight")}
          </h1>
          <p style={{ margin:"6px 0 0",fontSize:"12px",color:"#8b7ab8" }}>
            {t("۱۱ نوع چارت · تفسیر کلاسیک · هوش مصنوعی","11 Chart Types · Classical · AI-Powered")}
          </p>
          <div style={{ marginTop:"12px",display:"flex",justifyContent:"center",gap:"10px",flexWrap:"wrap" }}>
            <a href="/karma" style={{ display:"inline-block",padding:"6px 16px",background:"linear-gradient(135deg,#4c1d95,#2d1b6e)",borderRadius:"20px",color:"#c4a8ff",textDecoration:"none",fontSize:"11px",border:"1px solid #7c3aed55" }}>
              🐉 {t("کارما و روح","Karma & Soul")}
            </a>
            <button onClick={()=>setLang(l=>l==="fa"?"en":"fa")} style={{ padding:"6px 14px",borderRadius:"20px",border:"1px solid #4a3570",background:"transparent",color:"#9d8fc0",cursor:"pointer",fontSize:"11px" }}>
              {lang==="fa"?"EN":"فا"}
            </button>
          </div>
        </div>

        {/* Chart Type Grid */}
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(120px,1fr))",gap:"6px",marginBottom:"20px" }}>
          {CHART_TYPES.map(c=>(
            <button key={c.id} onClick={()=>{setChartType(c.id);setResult(null);setResult2(null);}} style={{
              padding:"10px 6px",borderRadius:"10px",border:"1px solid",
              borderColor:chartType===c.id?"#a78bfa":"#2d2050",
              background:chartType===c.id?"#a78bfa18":"#1a1235",
              color:chartType===c.id?"#c4a8ff":"#8b7ab8",
              cursor:"pointer",textAlign:"center",transition:"all 0.2s",fontSize:"11px"
            }}>
              <div style={{ fontSize:"16px",marginBottom:"2px" }}>{c.icon}</div>
              <div style={{ fontWeight:"600" }}>{t(c.fa,c.en)}</div>
            </button>
          ))}
        </div>

        {/* Form */}
        <div style={{ background:"#1a1235",borderRadius:"16px",padding:"20px",border:"1px solid #2d2050",marginBottom:"16px" }}>
          <BirthForm form={form} setForm={setForm} lang={lang} label={needsSecond?t("نفر اول","Person 1"):t("اطلاعات تولد","Birth Info")} inputStyle={IS} labelStyle={LS} />
          {needsSecond && (
            <div style={{ marginTop:"16px",paddingTop:"16px",borderTop:"1px solid #2d2050" }}>
              <BirthForm form={form2} setForm={setForm2} lang={lang} label={t("نفر دوم","Person 2")} inputStyle={IS} labelStyle={LS} />
            </div>
          )}
          {chartType==="progression" && (
            <div style={{ marginTop:"10px" }}>
              <label style={LS}>{t("سن مورد نظر","Target Age")}</label>
              <input style={{...IS,width:"100px",textAlign:"center"}} type="number" value={progAge} onChange={e=>setProgAge(e.target.value)} min="1" max="100" />
            </div>
          )}
          {error && <p style={{ color:"#f87171",fontSize:"12px",margin:"8px 0 0" }}>{error}</p>}
          <button onClick={calculate} style={{ marginTop:"16px",width:"100%",padding:"13px",background:"linear-gradient(135deg,#7c3aed,#4f46e5)",border:"none",borderRadius:"10px",color:"#fff",fontSize:"14px",fontWeight:"700",cursor:"pointer",letterSpacing:"1px",boxShadow:"0 4px 20px #7c3aed44" }}>
            {ct?.icon} {t(`محاسبه ${ct?.fa}`,`Calculate ${ct?.en}`)}
          </button>
        </div>

        {/* Results */}
        {result && (
          <div style={{ background:"#1a1235",borderRadius:"16px",border:"1px solid #2d2050",overflow:"hidden" }}>

            {/* Panel tabs */}
            <div style={{ display:"flex",borderBottom:"1px solid #2d2050",overflowX:"auto",background:"#150f2a" }}>
              {PANELS.map(p=>(
                <button key={p.id} onClick={()=>setPanel(p.id)} style={{
                  flex:"0 0 auto",padding:"12px 14px",border:"none",
                  background:panel===p.id?"#a78bfa18":"transparent",
                  borderBottom:panel===p.id?"2px solid #a78bfa":"2px solid transparent",
                  color:panel===p.id?"#c4a8ff":"#8b7ab8",
                  cursor:"pointer",fontSize:"11px",whiteSpace:"nowrap",fontWeight:panel===p.id?"700":"400"
                }}>{t(p.fa,p.en)}</button>
              ))}
            </div>

            <div style={{ padding:"20px" }}>

              {/* CHART */}
              {panel==="chart" && (
                <div style={{ display:"flex",gap:"20px",flexWrap:"wrap",justifyContent:"center" }}>
                  <div style={{ textAlign:"center" }}>
                    {result.label&&<p style={{ color:"#c4a8ff",fontSize:"13px",margin:"0 0 8px",fontWeight:"600" }}>{result.label}</p>}
                    <ChartWheel chart={result} chart2={result2} size={320} />
                  </div>
                  {result2&&(
                    <div style={{ textAlign:"center" }}>
                      <p style={{ color:"#fbbf24",fontSize:"13px",margin:"0 0 8px",fontWeight:"600" }}>{result2.label||result2.name}</p>
                      <ChartWheel chart={result2} size={320} />
                    </div>
                  )}
                </div>
              )}

              {/* PLANETS */}
              {panel==="planets" && <PlanetTable chart={result} lang={lang} />}

              {/* ASPECTS */}
              {panel==="aspects" && <AspectsPanel aspects={result2?.aspects||result.aspects} lang={lang} />}

              {/* CLASSICAL INTERPRETATION */}
              {panel==="classical" && (
                <ClassicalPanel result={result} chartType={chartType} lang={lang} />
              )}

              {/* TIMELINE */}
              {panel==="timeline" && (
                <TimelinePanel form={form} lang={lang} />
              )}

              {/* AI */}
              {panel==="ai" && (
                <AIPanel chart={result} chart2={result2} chartType={chartType} lang={lang} />
              )}
            </div>
          </div>
        )}

        {/* Bottom links */}
        <div style={{ textAlign:"center",marginTop:"28px" }}>
          <a href="/karma" style={{ display:"inline-block",padding:"12px 28px",background:"linear-gradient(135deg,#4c1d95,#2d1b6e)",borderRadius:"12px",color:"#c4a8ff",textDecoration:"none",fontSize:"13px",fontWeight:"600",border:"1px solid #7c3aed44",boxShadow:"0 4px 20px #4c1d9533" }}>
            🐉 {t("کارما · روح · زندگی قبلی","Karma · Soul · Past Lives")} →
          </a>
          <p style={{ color:"#2d2050",fontSize:"11px",marginTop:"16px" }}>Celestial Insight ✦ {t("اختربینی هوشمند","AI Astrology")}</p>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@400;600&display=swap');
        * { box-sizing:border-box; }
        input:focus { border-color:#7c3aed !important; box-shadow:0 0 0 2px #7c3aed22; }
        input[type=number]::-webkit-inner-spin-button { opacity:0.3; }
        @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        ::-webkit-scrollbar{width:4px;height:4px}
        ::-webkit-scrollbar-thumb{background:#4a3570;border-radius:4px}
        button:hover { opacity:0.88; }
        a:hover { opacity:0.85; }
      `}</style>
    </div>
  );
}

// ─── Classical Interpretation Panel ──────────────────────────────────────────
function ClassicalPanel({ result, chartType, lang }) {
  const t = (fa,en) => lang==="fa"?fa:en;
  const { planets, houses } = result;

  // Build interpretations
  const planetInterps = PLANETS.map((p,i) => {
    if (!planets[p]) return null;
    const signIdx  = getSign(planets[p]);
    const signName = SIGNS[signIdx];
    const house    = getPlanetHouse(planets[p], houses);
    const signInterp = PLANET_IN_SIGN[p]?.[signName];
    const houseInterp = PLANET_IN_HOUSE[p]?.[house];
    if (!signInterp && !houseInterp) return null;
    return { planet:p, pIdx:i, signName, signIdx, house, signInterp, houseInterp };
  }).filter(Boolean);

  // Aspect interpretations
  const aspInterps = (result.aspects||[]).map(asp => {
    const key1 = `${asp.p1}-${asp.p2}`, key2 = `${asp.p2}-${asp.p1}`;
    const data = ASPECTS_CLASSICAL[key1]?.[asp.type] || ASPECTS_CLASSICAL[key2]?.[asp.type];
    if (!data) return null;
    return { ...asp, data };
  }).filter(Boolean);

  return (
    <div>
      <div style={{ color:"#a78bfa",fontSize:"12px",marginBottom:"14px",background:"#a78bfa11",borderRadius:"8px",padding:"10px 14px" }}>
        📖 {t("تفسیر کلاسیک بر اساس موقعیت سیاره‌ها در برج‌ها و خانه‌ها","Classical interpretation based on planet positions in signs and houses")}
      </div>

      {/* Planet in Sign + House */}
      {planetInterps.map((item,i) => (
        <div key={i} style={{ background:"#ffffff07",borderRadius:"12px",padding:"14px",marginBottom:"10px",border:`1px solid ${PLANET_COLORS[item.pIdx]}22` }}>
          <div style={{ display:"flex",alignItems:"center",gap:"8px",marginBottom:"10px" }}>
            <span style={{ color:PLANET_COLORS[item.pIdx],fontSize:"20px" }}>{PLANET_SYMBOLS[item.pIdx]}</span>
            <div>
              <span style={{ color:PLANET_COLORS[item.pIdx],fontWeight:"700",fontSize:"13px" }}>
                {t(PLANETS_FA[item.pIdx],item.planet)}
              </span>
              <span style={{ color:SIGN_COLORS[item.signIdx],fontSize:"12px",margin:"0 6px" }}>
                {SIGN_SYMBOLS[item.signIdx]} {lang==="fa"?SIGNS_FA[item.signIdx]:item.signName}
              </span>
              <span style={{ color:"#8b7ab8",fontSize:"11px" }}>• H{item.house}</span>
            </div>
          </div>
          {item.signInterp && (
            <div style={{ background:`${PLANET_COLORS[item.pIdx]}0d`,borderRadius:"8px",padding:"8px 10px",marginBottom:"6px" }}>
              <div style={{ color:"#9d8fc0",fontSize:"10px",marginBottom:"3px" }}>
                {SIGN_SYMBOLS[item.signIdx]} {t("در برج","In Sign")} {lang==="fa"?SIGNS_FA[item.signIdx]:item.signName}
              </div>
              <p style={{ color:"#d4c8f0",fontSize:"12px",lineHeight:"1.8",margin:0 }}>
                {lang==="fa"?item.signInterp.fa:item.signInterp.en}
              </p>
            </div>
          )}
          {item.houseInterp && (
            <div style={{ background:"#ffffff06",borderRadius:"8px",padding:"8px 10px" }}>
              <div style={{ color:"#9d8fc0",fontSize:"10px",marginBottom:"3px" }}>🏠 {t(`در خانه ${item.house}`,`In House ${item.house}`)}</div>
              <p style={{ color:"#d4c8f0",fontSize:"12px",lineHeight:"1.8",margin:0 }}>
                {lang==="fa"?item.houseInterp.fa:item.houseInterp.en}
              </p>
            </div>
          )}
        </div>
      ))}

      {/* Classical Aspects */}
      {aspInterps.length > 0 && (
        <div style={{ marginTop:"16px" }}>
          <SectionTitle color="#a78bfa">⚡ {t("تفسیر اسپکت‌های کلاسیک","Classical Aspect Interpretations")}</SectionTitle>
          {aspInterps.map((asp,i)=>{
            const p1i=PLANETS.indexOf(asp.p1), p2i=PLANETS.indexOf(asp.p2);
            const colors={conjunction:"#FFD700",sextile:"#4CAF50",square:"#f87171",trine:"#60d0f0",opposition:"#f472b6",quincunx:"#fb923c"};
            const c=colors[asp.type]||"#a78bfa";
            return (
              <div key={i} style={{ background:"#ffffff07",borderRadius:"10px",padding:"12px",marginBottom:"8px",border:`1px solid ${c}22` }}>
                <div style={{ display:"flex",alignItems:"center",gap:"6px",marginBottom:"6px" }}>
                  <span style={{ color:PLANET_COLORS[p1i]||"#fff",fontSize:"15px" }}>{PLANET_SYMBOLS[p1i]||asp.p1[0]}</span>
                  <span style={{ color:"#9d8fc0",fontSize:"10px" }}>{t(PLANETS_FA[p1i]||asp.p1,asp.p1)}</span>
                  <span style={{ color:c,fontSize:"14px",flex:1,textAlign:"center" }}>
                    {{conjunction:"☌",sextile:"✶",square:"□",trine:"△",opposition:"☍",quincunx:"⚻"}[asp.type]}
                  </span>
                  <span style={{ color:"#9d8fc0",fontSize:"10px" }}>{t(PLANETS_FA[p2i]||asp.p2,asp.p2)}</span>
                  <span style={{ color:PLANET_COLORS[p2i]||"#fff",fontSize:"15px" }}>{PLANET_SYMBOLS[p2i]||asp.p2[0]}</span>
                  <span style={{ color:c,fontSize:"10px",marginRight:"4px",marginLeft:"4px" }}>({asp.orb}°)</span>
                </div>
                <p style={{ color:"#d4c8f0",fontSize:"12px",lineHeight:"1.8",margin:0 }}>
                  {lang==="fa"?asp.data.fa:asp.data.en}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* Relocation */}
      {chartType==="relocation" && (
        <div style={{ marginTop:"16px" }}>
          <SectionTitle color="#34d399">🌍 {t("تحلیل ریلوکیشن — بهترین کشورها برای شما","Relocation Analysis — Best Countries For You")}</SectionTitle>
          <p style={{ color:"#8b7ab8",fontSize:"11px",marginBottom:"12px" }}>{t("بر اساس موقعیت سیاره‌های اصلی شما در هر شهر","Based on your key planet positions in each city")}</p>
          <div style={{ display:"grid",gap:"8px" }}>
            {RELOCATION_CITIES.map((city,i)=>(
              <div key={i} style={{ background:"#ffffff07",borderRadius:"10px",padding:"12px",border:"1px solid #2d2050" }}>
                <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"8px" }}>
                  <div>
                    <span style={{ color:"#c4a8ff",fontWeight:"700",fontSize:"13px" }}>📍 {t(city.fa,city.name)}</span>
                    <span style={{ color:"#8b7ab8",fontSize:"10px",margin:"0 8px" }}>{city.energy}</span>
                  </div>
                  <span style={{ color:"#8b7ab8",fontSize:"10px" }}>{city.lat.toFixed(1)}°, {city.lon.toFixed(1)}°</span>
                </div>
                <p style={{ color:"#d4c8f0",fontSize:"11px",margin:"0 0 8px" }}>
                  <strong style={{ color:"#a78bfa" }}>{t("ویژگی","Theme")}: </strong>
                  {t(city.theme_fa,city.theme_en)}
                </p>
                <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"6px" }}>
                  {[
                    { icon:"💕", label:t("عشق","Love"), val:t(city.love_fa,city.love_en) },
                    { icon:"💼", label:t("کار","Career"), val:t(city.career_fa,city.career_en) },
                    { icon:"💰", label:t("مال","Money"), val:t(city.money_fa,city.money_en) },
                  ].map((item,j)=>(
                    <div key={j} style={{ background:"#ffffff06",borderRadius:"6px",padding:"6px 8px" }}>
                      <div style={{ fontSize:"10px",color:"#8b7ab8",marginBottom:"2px" }}>{item.icon} {item.label}</div>
                      <div style={{ fontSize:"10px",color:"#c4a8ff",lineHeight:"1.4" }}>{item.val}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Life Timeline Panel ──────────────────────────────────────────────────────
function TimelinePanel({ form, lang }) {
  const t = (fa,en) => lang==="fa"?fa:en;
  const [activeTab, setActiveTab] = useState("all");
  const birthYear = parseInt(form.year)||1990;
  const currentAge = new Date().getFullYear()-birthYear;

  const tabs = [
    { id:"all",    fa:"همه",     en:"All",    icon:"⭐" },
    { id:"love",   fa:"عشقی",   en:"Love",   icon:"💕" },
    { id:"career", fa:"کاری",   en:"Career", icon:"💼" },
    { id:"money",  fa:"مالی",   en:"Money",  icon:"💰" },
  ];

  return (
    <div>
      <div style={{ display:"flex",gap:"6px",marginBottom:"16px",flexWrap:"wrap" }}>
        {tabs.map(tb=>(
          <button key={tb.id} onClick={()=>setActiveTab(tb.id)} style={{
            padding:"6px 14px",borderRadius:"20px",border:"1px solid",
            borderColor:activeTab===tb.id?"#a78bfa":"#2d2050",
            background:activeTab===tb.id?"#a78bfa22":"transparent",
            color:activeTab===tb.id?"#c4a8ff":"#8b7ab8",
            cursor:"pointer",fontSize:"11px"
          }}>{tb.icon} {t(tb.fa,tb.en)}</button>
        ))}
      </div>

      <div style={{ position:"relative" }}>
        <div style={{ position:"absolute",top:0,bottom:0,[lang==="fa"?"right":"left"]:"18px",width:"2px",background:"linear-gradient(to bottom,#7c3aed55,#a78bfa55,#7c3aed55)" }}/>
        {LIFE_TIMELINE_PERIODS.map((period,i)=>{
          const startAge = i===0?0:(LIFE_TIMELINE_PERIODS[i-1].title_en.match(/\d+/g)||[0,0])[1];
          const ages = (period.title_en.match(/\d+/g)||["0","0"]);
          const ageStart = parseInt(ages[0]||0), ageEnd = parseInt(ages[1]||100);
          const isPast = ageEnd < currentAge;
          const isCurrent = currentAge>=ageStart && currentAge<=ageEnd;
          const isUpcoming = ageStart > currentAge;
          const color = isCurrent?"#a78bfa":isPast?"#4a3570":"#6d5fa0";
          return (
            <div key={i} style={{ [lang==="fa"?"paddingRight":"paddingLeft"]:"44px",paddingBottom:"14px",position:"relative" }}>
              <div style={{ position:"absolute",[lang==="fa"?"right":"left"]:"11px",top:"8px",width:"14px",height:"14px",borderRadius:"50%",background:isCurrent?"#a78bfa":isPast?"#2d2050":"#4a3570",border:`2px solid ${isCurrent?"#c4a8ff":isPast?"#3d2e6e":"#6d5fa0"}`,boxShadow:isCurrent?"0 0 12px #a78bfa":"none" }}/>
              <div style={{ background:isCurrent?"#a78bfa15":"#ffffff06",borderRadius:"12px",padding:"12px 14px",border:`1px solid ${isCurrent?"#a78bfa44":"#2d2050"}`,opacity:isPast?0.5:1 }}>
                <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"6px" }}>
                  <span style={{ color:isCurrent?"#c4a8ff":"#d4c8f0",fontWeight:"700",fontSize:"13px" }}>
                    {t(period.title_fa,period.title_en)}
                  </span>
                  <span style={{ color:isCurrent?"#c4a8ff":"#8b7ab8",fontSize:"11px",background:isCurrent?"#a78bfa22":"#2d2050",padding:"2px 8px",borderRadius:"10px" }}>
                    {isCurrent?t("← الان","← NOW"):isPast?t("گذشته","Past"):t("آینده","Future")}
                  </span>
                </div>
                <p style={{ color:"#9d8fc0",fontSize:"11px",margin:"0 0 8px",lineHeight:"1.6" }}>
                  {t(period.theme_fa,period.theme_en)}
                </p>
                {(activeTab==="all"||activeTab==="love") && (
                  <div style={{ display:"flex",gap:"6px",alignItems:"baseline",marginBottom:"4px" }}>
                    <span style={{ fontSize:"12px" }}>💕</span>
                    <span style={{ color:"#f9a8d4",fontSize:"11px",lineHeight:"1.5" }}>{t(period.love_fa,period.love_en)}</span>
                  </div>
                )}
                {(activeTab==="all"||activeTab==="career") && (
                  <div style={{ display:"flex",gap:"6px",alignItems:"baseline",marginBottom:"4px" }}>
                    <span style={{ fontSize:"12px" }}>💼</span>
                    <span style={{ color:"#93c5fd",fontSize:"11px",lineHeight:"1.5" }}>{t(period.career_fa,period.career_en)}</span>
                  </div>
                )}
                {(activeTab==="all"||activeTab==="money") && (
                  <div style={{ display:"flex",gap:"6px",alignItems:"baseline" }}>
                    <span style={{ fontSize:"12px" }}>💰</span>
                    <span style={{ color:"#86efac",fontSize:"11px",lineHeight:"1.5" }}>{t(period.money_fa||period.career_fa,period.money_en||period.career_en)}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SectionTitle({ color="#a78bfa", children }) {
  return <div style={{ color,fontSize:"12px",fontWeight:"700",marginBottom:"8px",borderBottom:`1px solid ${color}33`,paddingBottom:"6px" }}>{children}</div>;
}
