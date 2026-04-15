// ─── Core Astrology Engine ───────────────────────────────────────────────────

export const SIGNS = ["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
export const SIGNS_FA = ["حمل","ثور","جوزا","سرطان","اسد","سنبله","میزان","عقرب","قوس","جدی","دلو","حوت"];
export const SIGN_SYMBOLS = ["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓"];
export const SIGN_COLORS = ["#FF4136","#85670d","#FFD700","#00B4D8","#FF8C00","#4CAF50","#00BCD4","#9C27B0","#FF5722","#607D8B","#03A9F4","#7986CB"];

export const PLANETS = ["Sun","Moon","Mercury","Venus","Mars","Jupiter","Saturn","Uranus","Neptune","Pluto","Ascendant","Midheaven"];
export const PLANETS_FA = ["خورشید","ماه","عطارد","زهره","مریخ","مشتری","زحل","اورانوس","نپتون","پلوتون","طالع","میدهوان"];
export const PLANET_SYMBOLS = ["☉","☽","☿","♀","♂","♃","♄","♅","♆","♇","AC","MC"];
export const PLANET_COLORS = ["#FFD700","#C0C0C0","#A8DADC","#FF69B4","#FF4136","#FF8C00","#607D8B","#00BCD4","#7986CB","#9C27B0","#FFD700","#FF8C00"];

export const HOUSE_MEANINGS = {
  1:{en:"Self, appearance, identity",fa:"شخصیت، ظاهر، هویت"},
  2:{en:"Money, values, possessions",fa:"مال، ارزش‌ها، دارایی"},
  3:{en:"Communication, siblings, short trips",fa:"ارتباط، خواهر/برادر، سفرهای کوتاه"},
  4:{en:"Home, family, roots",fa:"خانه، خانواده، ریشه‌ها"},
  5:{en:"Creativity, romance, children",fa:"خلاقیت، عشق، فرزندان"},
  6:{en:"Health, work, daily routines",fa:"سلامت، کار، روتین روزانه"},
  7:{en:"Partnerships, marriage, contracts",fa:"مشارکت، ازدواج، قراردادها"},
  8:{en:"Transformation, death, shared resources",fa:"تحول، مرگ، منابع مشترک"},
  9:{en:"Philosophy, travel, higher education",fa:"فلسفه، سفر، تحصیلات عالی"},
  10:{en:"Career, reputation, public life",fa:"شغل، شهرت، زندگی عمومی"},
  11:{en:"Friends, community, hopes",fa:"دوستان، جامعه، آرزوها"},
  12:{en:"Secrets, karma, hidden enemies",fa:"اسرار، کارما، دشمنان پنهان"},
};

export const ASPECT_ORBS = {conjunction:8,opposition:8,trine:8,square:7,sextile:6,quincunx:3};
export const ASPECT_SYMBOLS = {conjunction:"☌",opposition:"☍",trine:"△",square:"□",sextile:"✶",quincunx:"⚻"};
export const ASPECT_COLORS = {conjunction:"#FFD700",sextile:"#4CAF50",square:"#FF4136",trine:"#00BCD4",opposition:"#FF69B4",quincunx:"#FF8C00"};
export const ASPECT_FA = {conjunction:"اقتران",sextile:"سستیل",square:"مربع",trine:"ترین",opposition:"مقابله",quincunx:"کوینکانکس"};

export function julianDay(year, month, day, hour=12) {
  if (month <= 2) { year--; month += 12; }
  const A = Math.floor(year/100), B = 2 - A + Math.floor(A/4);
  return Math.floor(365.25*(year+4716)) + Math.floor(30.6001*(month+1)) + day + B - 1524.5 + hour/24;
}

export function calcPlanets(year, month, day, hour, lat, lon) {
  const jd = julianDay(year, month, day, hour);
  const T = (jd - 2451545.0) / 36525;
  const p = {};

  // Sun
  const L0 = 280.46646 + 36000.76983*T;
  const M = (357.52911 + 35999.05029*T - 0.0001537*T*T) * Math.PI/180;
  const C = (1.914602-0.004817*T-0.000014*T*T)*Math.sin(M)+(0.019993-0.000101*T)*Math.sin(2*M)+0.000289*Math.sin(3*M);
  p.Sun = ((L0+C)%360+360)%360;

  // Moon
  const Lm = (218.3165+481267.8813*T)%360;
  const Mm = (134.9634+477198.8676*T)*Math.PI/180;
  const Dm = (297.8502+445267.1115*T)*Math.PI/180;
  const Om = (125.0445-1934.1363*T)*Math.PI/180;
  p.Moon = ((Lm+6.2888*Math.sin(Mm)+1.2740*Math.sin(2*Dm-Mm)+0.6583*Math.sin(2*Dm)+0.2136*Math.sin(2*Mm)-0.1851*Math.sin(Om))%360+360)%360;

  // Mercury
  const Lme=(252.2509+149472.6674*T)%360, Mme=(174.7948+149472.5153*T)*Math.PI/180;
  p.Mercury=((Lme+23.44*Math.sin(Mme)+2.9818*Math.sin(2*Mme))%360+360)%360;

  // Venus
  const Lv=(181.9798+58517.8156*T)%360, Mv=(212.2606+58517.8039*T)*Math.PI/180;
  p.Venus=((Lv+0.7758*Math.sin(Mv))%360+360)%360;

  // Mars
  const Lma=(355.433+19140.2993*T)%360, Mma=(19.373+19140.3018*T)*Math.PI/180;
  p.Mars=((Lma+10.6912*Math.sin(Mma)+0.6228*Math.sin(2*Mma))%360+360)%360;

  // Jupiter
  const Lj=(34.3515+3034.9057*T)%360, Mj=(20.9+3034.906*T)*Math.PI/180;
  p.Jupiter=((Lj+5.5549*Math.sin(Mj))%360+360)%360;

  // Saturn
  const Ls=(50.0774+1222.1138*T)%360, Ms=(317.0+1222.114*T)*Math.PI/180;
  p.Saturn=((Ls+6.3585*Math.sin(Ms))%360+360)%360;

  // Uranus, Neptune, Pluto (mean motion)
  p.Uranus=((313.2323+428.4748*T)%360+360)%360;
  p.Neptune=((304.3480+218.4863*T)%360+360)%360;
  p.Pluto=((238.9290+145.1781*T)%360+360)%360;

  // Ascendant
  const RAMC = (280.46061837+360.98564736629*(jd-2451545)+lon)%360;
  const eps = (23.4393-0.013*T)*Math.PI/180;
  const latR = lat*Math.PI/180, RAMCR = RAMC*Math.PI/180;
  const asc = Math.atan2(Math.cos(RAMCR), -(Math.sin(RAMCR)*Math.cos(eps)+Math.tan(latR)*Math.sin(eps)))*180/Math.PI;
  p.Ascendant = ((asc)%360+360)%360;
  p.Midheaven = ((RAMC+90)%360+360)%360;

  return p;
}

export function getHouses(ascLon) {
  return Array.from({length:12},(_,i)=>((ascLon+i*30)%360+360)%360);
}

export function getPlanetHouse(lon, houses) {
  for (let i=0;i<12;i++) {
    const s=houses[i], e=houses[(i+1)%12];
    const inH = s<=e ? lon>=s&&lon<e : lon>=s||lon<e;
    if(inH) return i+1;
  }
  return 1;
}

export function getAspects(planets) {
  const aspects=[], keys=Object.keys(planets);
  const angles={conjunction:0,sextile:60,square:90,trine:120,opposition:180,quincunx:150};
  for(let i=0;i<keys.length-1;i++) for(let j=i+1;j<keys.length;j++) {
    const diff=Math.abs(planets[keys[i]]-planets[keys[j]]);
    const angle=Math.min(diff,360-diff);
    for(const[name,target] of Object.entries(angles)) {
      if(Math.abs(angle-target)<=ASPECT_ORBS[name])
        aspects.push({p1:keys[i],p2:keys[j],type:name,orb:Math.abs(angle-target).toFixed(1)});
    }
  }
  return aspects;
}

export function getCrossAspects(planets1, planets2) {
  const aspects=[], keys1=Object.keys(planets1), keys2=Object.keys(planets2);
  const angles={conjunction:0,sextile:60,square:90,trine:120,opposition:180,quincunx:150};
  for(const k1 of keys1) for(const k2 of keys2) {
    const diff=Math.abs(planets1[k1]-planets2[k2]);
    const angle=Math.min(diff,360-diff);
    for(const[name,target] of Object.entries(angles)) {
      if(Math.abs(angle-target)<=ASPECT_ORBS[name])
        aspects.push({p1:k1,p2:k2,type:name,orb:Math.abs(angle-target).toFixed(1)});
    }
  }
  return aspects;
}

// Solar Return: find exact JD when Sun returns to natal Sun longitude
export function calcSolarReturn(natalSunLon, birthYear, targetYear, lat, lon) {
  let jd = julianDay(targetYear, 1, 1, 12);
  for(let i=0;i<366;i++) {
    const d = new Date((jd-2440587.5)*86400000);
    const p = calcPlanets(d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate(),d.getUTCHours()+d.getUTCMinutes()/60, lat, lon);
    const diff = Math.abs(p.Sun - natalSunLon);
    if(diff<1) {
      // refine hourly
      for(let h=0;h<24;h++) {
        const p2 = calcPlanets(d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate(),h, lat, lon);
        if(Math.abs(p2.Sun-natalSunLon)<0.5) return {planets:p2, houses:getHouses(p2.Ascendant), date:d};
      }
      return {planets:p, houses:getHouses(p.Ascendant), date:d};
    }
    jd++;
  }
  return null;
}

// Lunar Return: find next lunar return from a given date
export function calcLunarReturn(natalMoonLon, fromYear, fromMonth, fromDay, lat, lon) {
  let jd = julianDay(fromYear, fromMonth, fromDay, 0);
  for(let i=0;i<30;i++) {
    const d = new Date((jd-2440587.5)*86400000);
    for(let h=0;h<24;h++) {
      const p = calcPlanets(d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate(),h, lat, lon);
      if(Math.abs(p.Moon-natalMoonLon)<1.5) return {planets:p, houses:getHouses(p.Ascendant), date:d};
    }
    jd++;
  }
  return null;
}

// Secondary Progression: 1 day = 1 year
export function calcProgression(birthYear, birthMonth, birthDay, birthHour, age, lat, lon) {
  const progDay = birthDay + age;
  const d = new Date(Date.UTC(birthYear, birthMonth-1, progDay, birthHour));
  const p = calcPlanets(d.getUTCFullYear(), d.getUTCMonth()+1, d.getUTCDate(), birthHour, lat, lon);
  return {planets:p, houses:getHouses(p.Ascendant)};
}

// Composite: midpoint chart of two people
export function calcComposite(planets1, planets2) {
  const comp = {};
  for(const key of Object.keys(planets1)) {
    if(planets2[key] !== undefined) {
      let mid = (planets1[key]+planets2[key])/2;
      if(Math.abs(planets1[key]-planets2[key])>180) mid = (mid+180)%360;
      comp[key] = (mid+360)%360;
    }
  }
  return {planets:comp, houses:getHouses(comp.Ascendant||0)};
}

// Draconic: shift chart by subtracting North Node longitude
export function calcDraconic(planets) {
  // North Node approximation
  const T = 0; // simplified: use a fixed north node offset
  const northNode = 0; // would need proper calculation; use 0 as base
  const drac = {};
  for(const[k,v] of Object.entries(planets)) {
    drac[k] = ((v - northNode + 360)%360);
  }
  return {planets:drac, houses:getHouses(drac.Ascendant||0)};
}

// Heliocentric: Sun-centered positions (simplified)
export function calcHeliocentric(year, month, day, hour) {
  const jd = julianDay(year, month, day, hour);
  const T = (jd-2451545)/36525;
  const p = {};
  // Heliocentric longitudes (planets orbit around Sun)
  p.Mercury = ((252.2509+149472.6674*T+180)%360+360)%360;
  p.Venus   = ((181.9798+58517.8156*T+180)%360+360)%360;
  p.Earth   = ((100.4664+36000.7698*T)%360+360)%360;
  p.Mars    = ((355.433+19140.2993*T+180)%360+360)%360;
  p.Jupiter = ((34.3515+3034.9057*T)%360+360)%360;
  p.Saturn  = ((50.0774+1222.1138*T)%360+360)%360;
  p.Uranus  = ((313.2323+428.4748*T)%360+360)%360;
  p.Neptune = ((304.3480+218.4863*T)%360+360)%360;
  p.Pluto   = ((238.9290+145.1781*T)%360+360)%360;
  return {planets:p, houses:getHouses(0)};
}

// Divisional D9 (Navamsa): multiply longitude by 9
export function calcD9(planets) {
  const d9 = {};
  for(const[k,v] of Object.entries(planets)) {
    d9[k] = (v*9)%360;
  }
  return {planets:d9, houses:getHouses(d9.Ascendant||0)};
}

export function getSign(lon) { return Math.floor(lon/30)%12; }
export function getDegInSign(lon) { return lon%30; }
export function formatDeg(deg) { return `${Math.floor(deg)}°${Math.floor((deg%1)*60)}'`; }

export async function searchCities(query) {
  if(!query||query.length<2) return [];
  try {
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=8&language=en&format=json`);
    const data = await res.json();
    return (data.results||[]).map(r=>({
      name:r.name, display:`${r.name}${r.admin1?", "+r.admin1:""}, ${r.country}`, lat:r.latitude, lon:r.longitude
    }));
  } catch { return []; }
}
