// ─── Karma Calculation Engine ─────────────────────────────────────────────────
import { julianDay, calcPlanets, getSign, getHouses, getPlanetHouse } from "./astro";
import { SIGNS, SIGNS_FA } from "./astro";

// Calculate North Node (Mean Node)
export function calcNorthNode(year, month, day, hour) {
  const jd = julianDay(year, month, day, hour);
  const T = (jd - 2451545.0) / 36525;
  const northNode = ((125.0445 - 1934.1363 * T + 0.0020768 * T * T) % 360 + 360) % 360;
  const southNode = (northNode + 180) % 360;
  return { northNode, southNode };
}

// Calculate Chiron (approximate)
export function calcChiron(year, month, day, hour) {
  const jd = julianDay(year, month, day, hour);
  const T = (jd - 2451545.0) / 36525;
  // Chiron orbital period ~50.7 years
  const chiron = ((208.7 + 360 / 50.7 * T * 36525 / 365.25) % 360 + 360) % 360;
  return chiron;
}

// Get house 12 planets
export function getHouse12Planets(planets, houses) {
  const h12Planets = [];
  for (const [name, lon] of Object.entries(planets)) {
    if (getPlanetHouse(lon, houses) === 12) h12Planets.push({ name, lon });
  }
  return h12Planets;
}

// Get karmic aspects (Saturn, Chiron, Nodes)
export function getKarmicAspects(planets, northNode, chiron) {
  const allPlanets = { ...planets, NorthNode: northNode, Chiron: chiron };
  const karmicPairs = [
    ["Saturn", "NorthNode"], ["Saturn", "Chiron"], ["Pluto", "NorthNode"],
    ["Neptune", "NorthNode"], ["Uranus", "NorthNode"], ["Saturn", "Moon"],
    ["Pluto", "Chiron"], ["Neptune", "Chiron"]
  ];
  const aspects = [];
  const angleTypes = { conjunction: 0, opposition: 180, square: 90, trine: 120, sextile: 60 };
  for (const [p1, p2] of karmicPairs) {
    if (allPlanets[p1] === undefined || allPlanets[p2] === undefined) continue;
    const diff = Math.abs(allPlanets[p1] - allPlanets[p2]);
    const angle = Math.min(diff, 360 - diff);
    for (const [type, target] of Object.entries(angleTypes)) {
      if (Math.abs(angle - target) <= 8) {
        aspects.push({ p1, p2, type, orb: Math.abs(angle - target).toFixed(1) });
      }
    }
  }
  return aspects;
}

