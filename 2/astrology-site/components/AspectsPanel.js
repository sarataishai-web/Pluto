"use client";
import { PLANETS, PLANETS_FA, PLANET_SYMBOLS, PLANET_COLORS, ASPECT_COLORS, ASPECT_SYMBOLS, ASPECT_FA } from "../lib/astro";

export default function AspectsPanel({ aspects, lang }) {
  const t = (fa, en) => lang === "fa" ? fa : en;
  if (!aspects || aspects.length === 0) return <p style={{ color: "#7a6d90", textAlign: "center" }}>{t("اسپکتی یافت نشد", "No aspects found")}</p>;

  return (
    <div style={{ display: "grid", gap: "5px" }}>
      {aspects.map((asp, idx) => {
        const p1i = PLANETS.indexOf(asp.p1), p2i = PLANETS.indexOf(asp.p2);
        const color = ASPECT_COLORS[asp.type] || "#ffffff";
        return (
          <div key={idx} style={{ display: "flex", alignItems: "center", gap: "8px", background: "#ffffff08", borderRadius: "8px", padding: "7px 10px", border: `1px solid ${color}22` }}>
            <span style={{ color: PLANET_COLORS[p1i] || "#fff", fontSize: "16px" }}>{PLANET_SYMBOLS[p1i] || asp.p1[0]}</span>
            <span style={{ color: "#9d8fc0", fontSize: "10px", minWidth: "48px" }}>{t(PLANETS_FA[p1i] || asp.p1, asp.p1)}</span>
            <span style={{ color, fontSize: "16px", flex: 1, textAlign: "center" }}>{ASPECT_SYMBOLS[asp.type]}</span>
            <span style={{ color: "#9d8fc0", fontSize: "10px", minWidth: "48px", textAlign: "right" }}>{t(PLANETS_FA[p2i] || asp.p2, asp.p2)}</span>
            <span style={{ color: PLANET_COLORS[p2i] || "#fff", fontSize: "16px" }}>{PLANET_SYMBOLS[p2i] || asp.p2[0]}</span>
            <div style={{ minWidth: "80px", textAlign: "end" }}>
              <div style={{ color, fontSize: "11px", fontWeight: "600" }}>{t(ASPECT_FA[asp.type] || asp.type, asp.type)}</div>
              <div style={{ color: "#7a6d90", fontSize: "10px" }}>{asp.orb}°</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
