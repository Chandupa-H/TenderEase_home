"use client";

import Link from "next/link";

const FOOTER_LINKS = {
    "Quick Links": [
        { label: "Browse Tenders", href: "/tenders" },
        { label: "How It Works", href: "/#how-it-works" },
        { label: "Register as Vendor", href: "/vendor/registration" },
        { label: "Sign In", href: "/login" },
        { label: "Help / FAQ", href: "/#faq" },
    ],
    "Categories": [
        { label: "Construction", href: "/tenders?cat=construction" },
        { label: "IT & Infrastructure", href: "/tenders?cat=it" },
        { label: "Healthcare", href: "/tenders?cat=healthcare" },
        { label: "Education", href: "/tenders?cat=education" },
        { label: "Logistics", href: "/tenders?cat=logistics" },
    ],
    "Resources": [
        { label: "Tender Guidelines", href: "#" },
        { label: "Bid Templates", href: "#" },
        { label: "Procurement Policy", href: "#" },
        { label: "Vendor Handbook", href: "#" },
        { label: "Contact Support", href: "#" },
    ],
};

const SOCIALS = [
    {
        label: "Facebook",
        icon: <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>,
    },
    {
        label: "Twitter/X",
        icon: <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" /></svg>,
    },
    {
        label: "LinkedIn",
        icon: <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>,
    },
    {
        label: "YouTube",
        icon: <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" /></svg>,
    },
];

export default function Footer() {
    return (
        <footer style={{ background: "#0a1422" }}>
            {/* Newsletter strip */}
            <div
                style={{
                    background: "linear-gradient(135deg, var(--primary) 0%, #8a2d02 100%)",
                    borderTop: "3px solid var(--secondary)",
                    padding: "36px 0",
                }}
            >
                <div className="container-main">
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 24,
                            flexWrap: "wrap",
                        }}
                    >
                        <div>
                            <h3 style={{ fontSize: 18, fontWeight: 700, color: "white", margin: "0 0 4px" }}>
                                Stay Updated on Tender Opportunities
                            </h3>
                            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.68)", margin: 0 }}>
                                Get the latest tenders delivered to your inbox every week.
                            </p>
                        </div>
                        <div style={{ display: "flex", gap: 10, flex: "0 0 auto" }}>
                            <input
                                type="email"
                                placeholder="Your email address"
                                style={{
                                    width: 260,
                                    padding: "10px 16px",
                                    borderRadius: 8,
                                    border: "1.5px solid rgba(255,255,255,0.3)",
                                    background: "rgba(255,255,255,0.12)",
                                    color: "white",
                                    fontSize: 13,
                                    outline: "none",
                                }}
                            />
                            <button
                                style={{
                                    padding: "10px 22px",
                                    borderRadius: 8,
                                    border: "none",
                                    background: "var(--secondary)",
                                    color: "var(--primary)",
                                    fontSize: 13,
                                    fontWeight: 700,
                                    cursor: "pointer",
                                    transition: "opacity 0.2s",
                                    whiteSpace: "nowrap",
                                }}
                                onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "0.88")}
                                onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "1")}
                            >
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main content */}
            <div className="container-main" style={{ padding: "52px 24px 40px" }}>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
                        gap: 40,
                    }}
                >
                    {/* Brand */}
                    <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                            <div style={{ width: 38, height: 38, borderRadius: 10, background: "var(--secondary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                    <polyline points="14 2 14 8 20 8" />
                                    <line x1="16" y1="13" x2="8" y2="13" />
                                    <line x1="16" y1="17" x2="8" y2="17" />
                                </svg>
                            </div>
                            <div style={{ lineHeight: 1 }}>
                                <div style={{ fontSize: 17, fontWeight: 800, color: "white" }}>TenderEase</div>
                                <div style={{ fontSize: 10, fontWeight: 700, color: "var(--secondary)", letterSpacing: "2.5px", textTransform: "uppercase" }}>.lk</div>
                            </div>
                        </div>
                        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.7, marginBottom: 20 }}>
                            Sri Lanka&apos;s most trusted digital tendering platform — connecting government procurement with qualified vendors transparently.
                        </p>
                        {/* Social icons */}
                        <div style={{ display: "flex", gap: 8 }}>
                            {SOCIALS.map((s) => (
                                <a
                                    key={s.label}
                                    href="#"
                                    aria-label={s.label}
                                    style={{
                                        width: 34,
                                        height: 34,
                                        borderRadius: 8,
                                        background: "rgba(255,255,255,0.07)",
                                        border: "1px solid rgba(255,255,255,0.09)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        color: "rgba(255,255,255,0.5)",
                                        textDecoration: "none",
                                        transition: "background 0.2s, color 0.2s, transform 0.2s",
                                    }}
                                    onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "var(--primary)"; (e.currentTarget as HTMLAnchorElement).style.color = "white"; (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)"; }}
                                    onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.5)"; (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)"; }}
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
                        <div key={heading}>
                            <h4
                                style={{
                                    fontSize: 11,
                                    fontWeight: 700,
                                    letterSpacing: "1.2px",
                                    textTransform: "uppercase",
                                    color: "var(--secondary)",
                                    marginBottom: 18,
                                    margin: "0 0 18px",
                                }}
                            >
                                {heading}
                            </h4>
                            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 11 }}>
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", textDecoration: "none", transition: "color 0.2s" }}
                                            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.9)")}
                                            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.45)")}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom bar */}
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "16px 0" }}>
                <div className="container-main" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
                    <p style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", margin: 0 }}>
                        © 2026 TenderEase.lk · All rights reserved · Licensed under the{" "}
                        <span style={{ color: "rgba(255,255,255,0.45)" }}>Sri Lanka Procurement Act</span>
                    </p>
                    <div style={{ display: "flex", gap: 20 }}>
                        {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((label) => (
                            <Link
                                key={label}
                                href="#"
                                style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", textDecoration: "none", transition: "color 0.2s" }}
                                onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.7)")}
                                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.3)")}
                            >
                                {label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
