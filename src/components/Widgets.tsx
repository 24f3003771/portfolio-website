import { useState, useEffect } from "react";
import { CloudSun, Sun, Cloud, CloudRain, CloudLightning, CloudFog, Briefcase, Rocket, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;
const enter = (d: number) => ({
  initial: { opacity: 0, x: -24, filter: "blur(6px)" },
  animate: { opacity: 1, x: 0, filter: "blur(0px)" },
  transition: { duration: 0.7, delay: d, ease },
});

function Calendar({ now }: { now: Date }) {
  const year = now.getFullYear();
  const month = now.getMonth();
  const today = now.getDate();
  const first = (new Date(year, month, 1).getDay() + 6) % 7; // Monday-first
  const days = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];

  return (
    <div className="flex-1">
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-[11px] font-bold tracking-wider text-rose-400 uppercase">
          {now.toLocaleString("en-US", { month: "long" })}
        </span>
        <span className="text-[10px] text-white/35">{year}</span>
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-[9.5px] text-center font-semibold text-white/35 mb-1">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <div key={i}>{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-[10px] text-center font-medium text-white/80">
        {cells.map((d, i) => (
          <div key={i} className="flex items-center justify-center">
            {d === today ? (
              <span className="w-[18px] h-[18px] rounded-full bg-rose-500 text-white flex items-center justify-center shadow-[0_0_12px_rgba(244,63,94,0.6)]">{d}</span>
            ) : (
              <span className={i % 7 >= 5 ? "text-white/45" : ""}>{d ?? ""}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

type Weather = { temp: number; hi: number; lo: number; code: number };

function describe(code: number) {
  if (code === 0) return { icon: <Sun size={20} className="mb-1" />, text: "Clear skies" };
  if (code <= 3) return { icon: <CloudSun size={20} className="mb-1" />, text: "Partly cloudy" };
  if (code <= 48) return { icon: <CloudFog size={20} className="mb-1" />, text: "Hazy" };
  if (code <= 67 || (code >= 80 && code <= 82)) return { icon: <CloudRain size={20} className="mb-1" />, text: "Rain around" };
  if (code >= 95) return { icon: <CloudLightning size={20} className="mb-1" />, text: "Thunderstorms" };
  return { icon: <Cloud size={20} className="mb-1" />, text: "Cloudy" };
}

export default function Widgets() {
  const [now, setNow] = useState(new Date());
  const [wx, setWx] = useState<Weather | null>(null);

  // Live Lucknow weather (Open-Meteo, no API key). Falls back silently.
  useEffect(() => {
    fetch("https://api.open-meteo.com/v1/forecast?latitude=26.85&longitude=80.95&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FKolkata&forecast_days=1")
      .then((r) => r.json())
      .then((d) =>
        setWx({
          temp: Math.round(d.current.temperature_2m),
          code: d.current.weather_code,
          hi: Math.round(d.daily.temperature_2m_max[0]),
          lo: Math.round(d.daily.temperature_2m_min[0]),
        })
      )
      .catch(() => {});
  }, []);
  const wxInfo = describe(wx?.code ?? 2);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Clock in India time regardless of visitor timezone
  const blr = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const s = blr.getSeconds();
  const m = blr.getMinutes();
  const h = blr.getHours() % 12;
  const secondDeg = (s / 60) * 360;
  const minuteDeg = ((m + s / 60) / 60) * 360;
  const hourDeg = ((h + m / 60) / 12) * 360;

  const now_items = [
    { icon: <Briefcase size={14} />, color: "text-orange-300 bg-orange-400/15", title: "SME Ecosystem Intern", sub: "Wadhwani Foundation · NEN, Lucknow" },
    { icon: <Rocket size={14} />, color: "text-violet-300 bg-violet-400/15", title: "Previously", sub: "Founder Office @ Ecofone · Setu" },
    { icon: <GraduationCap size={14} />, color: "text-amber-300 bg-amber-400/15", title: "IIM Bangalore × IIT Madras", sub: "BBA DBE · BS Data Science" },
  ];

  return (
    <aside aria-label="Widgets" className="absolute top-12 left-6 hidden xl:flex flex-col gap-3.5 w-[340px] z-10 select-none">
      {/* Agenda + Calendar */}
      <motion.div {...enter(0.15)} className="glass-dark rounded-[26px] p-4 flex gap-4">
        <div className="flex-1 flex flex-col gap-2.5 border-r border-white/10 pr-3">
          <div className="text-[10px] font-bold tracking-wider text-white/40 uppercase">
            {now.toLocaleDateString("en-US", { weekday: "long" })}
          </div>
          {[
            { c: "bg-rose-400", t: "SME onboarding calls", time: "10:00" },
            { c: "bg-violet-400", t: "Industry roundtable", time: "15:00" },
            { c: "bg-cyan-400", t: "Ship something new", time: "21:00" },
          ].map((e) => (
            <div key={e.t} className="flex items-start gap-2">
              <div className={`w-[3px] h-8 rounded-full ${e.c}`} />
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-white/90 leading-tight truncate">{e.t}</div>
                <div className="text-[10px] text-white/40">{e.time}</div>
              </div>
            </div>
          ))}
        </div>
        <Calendar now={now} />
      </motion.div>

      <div className="flex gap-3.5 w-full h-[156px]">
        {/* Weather */}
        <motion.div
          {...enter(0.25)}
          className="flex-1 rounded-[26px] p-4 text-white flex flex-col justify-between bg-gradient-to-b from-sky-500/80 to-indigo-700/80 backdrop-blur-xl border border-white/15 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)]"
        >
          <div>
            <div className="text-[13px] font-semibold">Lucknow</div>
            <div className="text-[44px] font-light leading-none mt-1">{wx ? `${wx.temp}°` : "--°"}</div>
          </div>
          <div>
            {wxInfo.icon}
            <div className="text-[10.5px] leading-tight font-medium text-white/85">
              {wx ? `${wxInfo.text} · H ${wx.hi}° L ${wx.lo}°` : "Loading weather…"}
            </div>
          </div>
        </motion.div>

        {/* Analog clock (IST) */}
        <motion.div {...enter(0.3)} className="flex-1 glass-dark rounded-[26px] flex items-center justify-center">
          <div className="w-[124px] h-[124px] rounded-full relative flex items-center justify-center bg-[#0c0c14] border border-white/10 shadow-inner">
            {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n) => (
              <div
                key={n}
                className={`absolute text-[10px] font-semibold ${n % 3 === 0 ? "text-white" : "text-white/40"}`}
                style={{ transform: `rotate(${n * 30}deg) translateY(-48px) rotate(-${n * 30}deg)` }}
              >
                {n}
              </div>
            ))}
            <span className="absolute top-[34px] text-[9px] font-bold tracking-wider text-white/35">LKO</span>
            <div className="absolute w-[3px] h-[30px] bg-white rounded-full origin-bottom" style={{ bottom: "50%", transform: `rotate(${hourDeg}deg)` }} />
            <div className="absolute w-[2px] h-[44px] bg-white/85 rounded-full origin-bottom" style={{ bottom: "50%", transform: `rotate(${minuteDeg}deg)` }} />
            <div className="absolute w-[1.5px] h-[48px] bg-amber-400 rounded-full origin-bottom" style={{ bottom: "50%", transform: `rotate(${secondDeg}deg)` }} />
            <div className="w-2 h-2 rounded-full bg-amber-400 z-10 ring-2 ring-[#0c0c14]" />
          </div>
        </motion.div>
      </div>

      {/* Now */}
      <motion.div {...enter(0.4)} className="glass-dark rounded-[26px] p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-bold tracking-wider text-white/40 uppercase">Now</span>
          <span className="flex items-center gap-1.5 text-[10px] text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Active
          </span>
        </div>
        <div className="flex flex-col gap-2.5">
          {now_items.map((it) => (
            <div key={it.title} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${it.color}`}>{it.icon}</div>
              <div className="min-w-0">
                <div className="text-[12px] font-semibold text-white/90 truncate">{it.title}</div>
                <div className="text-[10.5px] text-white/45 truncate">{it.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </aside>
  );
}
