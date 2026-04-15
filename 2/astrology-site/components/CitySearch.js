"use client";
import { useState, useRef } from "react";
import { searchCities } from "../lib/astro";

export default function CitySearch({ value, onChange, lang, inputStyle, labelStyle }) {
  const [query, setQuery] = useState(value?.display || "");
  const [suggestions, setSuggestions] = useState([]);
  const [searching, setSearching] = useState(false);
  const debounce = useRef(null);
  const t = (fa, en) => lang === "fa" ? fa : en;

  function handleInput(val) {
    setQuery(val);
    clearTimeout(debounce.current);
    if (val.length < 2) { setSuggestions([]); return; }
    setSearching(true);
    debounce.current = setTimeout(async () => {
      const results = await searchCities(val);
      setSuggestions(results);
      setSearching(false);
    }, 400);
  }

  function select(c) {
    onChange(c);
    setQuery(c.display);
    setSuggestions([]);
  }

  return (
    <div style={{ position: "relative" }}>
      <label style={labelStyle}>
        {t("شهر تولد", "Birth City")}
        {searching && <span style={{ color: "#9d8fc0", fontSize: "10px", margin: "0 4px" }}>...</span>}
        {value?.lat && !searching && <span style={{ color: "#4CAF50", fontSize: "10px", margin: "0 4px" }}>✓</span>}
      </label>
      <input
        style={inputStyle} value={query}
        onChange={e => handleInput(e.target.value)}
        placeholder={t("نام شهر را تایپ کنید...", "Type any city in the world...")}
        autoComplete="off"
      />
      {suggestions.length > 0 && (
        <div style={{
          position: "absolute", top: "100%", left: 0, right: 0, zIndex: 200,
          background: "#1a1030", border: "1px solid #7c3aed55",
          borderRadius: "8px", marginTop: "2px", overflow: "hidden",
          boxShadow: "0 8px 24px #00000099"
        }}>
          {suggestions.map((c, i) => (
            <div key={i} onClick={() => select(c)} style={{
              padding: "9px 14px", cursor: "pointer", fontSize: "13px", color: "#c8b8e8",
              borderBottom: i < suggestions.length - 1 ? "1px solid #ffffff11" : "none",
              display: "flex", justifyContent: "space-between", alignItems: "center"
            }}
              onMouseEnter={e => e.currentTarget.style.background = "#7c3aed22"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >
              <span>📍 {c.display}</span>
              <span style={{ color: "#7a6d90", fontSize: "10px" }}>{c.lat.toFixed(1)}°, {c.lon.toFixed(1)}°</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
