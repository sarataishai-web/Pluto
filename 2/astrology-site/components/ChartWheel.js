"use client";
import { useEffect, useRef } from "react";
import { SIGN_COLORS, SIGN_SYMBOLS, PLANET_COLORS, PLANET_SYMBOLS, PLANETS, ASPECT_COLORS, ASPECT_SYMBOLS, getAspects, getCrossAspects } from "../lib/astro";

export default function ChartWheel({ chart, chart2, size = 320, label, label2 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!chart || !canvasRef.current) return;
    drawChart(canvasRef.current, chart, chart2, size, label, label2);
  }, [chart, chart2, size, label, label2]);

  return <canvas ref={canvasRef} width={size} height={size} style={{ borderRadius: "50%", display: "block" }} />;
}

function drawChart(canvas, chart, chart2, size, label, label2) {
  const ctx = canvas.getContext("2d");
  const cx = size / 2, cy = size / 2;
  const R = size / 2 - 10;
  ctx.clearRect(0, 0, size, size);

  // bg
  ctx.fillStyle = "#0a0a1a";
  ctx.fillRect(0, 0, size, size);

  const rOuter = R, rInner = R * 0.72, rHouse = R * 0.68, rPlanet = R * 0.52;
  const asc = chart.houses[0];

  // Sign segments
  for (let i = 0; i < 12; i++) {
    const sa = ((i * 30 - asc - 90) * Math.PI) / 180;
    const ea = (((i + 1) * 30 - asc - 90) * Math.PI) / 180;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, rOuter, sa, ea); ctx.closePath();
    ctx.fillStyle = SIGN_COLORS[i] + "22"; ctx.fill();
    ctx.strokeStyle = SIGN_COLORS[i] + "66"; ctx.lineWidth = 0.5; ctx.stroke();
    const ma = ((i * 30 + 15 - asc - 90) * Math.PI) / 180;
    ctx.fillStyle = SIGN_COLORS[i];
    ctx.font = `${size * 0.038}px serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(SIGN_SYMBOLS[i], cx + (rOuter - size * 0.044) * Math.cos(ma), cy + (rOuter - size * 0.044) * Math.sin(ma));
  }

  // Inner ring
  ctx.beginPath(); ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
  ctx.strokeStyle = "#ffffff33"; ctx.lineWidth = 1; ctx.stroke();

  // House lines
  for (let i = 0; i < 12; i++) {
    const angle = ((chart.houses[i] - asc - 90) * Math.PI) / 180;
    ctx.beginPath();
    ctx.moveTo(cx + rHouse * Math.cos(angle), cy + rHouse * Math.sin(angle));
    ctx.lineTo(cx + R * 0.18 * Math.cos(angle), cy + R * 0.18 * Math.sin(angle));
    ctx.strokeStyle = i % 3 === 0 ? "#ffffff88" : "#ffffff33";
    ctx.lineWidth = i % 3 === 0 ? 1.5 : 0.5; ctx.stroke();
    const ma2 = ((chart.houses[i] + 15 - asc - 90) * Math.PI) / 180;
    ctx.fillStyle = "#ffffff55"; ctx.font = `${size * 0.028}px sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(i + 1, cx + (rHouse - size * 0.03) * Math.cos(ma2), cy + (rHouse - size * 0.03) * Math.sin(ma2));
  }

  // Aspects
  const aspects = chart2 ? getCrossAspects(chart.planets, chart2.planets) : getAspects(chart.planets);
  for (const asp of aspects) {
    const planets1 = chart.planets, planets2 = chart2 ? chart2.planets : chart.planets;
    if (planets1[asp.p1] === undefined || planets2[asp.p2] === undefined) continue;
    const a1 = ((planets1[asp.p1] - asc - 90) * Math.PI) / 180;
    const a2 = ((planets2[asp.p2] - asc - 90) * Math.PI) / 180;
    ctx.beginPath();
    ctx.moveTo(cx + rPlanet * Math.cos(a1), cy + rPlanet * Math.sin(a1));
    ctx.lineTo(cx + rPlanet * Math.cos(a2), cy + rPlanet * Math.sin(a2));
    ctx.strokeStyle = (ASPECT_COLORS[asp.type] || "#ffffff") + "44";
    ctx.lineWidth = 0.7; ctx.stroke();
  }

  // Draw planets from both charts
  const allSets = chart2
    ? [{ planets: chart.planets, color: "#d4bfff", r: rPlanet }, { planets: chart2.planets, color: "#ffb347", r: rPlanet * 0.78 }]
    : [{ planets: chart.planets, color: null, r: rPlanet }];

  for (const { planets, color: overrideColor, r } of allSets) {
    for (const pName of Object.keys(planets)) {
      const angle = ((planets[pName] - asc - 90) * Math.PI) / 180;
      const px = cx + r * Math.cos(angle), py = cy + r * Math.sin(angle);
      const pIdx = PLANETS.indexOf(pName);
      const color = overrideColor || (pIdx >= 0 ? PLANET_COLORS[pIdx] : "#ffffff");
      const symbol = pIdx >= 0 ? PLANET_SYMBOLS[pIdx] : pName[0];
      ctx.beginPath(); ctx.arc(px, py, size * 0.022, 0, Math.PI * 2);
      ctx.fillStyle = color + "cc"; ctx.fill();
      ctx.strokeStyle = color; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.font = `bold ${size * 0.031}px serif`;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(symbol, px, py);
    }
  }

  // Center
  ctx.beginPath(); ctx.arc(cx, cy, R * 0.18, 0, Math.PI * 2);
  ctx.fillStyle = "#0a0a1a"; ctx.fill();
  ctx.strokeStyle = "#ffffff22"; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = "#ffffff22"; ctx.font = `${size * 0.06}px serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("★", cx, cy);
}
