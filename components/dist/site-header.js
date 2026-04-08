"use strict";
exports.__esModule = true;
exports.SiteHeader = void 0;
var link_1 = require("next/link");
function SiteHeader() {
    return (React.createElement("header", { className: "sticky py-5 top-0 z-40 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl" },
        React.createElement("nav", { className: "fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-10 h-[60px] bg-[#060a12]/75 backdrop-blur-lg border-b border-white/10" },
            React.createElement("div", { className: "font-['Bebas_Neue'] text-2xl tracking-wider text-[#f1f5f9]" },
                "Thumb",
                React.createElement("span", { className: "text-[#22d3ee]" }, "Forge")),
            React.createElement("ul", { className: "hidden md:flex gap-8 list-none" }, ["Features", "Showcase", "Pricing"].map(function (link) { return (React.createElement("li", { key: link },
                React.createElement("a", { href: "#", className: "text-[0.8rem] font-medium text-[#8896aa] uppercase tracking-[0.08em] transition-colors hover:text-[#f1f5f9]" }, link))); })),
            React.createElement(link_1["default"], { href: "/create", className: "flex items-center gap-2 px-5 py-2 border border-white/15 rounded-full text-[0.8rem] font-semibold text-[#f1f5f9] bg-white/5 transition-all hover:bg-cyan-400/10 hover:border-cyan-400/40" },
                React.createElement("svg", { className: "w-4 h-4 stroke-current fill-none stroke-2", viewBox: "0 0 24 24" },
                    React.createElement("path", { d: "M5 12h14M12 5l7 7-7 7" })),
                "Start creating"))));
}
exports.SiteHeader = SiteHeader;