// Calculate soul age milestone timeline
export function getSoulTimeline(birthYear, birthMonth, birthDay, birthHour, lat, lon) {
  const milestones = [];
  const now = new Date();
  const currentAge = now.getFullYear() - birthYear;

  // Saturn returns (~27-29, ~56-58)
  for (const targetAge of [27, 28, 29, 56, 57, 58]) {
    const d = new Date(Date.UTC(birthYear + targetAge, birthMonth - 1, birthDay));
    const natal = calcPlanets(birthYear, birthMonth, birthDay, birthHour, lat, lon);
    const transit = calcPlanets(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), 12, lat, lon);
    const diff = Math.abs(transit.Saturn - natal.Saturn);
    if (diff < 5 || diff > 355) {
      milestones.push({
        age: targetAge,
        year: birthYear + targetAge,
        type: "saturn_return",
        isPast: targetAge < currentAge,
        fa: `بازگشت زحل (سن ${targetAge}) — ${birthYear + targetAge}`,
        en: `Saturn Return (Age ${targetAge}) — ${birthYear + targetAge}`,
        desc_fa: "مهم‌ترین نقطه کارمیک زندگی. زحل به جای تولدش برمی‌گردد. درس‌های بزرگ مسئولیت.",
        desc_en: "Most important karmic point in life. Saturn returns to its birth position. Lessons of great responsibility."
      });
    }
  }

  // Chiron return (~49-51)
  for (const targetAge of [49, 50, 51]) {
    milestones.push({
      age: targetAge, year: birthYear + targetAge, type: "chiron_return",
      isPast: targetAge < currentAge,
      fa: `بازگشت کایرون (سن ${targetAge}) — ${birthYear + targetAge}`,
      en: `Chiron Return (Age ${targetAge}) — ${birthYear + targetAge}`,
      desc_fa: "زخم اولیه دوباره ظاهر می‌شود — فرصت طلایی شفای نهایی.",
      desc_en: "The original wound resurfaces — golden opportunity for final healing."
    });
  }

  // Uranus opposition (~38-42)
  for (const targetAge of [38, 39, 40, 41, 42]) {
    milestones.push({
      age: targetAge, year: birthYear + targetAge, type: "uranus_opposition",
      isPast: targetAge < currentAge,
      fa: `مقابله اورانوس (سن ${targetAge}) — ${birthYear + targetAge}`,
      en: `Uranus Opposition (Age ${targetAge}) — ${birthYear + targetAge}`,
      desc_fa: "بحران میانسالی روحانی — بازتعریف هدف زندگی و آزادی روح.",
      desc_en: "Spiritual midlife crisis — redefining life purpose and soul freedom."
    });
  }

  // Jupiter returns (~12, 24, 36, 48, 60, 72)
  for (let i = 1; i <= 6; i++) {
    const age = Math.round(12 * i);
    milestones.push({
      age, year: birthYear + age, type: "jupiter_return",
      isPast: age < currentAge,
      fa: `بازگشت مشتری (سن ${age}) — ${birthYear + age}`,
      en: `Jupiter Return (Age ${age}) — ${birthYear + age}`,
      desc_fa: "چرخه ۱۲ ساله رشد و فرصت‌های جدید. گسترش روح.",
      desc_en: "12-year cycle of growth and new opportunities. Soul expansion."
    });
  }

  // North Node returns (~18-19, ~37, ~55-56)
  for (const targetAge of [18, 37, 55]) {
    milestones.push({
      age: targetAge, year: birthYear + targetAge, type: "node_return",
      isPast: targetAge < currentAge,
      fa: `بازگشت گره قمری (سن ${targetAge}) — ${birthYear + targetAge}`,
      en: `Nodal Return (Age ${targetAge}) — ${birthYear + targetAge}`,
      desc_fa: "روح به مسیر اصلی کارمیک خود بازمی‌گردد. فرصت برای گام بزرگ روحانی.",
      desc_en: "Soul returns to its main karmic path. Opportunity for a big spiritual step."
    });
  }

  return milestones.sort((a, b) => a.age - b.age);
}

// Generate full karma report
export function buildKarmaReport(year, month, day, hour, lat, lon, lang = "fa") {
  const planets = calcPlanets(year, month, day, hour, lat, lon);
  const houses = getHouses(planets.Ascendant);
  const { northNode, southNode } = calcNorthNode(year, month, day, hour);
  const chiron = calcChiron(year, month, day, hour);
  const northNodeSign = SIGNS[Math.floor(northNode / 30) % 12];
  const southNodeSign = SIGNS[Math.floor(southNode / 30) % 12];
  const chironSign = SIGNS[Math.floor(chiron / 30) % 12];
  const northNodeSignFa = SIGNS_FA[Math.floor(northNode / 30) % 12];
  const southNodeSignFa = SIGNS_FA[Math.floor(southNode / 30) % 12];
  const chironSignFa = SIGNS_FA[Math.floor(chiron / 30) % 12];
  const h12Planets = getHouse12Planets(planets, houses);
  const karmicAspects = getKarmicAspects(planets, northNode, chiron);
  const timeline = getSoulTimeline(year, month, day, hour, lat, lon);

  return {
    planets, houses, northNode, southNode, chiron,
    northNodeSign, southNodeSign, chironSign,
    northNodeSignFa, southNodeSignFa, chironSignFa,
    h12Planets, karmicAspects, timeline,
    northNodeHouse: getPlanetHouse(northNode, houses),
    southNodeHouse: getPlanetHouse(southNode, houses),
    chironHouse: getPlanetHouse(chiron, houses),
  };
}
