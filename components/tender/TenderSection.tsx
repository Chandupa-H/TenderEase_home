"use client";

import Link from "next/link";

const TENDERS = [
    {
        title: "Primary School Renovation — 12 Sites",
        category: "Construction",
        issuer: "Education Ministry",
        value: "$5.2M",
        deadline: "Apr 20, 2026",
        status: "Open",
    },
    {
        title: "National Data Centre Build-Out",
        category: "IT & Infrastructure",
        issuer: "ICT Authority",
        value: "$22.8M",
        deadline: "May 5, 2026",
        status: "Open",
    },
    {
        title: "Medical Equipment Supply — 40 Hospitals",
        category: "Healthcare",
        issuer: "Health Department",
        value: "$11.4M",
        deadline: "Apr 28, 2026",
        status: "Pending",
    },
    {
        title: "Urban Street Lighting Upgrade",
        category: "Electrical",
        issuer: "City Council",
        value: "$3.6M",
        deadline: "Mar 30, 2026",
        status: "Closed",
    },
    {
        title: "Port Logistics System Modernization",
        category: "Logistics",
        issuer: "Port Authority",
        value: "$44.0M",
        deadline: "May 14, 2026",
        status: "Open",
    },
];

const CATEGORY_COLORS: Record<string, { color: string; bg: string }> = {
    "Construction": { color: "#953002", bg: "rgba(149,48,2,0.08)" },
    "IT & Infrastructure": { color: "#1d4ed8", bg: "rgba(29,78,216,0.08)" },
    "Healthcare": { color: "#047857", bg: "rgba(4,120,87,0.08)" },
    "Electrical": { color: "#b45309", bg: "rgba(180,83,9,0.08)" },
    "Logistics": { color: "#6d28d9", bg: "rgba(109,40,217,0.08)" },
};

const STATUS_STYLES: Record<string, React.CSSProperties> = {
    Open: { background: "#dcfce7", color: "#15803d", border: "1px solid #86efac" },
    Pending: { background: "#fef9c3", color: "#92400e", border: "1px solid #fde68a" },
    Closed: { background: "#fee2e2", color: "#991b1b", border: "1px solid #fca5a5" },
};

function CategoryTag({ name }: { name: string }) {
    const c = CATEGORY_COLORS[name] || { color: "#525252", bg: "#f5f5f5" };
    return (
        <span
            style={{
                fontSize: 12,
                fontWeight: 600,
                color: c.color,
                background: c.bg,
                borderRadius: 6,
                padding: "3px 9px",
                display: "inline-block",
            }}
        >
            {name}
        </span>
    );
}

function StatusBadge({ status }: { status: string }) {
    return (
        <span
            style={{
                ...STATUS_STYLES[status],
                fontSize: 12,
                fontWeight: 600,
                borderRadius: 20,
                padding: "4px 12px",
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
            }}
        >
            <span
                style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: status === "Open" ? "#15803d" : status === "Pending" ? "#92400e" : "#991b1b",
                    display: "inline-block",
                    flexShrink: 0,
                }}
            />
            {status}
        </span>
    );
}

