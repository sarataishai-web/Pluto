"use client";
import { PLANETS, PLANETS_FA, PLANET_SYMBOLS, PLANET_COLORS, SIGNS, SIGNS_FA, SIGN_COLORS, SIGN_SYMBOLS, HOUSE_MEANINGS, getSign, getDegInSign, formatDeg, getPlanetHouse } from "../lib/astro";

export default function PlanetTable({ chart, lang }) {
  const t = (fa, en) => lang === "fa" ? fa : en;
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: "6px", marginBottom: "16px" }}>
        {PLANETS.map((p, i) => {
          if (!chart.planets[p]) return null;
          const lon = chart.planets[p], sign = getSign(lon), deg = getDegInSign(lon);
          const house = getPlanetHouse(lon, chart.houses);
          return (
            <div key={p} style={{ background: "#ffffff08", borderRadius: "8px", padding: "8px 10px", border: `1px solid ${PLANET_COLORS[i]}22`, display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ color: PLANET_COLORS[i], fontSize: "18px", width: "22px", textAlign: "center" }}>{PLANET_SYMBOLS[i]}</span>
              <div style={{ flex: 1 }}>
                <div style={{ color: "#e8e0f0", fontSize: "12px", fontWeight: "600" }}>{t(PLANETS_FA[i], p)}</div>
                <div style={{ color: SIGN_COLORS[sign], fontSize: "11px" }}>
                  {SIGN_SYMBOLS[sign]} {t(SIGNS_FA[sign], SIGNS[sign])} {formatDeg(deg)}
                </div>
              </div>
              <span style={{ color: "#7a6d90", fontSize: "10px" }}>H{house}</span>
            </div>
          );
        })}
      </div>

      <p style={{ color: "#9d8fc0", fontSize: "11px", margin: "0 0 8px" }}>{t("خانه‌ها", "Houses")}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: "6px" }}>
        {chart.houses.map((lon, i) => {
          const sign = getSign(lon), deg = getDegInSign(lon);
          return (
            <div key={i} style={{ background: "#ffffff08", borderRadius: "8px", padding: "8px 10px", border: `1px solid ${SIGN_COLORS[sign]}22` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: "#9d8fc0", fontSize: "11px" }}>{t(`خانه ${i+1}`, `House ${i+1}`)}</span>
                <span style={{ color: SIGN_COLORS[sign], fontSize: "14px" }}>{SIGN_SYMBOLS[sign]}</span>
              </div>
              <div style={{ color: "#e8e0f0", fontSize: "11px" }}>{t(SIGNS_FA[sign], SIGNS[sign])} {formatDeg(deg)}</div>
              <div style={{ color: "#7a6d90", fontSize: "10px", marginTop: "2px" }}>{HOUSE_MEANINGS[i+1]?.[lang === "fa" ? "fa" : "en"]}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
