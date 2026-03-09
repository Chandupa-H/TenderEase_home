"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
    {
        value: "2,500+",
        label: "Registered Vendors",
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
    },
    {
        value: "1,200+",
        label: "Tenders Published",
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
        ),
    },
    {
        value: "4.7 Avg",
        label: "Bids per Tender",
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
        ),
    },
    {
        value: "98%",
        label: "Process Transparency",
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" />
            </svg>
        ),
    },
];

export default function HeroSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section
            ref={sectionRef}
            style={{
                background: "linear-gradient(135deg, #1c0500 0%, #6b2100 35%, var(--primary) 65%, #a83803 100%)",
                paddingTop: 72,
                paddingBottom: 0,
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Background decoration */}
            <div style={{ position: "absolute", top: -120, right: -120, width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(235,180,0,0.10) 0%, transparent 65%)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: 60, left: -80, width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 65%)", pointerEvents: "none" }} />
            {/* Subtle grid */}
            <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)", backgroundSize: "50px 50px", pointerEvents: "none" }} />

            <div className="container-main" style={{ position: "relative", zIndex: 1 }}>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 420px",
                        gap: 64,
                        alignItems: "center",
                    }}
                >
                    {/* LEFT — Text */}
                    <div
                        style={{
                            opacity: visible ? 1 : 0,
                            transform: visible ? "translateY(0)" : "translateY(32px)",
                            transition: "opacity 0.7s ease, transform 0.7s ease",
                            paddingBottom: 72,
                        }}
                    >
                        {/* Tag */}
                        <div
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 8,
                                background: "rgba(235,180,0,0.14)",
                                border: "1px solid rgba(235,180,0,0.28)",
                                color: "var(--secondary)",
                                borderRadius: 100,
                                padding: "5px 14px",
                                fontSize: 11,
                                fontWeight: 700,
                                letterSpacing: "1.5px",
                                textTransform: "uppercase",
                                marginBottom: 22,
                            }}
                        >
                            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--secondary)", boxShadow: "0 0 6px var(--secondary)", display: "inline-block" }} />
                            Sri Lanka&apos;s #1 Tender Platform
                        </div>

                        {/* Heading */}
                        <h1
                            style={{
                                fontSize: "clamp(2rem, 3.8vw, 3.2rem)",
                                fontWeight: 800,
                                color: "white",
                                lineHeight: 1.18,
                                marginBottom: 20,
                                letterSpacing: "-0.5px",
                            }}
                        >
                            Find &amp; Publish<br />
                            <span
                                style={{
                                    background: "linear-gradient(90deg, var(--secondary) 0%, #ffd93d 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}
                            >
                                Government Tenders
                            </span>
                            <br />
                            with Ease
                        </h1>

                        {/* Description */}
                        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.72)", lineHeight: 1.7, maxWidth: 480, marginBottom: 32 }}>
                            Streamline your procurement on Sri Lanka&apos;s most trusted digital
                            tendering platform — connecting government issuers with qualified
                            vendors, transparently and efficiently.
                        </p>

                        {/* Buttons */}
                        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                            <a
                                href="/tenders"
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 8,
                                    padding: "13px 26px",
                                    borderRadius: 10,
                                    background: "var(--secondary)",
                                    color: "var(--primary)",
                                    fontSize: 14,
                                    fontWeight: 700,
                                    textDecoration: "none",
                                    boxShadow: "0 8px 24px rgba(235,180,0,0.35)",
                                    transition: "transform 0.2s, box-shadow 0.2s",
                                }}
                                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 12px 30px rgba(235,180,0,0.45)"; }}
                                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 8px 24px rgba(235,180,0,0.35)"; }}
                            >
                                Browse Tenders
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                                </svg>
                            </a>
                            <a
                                href="/vendor/registration"
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 8,
                                    padding: "13px 26px",
                                    borderRadius: 10,
                                    background: "rgba(255,255,255,0.1)",
                                    border: "1.5px solid rgba(255,255,255,0.22)",
                                    color: "white",
                                    fontSize: 14,
                                    fontWeight: 600,
                                    textDecoration: "none",
                                    backdropFilter: "blur(6px)",
                                    transition: "background 0.2s",
                                }}
                                onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.17)")}
                                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.1)")}
                            >
                                Register as Vendor
                            </a>
                        </div>

                        {/* Trust badges */}
                        <div style={{ display: "flex", gap: 24, marginTop: 32, flexWrap: "wrap" }}>
                            {["Govt. Verified", "ISO Certified", "100% Secure"].map((b) => (
                                <div key={b} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--secondary)" strokeWidth="2.5" strokeLinecap="round">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    <span style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", fontWeight: 500 }}>{b}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT — Stats */}
                    <div
                        style={{
                            opacity: visible ? 1 : 0,
                            transform: visible ? "translateY(0)" : "translateY(32px)",
                            transition: "opacity 0.7s ease 0.18s, transform 0.7s ease 0.18s",
                            paddingBottom: 72,
                            display: "flex",
                            flexDirection: "column",
                            gap: 16,
                        }}
                    >
                        {/* 2×2 grid of stats */}
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                            {STATS.map((stat, i) => (
                                <div
                                    key={stat.label}
                                    style={{
                                        background: "rgba(255,255,255,0.09)",
                                        backdropFilter: "blur(14px)",
                                        WebkitBackdropFilter: "blur(14px)",
                                        border: "1px solid rgba(255,255,255,0.14)",
                                        borderRadius: 16,
                                        padding: "22px 20px",
                                        opacity: visible ? 1 : 0,
                                        transform: visible ? "scale(1)" : "scale(0.88)",
                                        transition: `opacity 0.55s ease ${0.12 + i * 0.09}s, transform 0.55s ease ${0.12 + i * 0.09}s`,
                                        cursor: "default",
                                    }}
                                    onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.14)"; (e.currentTarget as HTMLDivElement).style.transform = "scale(1.03)"; (e.currentTarget as HTMLDivElement).style.transition = "background 0.2s, transform 0.2s"; }}
                                    onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.09)"; (e.currentTarget as HTMLDivElement).style.transform = "scale(1)"; }}
                                >
                                    {/* Icon */}
                                    <div
                                        style={{
                                            width: 38,
                                            height: 38,
                                            borderRadius: 10,
                                            background: "rgba(235,180,0,0.16)",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            color: "var(--secondary)",
                                            marginBottom: 14,
                                        }}
                                    >
                                        {stat.icon}
                                    </div>
                                    {/* Value */}
                                    <div style={{ fontSize: "1.85rem", fontWeight: 800, color: "white", lineHeight: 1, marginBottom: 6 }}>
                                        {stat.value}
                                    </div>
                                    {/* Label */}
                                    <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Bottom bar accent */}
                        <div style={{ height: 3, borderRadius: 2, background: "linear-gradient(90deg, transparent, var(--secondary), transparent)", margin: "0 20px" }} />
                    </div>
                </div>
            </div>

            {/* Wave divider */}
            <div style={{ lineHeight: 0, marginTop: -2 }}>
                <svg viewBox="0 0 1440 56" fill="white" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 56 }}>
                    <path d="M0,28 C400,56 1040,0 1440,28 L1440,56 L0,56 Z" />
                </svg>
            </div>
        </section>
    );
}
