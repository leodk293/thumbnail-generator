"use client";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import googleLogo from "../public/google-logo.png";
import { signInWithGoogle, signOut } from "@/utils/auth";
import { useState, useEffect } from "react";
import { createClient } from "@/utils/supabase/client";
import type { User } from "@supabase/supabase-js";

export function SiteHeader() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
      <nav className="flex items-center justify-between px-4 sm:px-6 lg:px-10 h-16 sm:h-[60px]">
        <Link href="/">
          <div className="font-['Bebas_Neue'] text-xl sm:text-2xl tracking-wider text-[#f1f5f9]">
            Thumb<span className="text-[#22d3ee]">Forge</span>
          </div>
        </Link>
        
        <ul className="hidden md:flex gap-4 lg:gap-8 list-none">
          {["Features", "Showcase", "Pricing"].map((link) => (
            <li key={link}>
              <Link
                href="#"
                className="text-xs sm:text-[0.8rem] font-medium text-[#8896aa] uppercase tracking-[0.08em] transition-colors hover:text-[#f1f5f9]"
              >
                {link}
              </Link>
            </li>
          ))}
        </ul>
        
        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <>
              <Button
                onClick={signOut}
                className="hidden sm:flex flex-row justify-center items-center border border-white/15 rounded-full text-xs sm:text-[0.8rem] font-semibold text-[#f1f5f9] px-3 py-2 bg-white/5 transition-all hover:bg-cyan-400/10 hover:border-cyan-400/40"
              >
                {user.user_metadata?.avatar_url && (
                  <Image
                    width={24}
                    height={24}
                    src={user.user_metadata.avatar_url}
                    alt="User avatar"
                    className="w-4 h-4 mr-2 rounded-full"
                  />
                )}
                <span className="hidden lg:inline">{user.email}</span>
              </Button>
              <Button
                onClick={signOut}
                className="text-xs sm:text-[0.8rem] font-semibold text-[#f1f5f9] px-3 py-2 border border-white/15 rounded-full bg-white/5 transition-all hover:bg-cyan-400/10 hover:border-cyan-400/40"
              >
                Logout
              </Button>
            </>
          ) : (
            <Button
              onClick={signInWithGoogle}
              className="flex flex-row justify-center items-center border border-white/15 rounded-full text-xs sm:text-[0.8rem] font-semibold text-[#f1f5f9] px-3 py-2 bg-white/5 transition-all hover:bg-cyan-400/10 hover:border-cyan-400/40"
            >
              <Image
                width={30}
                height={30}
                src={googleLogo.src}
                alt="Google logo"
                className="w-4 h-4 mr-2"
              />
              <p>Login</p>
            </Button>
          )}
        </div>
      </nav>
    </header>
  );
}
