"use client";
import CitySearch from "./CitySearch";

const DEFAULT_CITY = { name: "Tehran", display: "Tehran, Tehran, Iran", lat: 35.6892, lon: 51.3890 };

export default function BirthForm({ form, setForm, lang, label, inputStyle, labelStyle }) {
  const t = (fa, en) => lang === "fa" ? fa : en;
  if (!form.city) setForm(f => ({ ...f, city: DEFAULT_CITY }));

  const numStyle = {
    ...inputStyle,
    textAlign: "center",
    MozAppearance: "textfield",
    appearance: "textfield",
  };

  function pad(val) { return String(val).padStart(2, "0"); }

  return (
    <div>
      {label && <p style={{ color: "#a78bfa", fontSize: "13px", fontWeight: "600", margin: "0 0 14px" }}>{label}</p>}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>

        <div style={{ gridColumn: "1/-1" }}>
          <label style={labelStyle}>{t("نام (اختیاری)", "Name (optional)")}</label>
          <input style={inputStyle} value={form.name || ""} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder={t("نام...", "Name...")} />
        </div>

        {/* Date row */}
        <div style={{ gridColumn: "1/-1" }}>
          <label style={labelStyle}>{t("تاریخ تولد", "Birth Date")}</label>
          <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
            <div style={{ flex: 2 }}>
              <input
                style={numStyle} type="number" value={form.year}
                onChange={e => setForm(f => ({ ...f, year: e.target.value }))}
                placeholder={t("سال","YYYY")} min="1900" max="2030"
              />
              <div style={{ color: "#6b5fa0", fontSize: "9px", textAlign: "center", marginTop: "2px" }}>{t("سال","YEAR")}</div>
            </div>
            <span style={{ color: "#6b5fa0", fontSize: "16px", paddingBottom: "14px" }}>/</span>
            <div style={{ flex: 1 }}>
              <input
                style={numStyle} type="number" value={pad(form.month)}
                onChange={e => setForm(f => ({ ...f, month: e.target.value }))}
                placeholder="MM" min="1" max="12"
              />
              <div style={{ color: "#6b5fa0", fontSize: "9px", textAlign: "center", marginTop: "2px" }}>{t("ماه","MON")}</div>
            </div>
            <span style={{ color: "#6b5fa0", fontSize: "16px", paddingBottom: "14px" }}>/</span>
            <div style={{ flex: 1 }}>
              <input
                style={numStyle} type="number" value={pad(form.day)}
                onChange={e => setForm(f => ({ ...f, day: e.target.value }))}
                placeholder="DD" min="1" max="31"
              />
              <div style={{ color: "#6b5fa0", fontSize: "9px", textAlign: "center", marginTop: "2px" }}>{t("روز","DAY")}</div>
            </div>
          </div>
        </div>

        {/* Time row */}
        <div style={{ gridColumn: "1/-1" }}>
          <label style={labelStyle}>{t("ساعت تولد", "Birth Time")}</label>
          <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
            <div style={{ flex: 1 }}>
              <input
                style={numStyle} type="number"
                value={pad(form.hour ?? 12)}
                onChange={e => setForm(f => ({ ...f, hour: e.target.value }))}
                placeholder="HH" min="0" max="23"
              />
              <div style={{ color: "#6b5fa0", fontSize: "9px", textAlign: "center", marginTop: "2px" }}>{t("ساعت","HH")}</div>
            </div>
            <span style={{ color: "#6b5fa0", fontSize: "20px", fontWeight: "300", paddingBottom: "14px" }}>:</span>
            <div style={{ flex: 1 }}>
              <input
                style={numStyle} type="number"
                value={pad(form.minute ?? 0)}
                onChange={e => setForm(f => ({ ...f, minute: e.target.value }))}
                placeholder="MM" min="0" max="59"
              />
              <div style={{ color: "#6b5fa0", fontSize: "9px", textAlign: "center", marginTop: "2px" }}>{t("دقیقه","MM")}</div>
            </div>
            <div style={{ flex: 2, background: "#ffffff06", borderRadius: "8px", padding: "6px 10px", border: "1px solid #ffffff11" }}>
              <div style={{ color: "#a78bfa", fontSize: "13px", fontWeight: "600", textAlign: "center" }}>
                {pad(form.hour ?? 12)}:{pad(form.minute ?? 0)}
              </div>
              <div style={{ color: "#6b5fa0", fontSize: "9px", textAlign: "center" }}>
                {(form.hour ?? 12) < 12 ? t("صبح","AM") : t("بعد از ظهر","PM")}
              </div>
            </div>
          </div>
        </div>

        <div style={{ gridColumn: "1/-1" }}>
          <CitySearch value={form.city} onChange={city => setForm(f => ({ ...f, city }))} lang={lang} inputStyle={inputStyle} labelStyle={labelStyle} />
        </div>
      </div>
    </div>
  );
}
