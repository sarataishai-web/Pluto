"use client";
import { useState } from "react";
import { PLANETS, PLANETS_FA, PLANET_SYMBOLS, SIGNS, SIGNS_FA, ASPECT_SYMBOLS, getSign, getPlanetHouse } from "../lib/astro";

export default function AIPanel({ chart, chart2, chartType, lang }) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const t = (fa, en) => lang === "fa" ? fa : en;

  async function interpret() {
    setLoading(true); setText("");
    const pDesc = Object.keys(chart.planets).map((p, i) => {
      const idx = PLANETS.indexOf(p), lon = chart.planets[p];
      return `${p}(${PLANET_SYMBOLS[idx]||p}) in ${SIGNS[getSign(lon)]}/${SIGNS_FA[getSign(lon)]} H${getPlanetHouse(lon, chart.houses)}`;
    }).join(", ");
    const aspDesc = (chart.aspects || []).slice(0, 10).map(a => `${a.p1}${ASPECT_SYMBOLS[a.type]}${a.p2}(${a.orb}°)`).join(", ");
    const p2Desc = chart2 ? "\nPerson 2: " + Object.keys(chart2.planets).map(p => `${p} in ${SIGNS[getSign(chart2.planets[p])]} H${getPlanetHouse(chart2.planets[p], chart2.houses)}`).join(", ") : "";

    const chartNames = { natal:"Natal",transit:"Transit",solar:"Solar Return",lunar:"Lunar Return",progression:"Progression",synastry:"Synastry",composite:"Composite",draconic:"Draconic",heliocentric:"Heliocentric",d9:"D9 Navamsa" };

    const prompt = lang === "fa"
      ? `تو یک متخصص اختربینی حرفه‌ای هستی. چارت ${chartNames[chartType]||chartType} زیر را به فارسی تحلیل کن:\n\nسیاره‌ها: ${pDesc}\nاسپکت‌ها: ${aspDesc}${p2Desc}\n\nتفسیر را در بخش‌های زیر بنویس:\n1. تفسیر کلی این چارت\n2. نقاط قوت\n3. چالش‌ها\n4. توصیه‌ها`
      : `You are an expert astrologer. Analyze this ${chartNames[chartType]||chartType} chart:\n\nPlanets: ${pDesc}\nAspects: ${aspDesc}${p2Desc}\n\nProvide interpretation:\n1. Overall reading\n2. Strengths\n3. Challenges\n4. Recommendations`;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, messages: [{ role: "user", content: prompt }] })
      });
      const data = await res.json();
      setText(data.content?.map(b => b.text || "").join("") || t("خطا", "Error"));
    } catch { setText(t("خطا در اتصال", "Connection error")); }
    setLoading(false);
  }

  return (
    <div>
      {!text && !loading && (
        <div style={{ textAlign: "center", padding: "24px" }}>
          <div style={{ fontSize: "40px", marginBottom: "12px" }}>🔮</div>
          <p style={{ color: "#9d8fc0", marginBottom: "16px", fontSize: "13px" }}>
            {t("تفسیر هوش مصنوعی این چارت را دریافت کنید", "Get AI-powered interpretation of this chart")}
          </p>
          <button onClick={interpret} style={{ padding: "11px 24px", background: "linear-gradient(135deg,#9333ea,#7c3aed)", border: "none", borderRadius: "10px", color: "#fff", fontSize: "14px", fontWeight: "600", cursor: "pointer" }}>
            {t("✨ دریافت تفسیر", "✨ Get Interpretation")}
          </button>
        </div>
      )}
      {loading && (
        <div style={{ textAlign: "center", padding: "40px" }}>
          <div style={{ fontSize: "32px", animation: "spin 2s linear infinite", display: "inline-block" }}>☽</div>
          <p style={{ color: "#9d8fc0", marginTop: "12px", fontSize: "13px" }}>{t("در حال تحلیل...", "Reading the stars...")}</p>
        </div>
      )}
      {text && (
        <div>
          <div style={{ whiteSpace: "pre-wrap", lineHeight: "1.9", fontSize: "13px", color: "#c8b8e8" }}>{text}</div>
          <button onClick={interpret} style={{ marginTop: "14px", padding: "7px 14px", background: "transparent", border: "1px solid #ffffff22", borderRadius: "8px", color: "#9d8fc0", cursor: "pointer", fontSize: "12px" }}>
            {t("🔄 تفسیر مجدد", "🔄 Re-read")}
          </button>
        </div>
      )}
    </div>
  );
}
