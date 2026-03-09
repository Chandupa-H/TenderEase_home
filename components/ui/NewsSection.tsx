"use client";

import { useState } from "react";

const NEWS_ITEMS = [
    {
        date: "March 5, 2026",
        tag: "NEWS",
        title: "Government Launches New e-Procurement Framework for 2026",
        excerpt: "The Ministry of Finance announces a comprehensive digital procurement strategy to enhance transparency and efficiency across all public tenders.",
        accent: "#1e3a5f",
        emoji: "🏛️",
    },
    {
        date: "March 3, 2026",
        tag: "NEWS",
        title: "ICT Authority Partners with TenderEase to Streamline IT Tenders",
        excerpt: "A strategic partnership enabling seamless submission and evaluation of technology-related procurement bids nationwide.",
        accent: "#3b1f5e",
        emoji: "💻",
    },
    {
        date: "Feb 24, 2026",
        tag: "NEWS",
        title: "Record Number of SMEs Win Government Contracts in Q1 2026",
        excerpt: "Small and medium enterprises secured 42% of government contracts, a historic milestone for local procurement.",
        accent: "#1a3d2b",
        emoji: "📈",
    },
];

const EVENTS_ITEMS = [
    {
        date: "March 20, 2026",
        tag: "EVENT",
        title: "Annual Government Procurement Summit 2026",
        excerpt: "Join 500+ procurement officials and vendors at Sri Lanka's largest tendering conference.",
        accent: "#3d2d0a",
        emoji: "🎤",
    },
    {
        date: "April 5, 2026",
        tag: "EVENT",
        title: "Vendor Registration Workshop — Western Province",
        excerpt: "Free workshop helping small businesses navigate the e-tender registration process.",
        accent: "#1a1e42",
        emoji: "🎓",
    },
    {
        date: "April 18, 2026",
        tag: "EVENT",
        title: "Bid Writing Masterclass with Industry Experts",
        excerpt: "Learn proven strategies to craft winning bid proposals from seasoned procurement specialists.",
        accent: "#2a1a10",
        emoji: "✍️",
    },
];

type Article = typeof NEWS_ITEMS[0];

function NewsCard({ item, index }: { item: Article; index: number }) {
    const [hovered, setHovered] = useState(false);

    return (
        <article
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                borderRadius: 16,
                overflow: "hidden",
                background: "#172033",
                border: hovered ? "1px solid rgba(235,180,0,0.25)" : "1px solid rgba(255,255,255,0.06)",
                transform: hovered ? "translateY(-4px)" : "translateY(0)",
                boxShadow: hovered ? "0 16px 48px rgba(0,0,0,0.3)" : "0 2px 12px rgba(0,0,0,0.2)",
                transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
                display: "flex",
                flexDirection: "column",
                cursor: "pointer",
            }}
        >
            {/* Image area */}
            <div
                style={{
                    height: 180,
                    background: `linear-gradient(135deg, ${item.accent} 0%, #0d1826 100%)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    flexShrink: 0,
                }}
            >
                {/* Large emoji as visual */}
                <span style={{ fontSize: 56, filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.4))", userSelect: "none" }}>
                    {item.emoji}
                </span>
                {/* date + tag overlay */}
                <div
                    style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        padding: "24px 16px 12px",
                        background: "linear-gradient(to top, rgba(13,24,38,0.95) 0%, transparent 100%)",
                    }}
                >
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontSize: 11, fontWeight: 600, color: "var(--secondary)" }}>{item.date}</span>
                        <span style={{ width: 3, height: 3, borderRadius: "50%", background: "rgba(255,255,255,0.3)", display: "inline-block" }} />
                        <span
                            style={{
                                fontSize: 10,
                                fontWeight: 700,
                                letterSpacing: "1.5px",
                                textTransform: "uppercase",
                                color: "var(--secondary)",
                                background: "rgba(235,180,0,0.15)",
                                padding: "2px 7px",
                                borderRadius: 4,
                            }}
                        >
                            {item.tag}
                        </span>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div style={{ padding: "18px 20px 20px", display: "flex", flexDirection: "column", flex: 1 }}>
                <h3
                    style={{
                        fontSize: 15,
                        fontWeight: 700,
                        color: "white",
                        lineHeight: 1.45,
                        marginBottom: 10,
                        transition: "color 0.2s",
                        color: hovered ? "#fde68a" : "white",
                    } as React.CSSProperties}
                >
                    {item.title}
                </h3>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.52)", lineHeight: 1.65, marginBottom: 16, flex: 1 }}>
                    {item.excerpt}
                </p>
                <button
                    style={{
                        alignSelf: "flex-start",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        fontSize: 12,
                        fontWeight: 600,
                        color: hovered ? "var(--secondary)" : "rgba(255,255,255,0.7)",
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        padding: 0,
                        transition: "color 0.2s",
                    }}
                >
                    View Now
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                    </svg>
                </button>
            </div>
        </article>
    );
}

export default function NewsSection() {
    const [activeTab, setActiveTab] = useState<"news" | "events">("news");
    const items = activeTab === "news" ? NEWS_ITEMS : EVENTS_ITEMS;

    return (
        <section
            style={{
                padding: "80px 0 96px",
                background: "#0d1826",
                position: "relative",
            }}
        >
            {/* Subtle top border accent */}
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg, var(--primary), var(--secondary), var(--primary))" }} />

            <div className="container-main">
                {/* Header row */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: 40,
                    }}
                >
                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                        <h2 style={{ fontSize: "1.9rem", fontWeight: 800, color: "white", margin: 0, letterSpacing: "-0.3px" }}>
                            News &amp; Updates
                        </h2>
                        <button
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 6,
                                fontSize: 12,
                                fontWeight: 600,
                                color: "rgba(255,255,255,0.6)",
                                background: "rgba(255,255,255,0.07)",
                                border: "1px solid rgba(255,255,255,0.1)",
                                borderRadius: 8,
                                padding: "7px 14px",
                                cursor: "pointer",
                                transition: "background 0.2s, color 0.2s",
                            }}
                            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.12)"; (e.currentTarget as HTMLButtonElement).style.color = "white"; }}
                            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.6)"; }}
                        >
                            View all
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                                <line x1="5" y1="12" x2="19" y2="12" />
                                <polyline points="12 5 19 12 12 19" />
                            </svg>
                        </button>
                    </div>

                    {/* Tab toggle */}
                    <div
                        style={{
                            display: "flex",
                            background: "rgba(255,255,255,0.06)",
                            border: "1px solid rgba(255,255,255,0.09)",
                            borderRadius: 10,
                            padding: 4,
                            gap: 2,
                        }}
                    >
                        {(["news", "events"] as const).map((tab) => {
                            const isActive = activeTab === tab;
                            return (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    style={{
                                        padding: "7px 20px",
                                        borderRadius: 7,
                                        border: "none",
                                        fontSize: 13,
                                        fontWeight: 600,
                                        cursor: "pointer",
                                        background: isActive ? "var(--primary)" : "transparent",
                                        color: isActive ? "white" : "rgba(255,255,255,0.5)",
                                        transition: "background 0.2s, color 0.2s",
                                        textTransform: "capitalize",
                                    }}
                                >
                                    {tab === "news" ? "News" : "Events"}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Cards grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: 20,
                    }}
                >
                    {items.map((item, i) => (
                        <NewsCard key={item.title} item={item} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
