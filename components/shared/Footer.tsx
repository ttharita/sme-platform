import Link from "next/link";
import { Shield, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="border-t border-slate-200 bg-white"
      style={{ marginTop: "auto" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-lg flex-shrink-0"
              style={{ backgroundColor: "#0B1E3D" }}
            >
              <Shield className="h-5 w-5" style={{ color: "#C9A227" }} />
            </div>
            <div>
              <div className="text-sm font-bold" style={{ color: "#0B1E3D" }}>
                สสว. SME Diagnostic & Advisory Navigator
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                ระบบวิเคราะห์ธุรกิจและแนะนำแนวทางการสนับสนุน สำหรับ SME ไทย
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500">
            <Link href="/" className="hover:text-slate-800 transition-colors">
              หน้าแรก
            </Link>
            <Link
              href="/assessment"
              className="hover:text-slate-800 transition-colors"
            >
              เริ่มประเมิน
            </Link>
            <Link
              href="/admin"
              className="hover:text-slate-800 transition-colors"
            >
              Admin Demo
            </Link>
            <a
              href="https://www.sme.go.th"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-slate-800 transition-colors"
            >
              www.sme.go.th
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-slate-400">
            © 2567 สำนักงานส่งเสริมวิสาหกิจขนาดกลางและขนาดย่อม (สสว.) — ต้นแบบระบบเพื่อการสาธิต
          </p>
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs border"
            style={{
              backgroundColor: "rgba(201,162,39,0.08)",
              borderColor: "rgba(201,162,39,0.3)",
              color: "#9E7B18",
            }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 inline-block animate-pulse" />
            Prototype Demo — ข้อมูลสำหรับการสาธิตเท่านั้น
          </div>
        </div>
      </div>
    </footer>
  );
}
