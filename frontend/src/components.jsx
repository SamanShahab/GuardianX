import React from "react";
import {
  Shield, ScanSearch, AlertTriangle, ShieldAlert, Link as LinkIcon, Mail,
  FileSearch, QrCode, KeyRound, Globe, Network, LayoutDashboard, History,
  Bell, UserRound, Users, Activity, Settings, BarChart3, Search, Menu,
  LogOut, ChevronDown, ArrowUpRight, CircleCheck, CircleAlert, LockKeyhole,
  Server, Eye, Filter, Download, Plus, X
} from "lucide-react";

const iconMap = {
  shield: Shield, scan: ScanSearch, warning: AlertTriangle, alert: ShieldAlert,
  link: LinkIcon, mail: Mail, file: FileSearch, qr: QrCode, key: KeyRound,
  breach: Shield, globe: Globe, network: Network, dashboard: LayoutDashboard,
  history: History, bell: Bell, profile: UserRound, users: Users, activity: Activity,
  settings: Settings, chart: BarChart3, search: Search, server: Server
};

export function Icon({ name, size = 18, ...props }) {
  const Comp = iconMap[name] || Shield;
  return <Comp size={size} strokeWidth={1.8} {...props} />;
}

export function Brand({ compact = false }) {
  return <div className="brand">
    <div className="brand-mark"><Shield size={22} /></div>
    {!compact && <div><div className="brand-name">Guardian<span>X</span></div><div className="brand-sub">DIGITAL SECURITY</div></div>}
  </div>;
}

export function StatCard({ item }) {
  return <div className="stat-card">
    <div className={`stat-icon ${item.tone}`}><Icon name={item.icon} size={19}/></div>
    <div className="stat-label">{item.label}</div>
    <div className="stat-value">{item.value}<small>{item.suffix || ""}</small></div>
    <div className="stat-change">{item.change}</div>
  </div>;
}

export function SectionHeading({ eyebrow, title, description, action }) {
  return <div className="section-heading">
    <div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description && <p>{description}</p>}</div>
    {action}
  </div>;
}

export function RiskBadge({ value }) {
  const cls = value?.toLowerCase() === "high" ? "danger" : value?.toLowerCase() === "medium" ? "warning" : "success";
  return <span className={`risk-badge ${cls}`}><span/> {value}</span>;
}

export function EmptyScanPanel({ title, description, placeholder, buttonText = "Analyze now", onSubmit, input, setInput, multiline = false }) {
  return <div className="scanner-card">
    <div className="scanner-icon"><ScanSearch size={23}/></div>
    <h2>{title}</h2><p>{description}</p>
    {multiline
      ? <textarea value={input} onChange={e=>setInput(e.target.value)} placeholder={placeholder} rows={7}/>
      : <input value={input} onChange={e=>setInput(e.target.value)} placeholder={placeholder}/>}
    <button className="btn-primary" onClick={onSubmit}><ScanSearch size={16}/>{buttonText}</button>
    <div className="demo-note"><LockKeyhole size={14}/> Demo interface — detection API will be connected in the next phase.</div>
  </div>;
}
