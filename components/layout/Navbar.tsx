"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

const NAV_LINKS = [
    { label: "Home", href: "/" },
    { label: "Tenders", href: "/tenders" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Help / FAQ", href: "/#faq" },
];

export default function Navbar() {
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [activeLink, setActiveLink] = useState("Home");
    const [scrolled, setScrolled] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (searchOpen && inputRef.current) inputRef.current.focus();
    }, [searchOpen]);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <nav
            className="w-full sticky top-0 z-50 transition-all duration-300"
            style={{
                background: "white",
                borderBottom: scrolled ? "1px solid #e5e5e5" : "1px solid #ededed",
                boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.08)" : "none",
            }}
        >
            <div className="container-main">
                {/* Main row */}
                <div className="flex items-center justify-center" style={{ height: 56, position: "relative" }}>
                    {/* Centered links */}
                    <div className="flex items-center" style={{ gap: 4 }}>
                        {NAV_LINKS.map((link) => {
                            const isActive = activeLink === link.label;
                            return (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setActiveLink(link.label)}
                                    style={{
                                        position: "relative",
                                        padding: "8px 18px",
                                        fontSize: 14,
                                        fontWeight: isActive ? 600 : 500,
                                        color: isActive ? "var(--primary)" : "#525252",
                                        borderRadius: 8,
                                        textDecoration: "none",
                                        transition: "color 0.2s, background 0.2s",
                                        background: isActive ? "rgba(149,48,2,0.06)" : "transparent",
                                    }}
                                    onMouseEnter={(e) => {
                                        if (!isActive) (e.currentTarget as HTMLAnchorElement).style.background = "#f5f5f5";
                                    }}
                                    onMouseLeave={(e) => {
                                        if (!isActive) (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
                                    }}
                                >
                                    {link.label}
                                    {isActive && (
                                        <span
                                            style={{
                                                position: "absolute",
                                                bottom: 2,
                                                left: "50%",
                                                transform: "translateX(-50%)",
                                                width: 20,
                                                height: 3,
                                                background: "var(--primary)",
                                                borderRadius: 2,
                                                display: "block",
                                            }}
                                        />
                                    )}
                                </Link>
                            );
                        })}

                        {/* Separator */}
                        <div style={{ width: 1, height: 18, background: "#e0e0e0", margin: "0 8px" }} />

                        {/* Search toggle */}
                        <button
                            onClick={() => { setSearchOpen((p) => !p); if (searchOpen) setSearchQuery(""); }}
                            aria-label="Toggle search"
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: 36,
                                height: 36,
                                borderRadius: 8,
                                border: "none",
                                cursor: "pointer",
                                background: searchOpen ? "rgba(149,48,2,0.08)" : "transparent",
                                color: searchOpen ? "var(--primary)" : "#737373",
                                transition: "background 0.2s, color 0.2s",
                            }}
                            onMouseEnter={(e) => { if (!searchOpen) (e.currentTarget as HTMLButtonElement).style.background = "#f5f5f5"; }}
                            onMouseLeave={(e) => { if (!searchOpen) (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}
                        >
                            {searchOpen ? (
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            ) : (
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                                    <circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>

                {/* Expandable search bar */}
                <div
                    style={{
                        overflow: "hidden",
                        maxHeight: searchOpen ? 72 : 0,
                        opacity: searchOpen ? 1 : 0,
                        transform: searchOpen ? "translateY(0)" : "translateY(-6px)",
                        transition: "max-height 0.35s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease, transform 0.3s ease",
                        borderTop: searchOpen ? "1px solid #f0f0f0" : "none",
                    }}
                >
                    <div style={{ padding: "12px 0", display: "flex", gap: 10, maxWidth: 600, margin: "0 auto" }}>
                        <div
                            className="flex items-center"
                            style={{
                                flex: 1,
                                gap: 10,
                                padding: "0 14px",
                                height: 42,
                                borderRadius: 10,
                                border: "1.5px solid var(--primary)",
                                background: "#fafafa",
                                boxShadow: "0 0 0 3px rgba(149,48,2,0.07)",
                            }}
                        >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.2" strokeLinecap="round">
                                <circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <input
                                ref={inputRef}
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search tenders, categories, issuers…"
                                style={{ flex: 1, border: "none", background: "transparent", outline: "none", fontSize: 14, color: "#1a1a1a" }}
                                onKeyDown={(e) => e.key === "Escape" && setSearchOpen(false)}
                            />
                            {searchQuery && (
                                <button onClick={() => setSearchQuery("")} style={{ border: "none", background: "none", cursor: "pointer", color: "#a0a0a0", padding: 0, display: "flex" }}>
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                                        <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                                    </svg>
                                </button>
                            )}
                        </div>
                        <button
                            style={{
                                padding: "0 20px",
                                height: 42,
                                borderRadius: 10,
                                border: "none",
                                background: "var(--primary)",
                                color: "white",
                                fontSize: 14,
                                fontWeight: 600,
                                cursor: "pointer",
                                whiteSpace: "nowrap",
                                transition: "opacity 0.2s",
                            }}
                            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "0.88")}
                            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "1")}
                        >
                            Search
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
