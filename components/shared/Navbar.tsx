"use client";
import Link from "next/link";
import { Shield, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-lg"
            style={{ backgroundColor: "#0B1E3D" }}
          >
            <Shield className="h-5 w-5" style={{ color: "#C9A227" }} />
          </div>
          <div>
            <div
              className="text-sm font-bold leading-tight"
              style={{ color: "#0B1E3D" }}
            >
              สสว.{" "}
              <span style={{ color: "#C9A227" }}>OSMEP</span>
            </div>
            <div className="text-xs text-slate-500 leading-tight">
              SME Diagnostic Platform
            </div>
          </div>
        </Link>

        {/* Center title - hidden on mobile */}
        <div className="hidden md:block text-center">
          <p className="text-xs text-slate-400 font-medium tracking-wide uppercase">
            SME Diagnostic &amp; Advisory Navigator
          </p>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <Link href="/assessment">
            <Button
              size="sm"
              className="text-sm font-semibold px-5 cursor-pointer"
              style={{ backgroundColor: "#0B1E3D", color: "white" }}
            >
              เริ่มประเมิน
            </Button>
          </Link>
          <Link href="/admin">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <Settings className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
