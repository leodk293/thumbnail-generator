import Link from "next/link";

const socialLinks = [
  { label: "X", href: "https://x.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "GitHub", href: "https://github.com" },
];

export function SiteFooter() {
  return (
    <footer className="flex items-center justify-between px-10 py-6 bg-[#060a12]/75">
      <div className="font-['Bebas_Neue'] text-lg tracking-wider">
        Thumb<span className="text-[#22d3ee]">Forge</span>
      </div>
      <p className="text-[0.72rem] text-[#8896aa] tracking-wider">
        © 2026 ThumbForge. All rights reserved.
      </p>
    </footer>
  );
}
