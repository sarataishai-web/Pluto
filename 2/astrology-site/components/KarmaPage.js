"use client";
import { useState } from "react";
import { SIGNS_FA, SIGN_SYMBOLS, SIGN_COLORS, PLANET_SYMBOLS, PLANETS, PLANET_COLORS, getSign, formatDeg } from "../lib/astro";
import {
  buildKarmaReport, SATURN_RETURN_FA, CHIRON_RETURN_FA, DRACONIC_MEANING_FA
} from "../lib/karma";

export default function KarmaPage({ chart, lang = "fa" }) {
  const [aiText, setAiText] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);
  const [openSection, setOpenSection] = useState("nodes");

  if (!chart) return (
    <div style={{ textAlign: "center", padding: "40px", color: "#9d8fc0" }}>
      <div style={{ fontSize: "48px", marginBottom: "12px" }}>🐉</div>
      <p>ابتدا چارت تولد را محاسبه کنید</p>
    </div>
  );

  const karma = buildKarmaReport(
    chart.planets, chart.houses,
    chart.birthYear, chart.birthMonth, chart.birthDay
  );

  async function getAIKarma() {
    setLoadingAI(true); setAiText("");
    const prompt = `تو یک معلم معنوی و اختربین متخصص در کارما و مسیر روحی هستی. بر اساس اطلاعات زیر، یک تحلیل عمیق فارسی از مسیر روحی، زندگی قبلی و کارمای این فرد بنویس:

گره شمالی: ${SIGNS_FA[karma.northNodeSign]} (خانه ${karma.northNodeHouse})
گره جنوبی: ${SIGNS_FA[karma.southNodeSign]}
کیرون: ${SIGNS_FA[karma.chironSign]} (خانه ${karma.chironHouse})
سیاره‌های خانه ۱۲: ${karma.house12Planets.join(", ") || "ندارد"}
بازگشت‌های زحل: ${karma.saturnReturns.map(r => `سن ${r.age}`).join(", ")}

لطفاً در ۴ بخش بنویس:
۱. داستان زندگی قبلی (روایی و عمیق)
۲. زخم‌های کارمیک اصلی در این زندگی
۳. هدایای روحی که از گذشته آورده‌ای
۴. مسیر روحی و درس‌های این زندگی`;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }]
        })
      });
      const data = await res.json();
      setAiText(data.content?.map(b => b.text || "").join("") || "خطا در دریافت تفسیر");
    } catch { setAiText("خطا در اتصال"); }
    setLoadingAI(false);
  }

  const sections = [
    { id: "nodes", label: "گره‌های قمری", icon: "☊" },
    { id: "chiron", label: "کیرون", icon: "⚷" },
    { id: "house12", label: "خانه ۱۲", icon: "🌊" },
    { id: "saturn", label: "بازگشت زحل", icon: "♄" },
    { id: "draconic", label: "دراکونیک", icon: "🐉" },
    { id: "ai", label: "تفسیر AI", icon: "✨" },
  ];

  return (
    <div style={{ direction: "rtl" }}>
      {/* Header */}
      <div style={{ textAlign: "center", padding: "20px 0 16px", borderBottom: "1px solid #ffffff11", marginBottom: "20px" }}>
        <div style={{ fontSize: "32px", marginBottom: "6px" }}>🐉 ☊ ⚷</div>
        <h2 style={{ margin: 0, color: "#d4bfff", fontSize: "18px" }}>کارما، زندگی قبلی و مسیر روحی</h2>
        <p style={{ color: "#9d8fc0", fontSize: "12px", margin: "4px 0 0" }}>
          تحلیل جامع بر اساس گره‌های قمری، کیرون، خانه ۱۲ و بازگشت زحل
        </p>
      </div>

      {/* Quick summary cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "20px" }}>
        <SummaryCard
          icon="☊" color="#d4bfff"
          title="گره شمالی (مسیر روح)"
          value={`${SIGN_SYMBOLS[karma.northNodeSign]} ${SIGNS_FA[karma.northNodeSign]}`}
          sub={`خانه ${karma.northNodeHouse}`}
        />
        <SummaryCard
          icon="☋" color="#ffb347"
          title="گره جنوبی (زندگی قبل)"
          value={`${SIGN_SYMBOLS[karma.southNodeSign]} ${SIGNS_FA[karma.southNodeSign]}`}
          sub="کجا از آنجا آمده‌ای"
        />
        <SummaryCard
          icon="⚷" color="#4CAF50"
          title="کیرون (زخم کارمیک)"
          value={`${SIGN_SYMBOLS[karma.chironSign]} ${SIGNS_FA[karma.chironSign]}`}
          sub={`خانه ${karma.chironHouse}`}
        />
        <SummaryCard
          icon="♄" color="#607D8B"
          title="بازگشت‌های زحل"
          value={karma.saturnReturns.length > 0 ? `سن ${karma.saturnReturns[0].age}` : "—"}
          sub="آزمون‌های بزرگ"
        />
      </div>

      {/* Section tabs */}
      <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "16px" }}>
        {sections.map(s => (
          <button key={s.id} onClick={() => setOpenSection(s.id)} style={{
            padding: "7px 12px", borderRadius: "20px", border: "1px solid",
            borderColor: openSection === s.id ? "#d4bfff" : "#ffffff22",
            background: openSection === s.id ? "#d4bfff15" : "transparent",
            color: openSection === s.id ? "#d4bfff" : "#9d8fc0",
            cursor: "pointer", fontSize: "12px"
          }}>{s.icon} {s.label}</button>
        ))}
      </div>

      {/* Sections */}
      {openSection === "nodes" && (
        <div>
          <Section title="گره شمالی — مسیر روح در این زندگی" color="#d4bfff" icon="☊">
            <h3 style={{ color: "#e8e0f0", fontSize: "15px", margin: "0 0 10px" }}>{karma.northNodeInterp?.title}</h3>
            <InfoBlock label="📖 زندگی‌های قبلی" text={karma.northNodeInterp?.pastLife} />
            <InfoBlock label="✨ درس این زندگی" text={karma.northNodeInterp?.lesson} />
            <InfoBlock label="🎁 هدایایی که آورده‌ای" text={karma.northNodeInterp?.gifts} />
            <InfoBlock label="⚠️ چالش‌های کارمیک" text={karma.northNodeInterp?.challenges} />
            <InfoBlock label="🧭 مسیر" text={karma.northNodeInterp?.path} highlight />
          </Section>

          <Section title="گره شمالی در خانه — کجای زندگی‌ات رشد می‌کنی" color="#ffb347" icon="🏠" mt>
            <h3 style={{ color: "#e8e0f0", fontSize: "14px", margin: "0 0 8px" }}>{karma.northNodeHouseInterp?.title}</h3>
            <p style={{ color: "#c8b8e8", fontSize: "13px", lineHeight: "1.8" }}>{karma.northNodeHouseInterp?.text}</p>
          </Section>

          <Section title="گره جنوبی — از کجا آمده‌ای" color="#9d8fc0" icon="☋" mt>
            <p style={{ color: "#c8b8e8", fontSize: "13px", lineHeight: "1.8" }}>
              گره جنوبی‌ات در <strong style={{ color: SIGN_COLORS[karma.southNodeSign] }}>{SIGN_SYMBOLS[karma.southNodeSign]} {SIGNS_FA[karma.southNodeSign]}</strong> است.
              این نشان می‌دهد در زندگی‌های قبلی انرژی {SIGNS_FA[karma.southNodeSign]} را به حد افراط زندگی کرده‌ای.
              این هدایای آن انرژی را با خود داری، اما باید مراقب باشی دوباره به همان الگوها نیفتی.
            </p>
          </Section>
        </div>
      )}

      {openSection === "chiron" && (
        <div>
          <Section title="کیرون — زخم کارمیک اصلی‌ات" color="#4CAF50" icon="⚷">
            <h3 style={{ color: "#e8e0f0", fontSize: "15px", margin: "0 0 10px" }}>{karma.chironInterp?.title}</h3>
            <InfoBlock label="💔 زخم" text={karma.chironInterp?.wound} />
            <InfoBlock label="💚 مسیر شفا" text={karma.chironInterp?.healing} highlight />
            <div style={{ marginTop: "16px", padding: "12px", background: "#4CAF5011", borderRadius: "8px", border: "1px solid #4CAF5033" }}>
              <p style={{ color: "#9d8fc0", fontSize: "11px", margin: "0 0 4px" }}>کیرون در خانه {karma.chironHouse}</p>
              <p style={{ color: "#c8b8e8", fontSize: "12px", margin: 0, lineHeight: "1.7" }}>
                زخمت در حوزه <strong>{getHouseName(karma.chironHouse)}</strong> زندگی است.
                این بخش از زندگی‌ات هم مکان زخم عمیق و هم مکان بزرگ‌ترین استعداد توست.
                آنچه درش بیشتر رنج بردی، دقیقاً همان چیزی‌ست که بهترین کمک را به دیگران می‌توانی بکنی.
              </p>
            </div>
          </Section>

          <Section title="بازگشت کیرون — سن شفای بزرگ" color="#4CAF50" icon="🔄" mt>
            <div style={{ padding: "14px", background: "#4CAF5011", borderRadius: "10px", border: "1px solid #4CAF5033" }}>
              <p style={{ color: "#4CAF50", fontSize: "14px", fontWeight: "600", margin: "0 0 8px" }}>{CHIRON_RETURN_FA.title}</p>
              <p style={{ color: "#9d8fc0", fontSize: "12px", margin: "0 0 6px" }}>سنین {CHIRON_RETURN_FA.age}</p>
              <p style={{ color: "#c8b8e8", fontSize: "13px", lineHeight: "1.8", margin: 0 }}>{CHIRON_RETURN_FA.text}</p>
            </div>
          </Section>
        </div>
      )}

      {openSection === "house12" && (
        <div>
          <Section title="خانه دوازدهم — اسرار پنهان و زندگی‌های قبلی" color="#7986CB" icon="🌊">
            <p style={{ color: "#c8b8e8", fontSize: "13px", lineHeight: "1.8", marginBottom: "16px" }}>
              خانه دوازدهم دروازه به زندگی‌های قبلی‌ات است. سیاره‌های در این خانه، تجربیات عمیقی را
              از وراء این زندگی با خود حمل می‌کنند. این سیاره‌ها هم بزرگترین زخم‌ها و هم بزرگترین هدایای روحی تو هستند.
            </p>
            {karma.house12Planets.length === 0 ? (
              <p style={{ color: "#9d8fc0", fontSize: "13px", textAlign: "center", padding: "20px" }}>
                هیچ سیاره‌ای در خانه ۱۲ نداری — خانه دوازدهم‌ات خالی است که خودش معنا دارد:
                در این زندگی آزادی بیشتری داری و بارهای کارمیک سنگین‌تری نیستند.
              </p>
            ) : karma.house12Interps.map((interp, i) => (
              <div key={i} style={{ marginBottom: "12px", padding: "14px", background: "#7986CB11", borderRadius: "10px", border: "1px solid #7986CB33" }}>
                <p style={{ color: "#7986CB", fontSize: "13px", fontWeight: "600", margin: "0 0 6px" }}>{interp.title}</p>
                <p style={{ color: "#c8b8e8", fontSize: "12px", lineHeight: "1.7", margin: 0 }}>{interp.text}</p>
              </div>
            ))}
          </Section>
        </div>
      )}

      {openSection === "saturn" && (
        <div>
          <Section title="بازگشت زحل — آزمون‌های بزرگ کارمیک" color="#607D8B" icon="♄">
            <p style={{ color: "#c8b8e8", fontSize: "13px", lineHeight: "1.8", marginBottom: "16px" }}>
              زحل هر ۲۹.۵ سال یک بار به موقعیت تولدت برمی‌گردد. این لحظات، بزرگترین نقاط عطف زندگی‌ات هستند.
              بسیاری از چیزهایی که بیرونی به نظر می‌رسند (شغل، رابطه، محل زندگی) در این دوران تغییر می‌کنند.
              اما تغییر واقعی درونی است.
            </p>
            {SATURN_RETURN_FA.map((r, i) => {
              const actualReturn = karma.saturnReturns[i];
              return (
                <div key={i} style={{ marginBottom: "12px", padding: "14px", background: "#607D8B11", borderRadius: "10px", border: "1px solid #607D8B33" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                    <p style={{ color: "#607D8B", fontSize: "13px", fontWeight: "600", margin: 0 }}>{r.title}</p>
                    {actualReturn && (
                      <span style={{ background: "#607D8B33", color: "#9d8fc0", fontSize: "11px", padding: "2px 8px", borderRadius: "10px" }}>
                        ~{actualReturn.year}
                      </span>
                    )}
                  </div>
                  <p style={{ color: "#9d8fc0", fontSize: "11px", margin: "0 0 6px" }}>سنین {r.age}</p>
                  <p style={{ color: "#c8b8e8", fontSize: "12px", lineHeight: "1.7", margin: 0 }}>{r.text}</p>
                </div>
              );
            })}
          </Section>

          {/* Timeline visual */}
          <Section title="تایم‌لاین کارمیک زندگی" color="#d4bfff" icon="📅" mt>
            <KarmaTimeline saturnReturns={karma.saturnReturns} chironReturn={{ age: 50 }} />
          </Section>
        </div>
      )}

      {openSection === "draconic" && (
        <div>
          <Section title="چارت دراکونیک — روح ناب تو" color="#FF5722" icon="🐉">
            <p style={{ color: "#c8b8e8", fontSize: "13px", lineHeight: "1.9", marginBottom: "16px" }}>
              {DRACONIC_MEANING_FA.trim()}
            </p>
            <div style={{ padding: "14px", background: "#FF572211", borderRadius: "10px", border: "1px solid #FF572233" }}>
              <p style={{ color: "#FF8A65", fontSize: "13px", fontWeight: "600", margin: "0 0 8px" }}>چطور با چارت دراکونیک کار کنی؟</p>
              <ul style={{ color: "#c8b8e8", fontSize: "12px", lineHeight: "2", margin: 0, padding: "0 16px" }}>
                <li>خورشید دراکونیک = هدف روح در عمیق‌ترین سطح</li>
                <li>ماه دراکونیک = نیازهای عاطفی روح</li>
                <li>اسندنت دراکونیک = ماهیت ذاتی روح</li>
                <li>تفاوت با نواتال = مسافتی که باید طی کنی</li>
              </ul>
            </div>
            <p style={{ color: "#9d8fc0", fontSize: "12px", marginTop: "12px", textAlign: "center" }}>
              برای دیدن چارت دراکونیک، از تب "دراکونیک" در بخش اصلی استفاده کنید
            </p>
          </Section>
        </div>
      )}

      {openSection === "ai" && (
        <div>
          <Section title="تفسیر هوش مصنوعی — تحلیل یکپارچه کارمیک" color="#9333ea" icon="✨">
            {!aiText && !loadingAI && (
              <div style={{ textAlign: "center", padding: "24px" }}>
                <p style={{ color: "#9d8fc0", fontSize: "13px", marginBottom: "16px", lineHeight: "1.8" }}>
                  AI تمام عوامل کارمیک را با هم تحلیل می‌کند:<br />
                  گره‌های قمری + کیرون + خانه ۱۲ + زحل + ترکیب اسپکت‌ها
                </p>
                <button onClick={getAIKarma} style={{
                  padding: "12px 28px", background: "linear-gradient(135deg,#9333ea,#7c3aed)",
                  border: "none", borderRadius: "10px", color: "#fff",
                  fontSize: "14px", fontWeight: "600", cursor: "pointer"
                }}>✨ دریافت تفسیر کارمیک AI</button>
              </div>
            )}
            {loadingAI && (
              <div style={{ textAlign: "center", padding: "40px" }}>
                <div style={{ fontSize: "32px", animation: "spin 2s linear infinite", display: "inline-block" }}>🐉</div>
                <p style={{ color: "#9d8fc0", marginTop: "12px" }}>در حال خواندن اکاشیک ریکوردز...</p>
              </div>
            )}
            {aiText && (
              <div>
                <div style={{ whiteSpace: "pre-wrap", lineHeight: "1.9", fontSize: "13px", color: "#c8b8e8" }}>{aiText}</div>
                <button onClick={getAIKarma} style={{ marginTop: "14px", padding: "7px 14px", background: "transparent", border: "1px solid #ffffff22", borderRadius: "8px", color: "#9d8fc0", cursor: "pointer", fontSize: "12px" }}>
                  🔄 تفسیر مجدد
                </button>
              </div>
            )}
          </Section>
        </div>
      )}

      <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}

function SummaryCard({ icon, color, title, value, sub }) {
  return (
    <div style={{ background: "#ffffff08", borderRadius: "10px", padding: "12px", border: `1px solid ${color}22` }}>
      <div style={{ color: "#9d8fc0", fontSize: "10px", marginBottom: "4px" }}>{title}</div>
      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        <span style={{ color, fontSize: "18px" }}>{icon}</span>
        <span style={{ color: "#e8e0f0", fontSize: "14px", fontWeight: "600" }}>{value}</span>
      </div>
      <div style={{ color: "#7a6d90", fontSize: "10px", marginTop: "2px" }}>{sub}</div>
    </div>
  );
}

function Section({ title, color, icon, children, mt }) {
  return (
    <div style={{ marginTop: mt ? "16px" : 0, background: "#ffffff08", borderRadius: "12px", padding: "16px", border: `1px solid ${color}22` }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
        <span style={{ fontSize: "18px" }}>{icon}</span>
        <h3 style={{ margin: 0, color, fontSize: "14px", fontWeight: "600" }}>{title}</h3>
      </div>
      {children}
    </div>
  );
}

function InfoBlock({ label, text, highlight }) {
  if (!text) return null;
  return (
    <div style={{ marginBottom: "10px", padding: "10px 12px", background: highlight ? "#d4bfff11" : "#ffffff06", borderRadius: "8px", borderRight: highlight ? "3px solid #d4bfff" : "none" }}>
      <p style={{ color: "#9d8fc0", fontSize: "11px", margin: "0 0 4px" }}>{label}</p>
      <p style={{ color: "#c8b8e8", fontSize: "12px", lineHeight: "1.8", margin: 0 }}>{text}</p>
    </div>
  );
}

function KarmaTimeline({ saturnReturns, chironReturn }) {
  const events = [
    { age: 0, label: "تولد", color: "#d4bfff", icon: "☉" },
    { age: 7, label: "اولین مربع زحل", color: "#607D8B", icon: "♄", desc: "اولین بحران هویت" },
    { age: 14, label: "مخالفت زحل", color: "#607D8B", icon: "♄", desc: "نوجوانی و شورش" },
    { age: 21, label: "مربع دوم زحل", color: "#607D8B", icon: "♄", desc: "بلوغ اجتماعی" },
    ...(saturnReturns[0] ? [{ age: saturnReturns[0].age, label: "بازگشت اول زحل", color: "#FF8C00", icon: "♄", desc: "بزرگترین آزمون" }] : []),
    { age: chironReturn.age, label: "بازگشت کیرون", color: "#4CAF50", icon: "⚷", desc: "شفای زخم‌ها" },
    ...(saturnReturns[1] ? [{ age: saturnReturns[1].age, label: "بازگشت دوم زحل", color: "#9C27B0", icon: "♄", desc: "حکمت پختگی" }] : []),
  ].sort((a, b) => a.age - b.age);

  return (
    <div style={{ position: "relative", paddingRight: "20px" }}>
      <div style={{ position: "absolute", right: "28px", top: 0, bottom: 0, width: "2px", background: "#ffffff11" }} />
      {events.map((e, i) => (
        <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "12px", marginBottom: "16px", position: "relative" }}>
          <div style={{ flex: 1, textAlign: "left" }}>
            <span style={{ color: "#7a6d90", fontSize: "11px" }}>سن ~{e.age}</span>
            {e.desc && <p style={{ color: "#9d8fc0", fontSize: "11px", margin: "2px 0 0" }}>{e.desc}</p>}
          </div>
          <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: e.color + "33", border: `2px solid ${e.color}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", flexShrink: 0, zIndex: 1 }}>
            {e.icon}
          </div>
          <div style={{ minWidth: "120px" }}>
            <p style={{ color: e.color, fontSize: "12px", fontWeight: "600", margin: 0 }}>{e.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function getHouseName(h) {
  const names = ["اول (هویت)","دوم (مال)","سوم (ارتباط)","چهارم (خانه)","پنجم (عشق)","ششم (کار)","هفتم (روابط)","هشتم (تحول)","نهم (معنا)","دهم (شغل)","یازدهم (جامعه)","دوازدهم (روح)"];
  return names[h - 1] || h;
}