export default function TenderSection() {
    return (
        <section style={{ padding: "80px 0 96px", background: "white" }}>
            <div className="container-main">
                {/* Section Header */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "flex-end",
                        justifyContent: "space-between",
                        marginBottom: 32,
                    }}
                >
                    <div>
                        <div
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 6,
                                background: "rgba(149,48,2,0.08)",
                                color: "var(--primary)",
                                borderRadius: 100,
                                padding: "4px 12px",
                                fontSize: 11,
                                fontWeight: 700,
                                letterSpacing: "1px",
                                textTransform: "uppercase",
                                marginBottom: 10,
                            }}
                        >
                            <span
                                style={{
                                    width: 7,
                                    height: 7,
                                    borderRadius: "50%",
                                    background: "var(--primary)",
                                    display: "inline-block",
                                    animation: "pulse-dot 1.6s ease infinite",
                                }}
                            />
                            Live Now
                        </div>
                        <h2
                            style={{
                                fontSize: "1.9rem",
                                fontWeight: 800,
                                color: "#1a1a1a",
                                letterSpacing: "-0.3px",
                                margin: 0,
                            }}
                        >
                            Latest Tenders
                        </h2>
                    </div>

                    <Link
                        href="/tenders"
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                            fontSize: 13,
                            fontWeight: 600,
                            color: "var(--primary)",
                            textDecoration: "none",
                            padding: "8px 16px",
                            borderRadius: 8,
                            border: "1.5px solid rgba(149,48,2,0.2)",
                            transition: "background 0.2s",
                        }}
                        onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "rgba(149,48,2,0.05)")}
                        onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "transparent")}
                    >
                        View All Tenders
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            <line x1="5" y1="12" x2="19" y2="12" />
                            <polyline points="12 5 19 12 12 19" />
                        </svg>
                    </Link>
                </div>

                {/* Table card */}
                <div
                    style={{
                        borderRadius: 16,
                        overflow: "hidden",
                        border: "1px solid #e8e8e8",
                        boxShadow: "0 2px 16px rgba(0,0,0,0.05)",
                        background: "white",
                    }}
                >
                    {/* Table header */}
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "2fr 1.1fr 1.2fr 100px 110px 90px 90px",
                            padding: "12px 24px",
                            background: "#f8f8f8",
                            borderBottom: "1px solid #ebebeb",
                        }}
                    >
                        {["Tender Title", "Category", "Issuer", "Est. Value", "Deadline", "Status", "Action"].map((h) => (
                            <span
                                key={h}
                                style={{
                                    fontSize: 11,
                                    fontWeight: 700,
                                    color: "#a0a0a0",
                                    textTransform: "uppercase",
                                    letterSpacing: "0.7px",
                                }}
                            >
                                {h}
                            </span>
                        ))}
                    </div>

                    {/* Rows */}
                    {TENDERS.map((tender, i) => (
                        <div
                            key={tender.title}
                            style={{
                                display: "grid",
                                gridTemplateColumns: "2fr 1.1fr 1.2fr 100px 110px 90px 90px",
                                padding: "18px 24px",
                                alignItems: "center",
                                borderBottom: i < TENDERS.length - 1 ? "1px solid #f3f3f3" : "none",
                                transition: "background 0.18s",
                                cursor: "pointer",
                            }}
                            onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.background = "#fafafa")}
                            onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.background = "transparent")}
                        >
                            {/* Title */}
                            <div>
                                <span style={{ fontSize: 14, fontWeight: 600, color: "#1a1a1a" }}>
                                    {tender.title}
                                </span>
                            </div>

                            {/* Category */}
                            <div>
                                <CategoryTag name={tender.category} />
                            </div>

                            {/* Issuer */}
                            <div style={{ fontSize: 13, color: "#555", fontWeight: 500 }}>
                                {tender.issuer}
                            </div>

                            {/* Value */}
                            <div style={{ textAlign: "right" }}>
                                <span style={{ fontSize: 14, fontWeight: 700, color: "#1a1a1a" }}>{tender.value}</span>
                            </div>

                            {/* Deadline */}
                            <div>
                                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#a0a0a0" strokeWidth="2" strokeLinecap="round">
                                        <rect x="3" y="4" width="18" height="18" rx="2" />
                                        <line x1="16" y1="2" x2="16" y2="6" />
                                        <line x1="8" y1="2" x2="8" y2="6" />
                                        <line x1="3" y1="10" x2="21" y2="10" />
                                    </svg>
                                    <span style={{ fontSize: 13, color: "#555" }}>{tender.deadline}</span>
                                </div>
                            </div>

                            {/* Status */}
                            <div>
                                <StatusBadge status={tender.status} />
                            </div>

                            {/* Action */}
                            <div>
                                {tender.status === "Open" ? (
                                    <button
                                        style={{
                                            fontSize: 12,
                                            fontWeight: 700,
                                            color: "white",
                                            background: "var(--primary)",
                                            border: "none",
                                            borderRadius: 8,
                                            padding: "7px 16px",
                                            cursor: "pointer",
                                            transition: "opacity 0.2s, transform 0.2s",
                                            whiteSpace: "nowrap",
                                        }}
                                        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "0.88"; (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)"; }}
                                        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "1"; (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)"; }}
                                    >
                                        Bid Now
                                    </button>
                                ) : (
                                    <span style={{ fontSize: 12, fontWeight: 600, color: "#bbb" }}>{tender.status}</span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }
      `}</style>
        </section>
    );
}
