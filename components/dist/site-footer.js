"use strict";
exports.__esModule = true;
exports.SiteFooter = void 0;
var socialLinks = [
    { label: "X", href: "https://x.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "GitHub", href: "https://github.com" },
];
function SiteFooter() {
    return (React.createElement("footer", { className: "flex items-center justify-between px-10 py-6 bg-[#060a12]/75" },
        React.createElement("div", { className: "font-['Bebas_Neue'] text-lg tracking-wider" },
            "Thumb",
            React.createElement("span", { className: "text-[#22d3ee]" }, "Forge")),
        React.createElement("p", { className: "text-[0.72rem] text-[#8896aa] tracking-wider" }, "\u00A9 2026 ThumbForge. All rights reserved.")));
}
exports.SiteFooter = SiteFooter;
