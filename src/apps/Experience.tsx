import { Briefcase, ShieldCheck, Terminal as TerminalIcon } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      title: "SME Ecosystem Intern",
      company: "Wadhwani Foundation – National Entrepreneurship Network (NEN) · Accelerate Programme, Lucknow",
      date: "Dec 2026 – Present",
      badge: "Current Role",
      points: [
        "Source and onboard manufacturing SMEs for the Wadhwani Accelerate programme, engaging business owners and building relationships with industry associations and local business networks.",
        "Support SMEs in accessing growth opportunities, industry experts and technology solutions; coordinate workshops, roundtables and networking events.",
        "Maintain SME databases, engagement trackers and periodic reports; drive stakeholder follow-ups against sourcing and onboarding targets."
      ]
    },
    {
      title: "Founder Office (On-site)",
      company: "Ecofone",
      date: "Sep 2026 – Dec 2026",
      badge: "Operations & Strategy",
      points: [
        "Worked with a 30-member team across Tech, Marketing and Sales, overseeing daily operations and coordinating cross-department execution.",
        "Proposed new business models and strategic changes to scale revenue; helped restructure plans to improve efficiency.",
        "Identified and secured AWS startup programme benefits to reduce hosting and database costs (~₹3,000/month).",
        "Helped build an enterprise-grade, GST-compliant billing software for the Indian market and redesigned the company website."
      ]
    },
    {
      title: "Project Associate",
      company: "Hundred Plus (Setu, Startup School Platform)",
      date: "Sep 2026 – Dec 2026",
      badge: "Remote Execution",
      points: [
        "Managed Setu's operations remotely, handling project coordination, execution and stakeholder communication; owned product direction and delivery."
      ]
    },
    {
      title: "Founder Office Intern",
      company: "Hundred Plus (Setu, Startup School Platform)",
      date: "Feb 2026 – Sep 2026",
      badge: "0 → 1 Product Launch",
      points: [
        "Co-built Setu LMS 0→1, owning product architecture, feature scoping, GTM, UI/UX and in-house development.",
        "Built the website and 5+ startup ecosystem tools end-to-end; compiled 10,000+ structured records across VCs, incubators, grants and events.",
        "Secured $1,000 in AWS credits by researching startup programmes and driving the application and onboarding process.",
        "Co-organised 3 events (200+ participants each), managing outreach, logistics, stakeholder coordination and on-ground execution."
      ]
    },
    {
      title: "Social Media & Marketing Intern",
      company: "Feeding Trends",
      date: "Nov 2025 – Jan 2026",
      badge: "Growth Analytics",
      points: [
        "Managed social media for Indian Golf Premier League (IGLP) and major players, growing engagement through data-driven content strategy and optimised posting schedules."
      ]
    },
    {
      title: "Growth & Marketing Intern",
      company: "TradeVed",
      date: "Aug 2025 – Oct 2025",
      badge: "Campaign Strategy",
      points: [
        "Designed and ran a 30-day multi-platform campaign (Instagram, Reddit, Ghost, LinkedIn, publications) that drove 20,000+ interactions.",
        "Built brand presence through creator collaborations, influencer outreach and offline activations."
      ]
    }
  ];

  const positionsOfResponsibility = [
    {
      role: "Head, Documentation, Research & Design",
      org: "Tesseract Club, IIT Madras",
      year: "2025",
      desc: "Led 1 flagship event end-to-end and drafted sponsorship proposals and execution plans for 5+ events; owned research, design and club documentation."
    },
    {
      role: "Documentation Coordinator",
      org: "Boundless Travel Society, IIT Madras",
      year: "2025 – 2026",
      desc: "Managed 12+ events (May 2025–26), covering itinerary design, pre/post-event drafting, on-ground management, planning and official record maintenance."
    }
  ];

  return (
    <div className="p-4 sm:p-7 font-mono text-emerald-400 h-full overflow-y-auto custom-scrollbar space-y-8 select-text">
      {/* Terminal Command Header */}
      <div className="border-b border-emerald-500/20 pb-4">
        <p className="text-xs sm:text-sm text-emerald-300/80 flex items-center gap-2">
          <TerminalIcon size={14} className="text-purple-400" />
          <span className="text-purple-400 font-bold">ishaan@macbook-pro</span>:~$ cat experience.txt
        </p>
        <p className="text-xs text-white/50 mt-1 font-sans">
          SME Ecosystem Intern @ Wadhwani Foundation (NEN) · ex-Ecofone, Setu · IIM-B & IIT-M
        </p>
      </div>

      {/* Professional Experience List */}
      <div className="space-y-8">
        {experiences.map((exp, i) => (
          <div key={i} className="border-l-2 border-emerald-500/40 pl-4 sm:pl-5 relative group">
            <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-emerald-400 group-hover:scale-150 transition-transform" />
            
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
              <h3 className="text-base sm:text-lg font-bold text-white tracking-wide">
                {exp.title}
              </h3>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-sans">
                {exp.badge}
              </span>
            </div>

            <div className="text-xs sm:text-sm text-cyan-300 mb-3 flex flex-wrap justify-between items-center gap-1 font-medium">
              <span className="flex items-center gap-1.5">
                <Briefcase size={13} /> {exp.company}
              </span>
              <span className="text-white/60 text-xs font-mono">{exp.date}</span>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-white/80 font-sans">
              {exp.points.map((point, j) => (
                <li key={j} className="leading-relaxed flex items-start gap-2">
                  <span className="text-emerald-400 mt-1 text-xs">▸</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Positions of Responsibility Section */}
      <div className="pt-6 border-t border-emerald-500/20">
        <h3 className="text-base sm:text-lg font-bold text-white mb-4 flex items-center gap-2">
          <ShieldCheck size={18} className="text-cyan-400" />
          <span>Positions of Responsibility (IIT Madras)</span>
        </h3>

        <div className="space-y-4">
          {positionsOfResponsibility.map((pos, k) => (
            <div key={k} className="bg-black/40 border border-white/10 rounded-xl p-4 font-sans space-y-1.5">
              <div className="flex flex-wrap justify-between items-center text-xs sm:text-sm">
                <h4 className="font-bold text-white">{pos.role}</h4>
                <span className="text-emerald-400 font-mono text-xs">{pos.year}</span>
              </div>
              <p className="text-xs text-blue-300 font-medium">{pos.org}</p>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed pt-1">{pos.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Terminal Prompt Footer */}
      <div className="pt-4 flex items-center animate-pulse text-xs text-emerald-300/70">
        <span>ishaan@macbook-pro:~ $</span>
        <div className="w-2 h-4 bg-emerald-400 ml-2" />
      </div>
    </div>
  );
}
