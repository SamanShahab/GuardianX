export const userStats = [
  { label: "Security score", value: "94", suffix: "/100", change: "+4.2%", icon: "shield", tone: "green" },
  { label: "Total scans", value: "128", change: "+12 this week", icon: "scan", tone: "blue" },
  { label: "Warnings", value: "03", change: "Needs review", icon: "warning", tone: "amber" },
  { label: "High risk", value: "01", change: "1 open finding", icon: "alert", tone: "red" }
];

export const scanModules = [
  { name: "URL Phishing Analyzer", description: "Check suspicious links and domains.", icon: "link", status: "Ready", path: "/app/url-scanner" },
  { name: "Email Phishing Analyzer", description: "Analyze email content and embedded links.", icon: "mail", status: "Ready", path: "/app/email-scanner" },
  { name: "File Security Scanner", description: "Inspect files and known file hashes.", icon: "file", status: "Ready", path: "/app/file-scanner" },
  { name: "QR Code Scanner", description: "Decode QR codes and inspect extracted URLs.", icon: "qr", status: "Ready", path: "/app/qr-scanner" },
  { name: "Email Breach Checker", description: "Check known breach exposure.", icon: "breach", status: "Ready", path: "/app/breach-checker" },
  { name: "Password Security Checker", description: "Review password strength and exposure.", icon: "key", status: "Ready", path: "/app/password-checker" },
  { name: "IP Reputation Analyzer", description: "Review IP reputation and abuse signals.", icon: "globe", status: "Ready", path: "/app/ip-analyzer" },
  { name: "Attack Correlation Engine", description: "Review related events and incidents.", icon: "network", status: "Ready", path: "/app/incidents" }
];

export const activity = [
  { title: "URL analysis completed", detail: "hxxps://secure-account-check.example", time: "Today, 10:42 AM", risk: "High", color: "red" },
  { title: "Email analysis completed", detail: "Invoice notification — sender mismatch", time: "Today, 09:18 AM", risk: "Medium", color: "amber" },
  { title: "IP reputation checked", detail: "203.0.113.42", time: "Yesterday, 04:35 PM", risk: "Low", color: "green" },
  { title: "File hash checked", detail: "SHA-256 reputation lookup", time: "Yesterday, 02:11 PM", risk: "Safe", color: "green" }
];

export const adminUsers = [
  { name: "Ayesha Khan", email: "ayesha@example.com", role: "User", status: "Active", scans: 42 },
  { name: "Hamza Ali", email: "hamza@example.com", role: "User", status: "Active", scans: 27 },
  { name: "Sara Ahmed", email: "sara@example.com", role: "User", status: "Review", scans: 16 },
  { name: "Demo Admin", email: "admin@guardianx.local", role: "Admin", status: "Active", scans: 128 }
];

export const adminEvents = [
  { event: "Multiple suspicious URLs submitted", user: "Ayesha Khan", severity: "High", time: "10:42 AM" },
  { event: "Email flagged for sender mismatch", user: "Hamza Ali", severity: "Medium", time: "09:18 AM" },
  { event: "IP reputation lookup", user: "Sara Ahmed", severity: "Low", time: "Yesterday" }
];
