"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BarChart3,
  AlertCircle,
  Building2,
  ClipboardList,
  MessageSquare,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Users,
  Shield,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function LandingPage() {
  return (
    <div className="overflow-x-hidden">
      {/* ── HERO ── */}
      <section
        className="relative min-h-[92vh] flex items-center overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #06122B 0%, #0B1E3D 50%, #1E3A5F 100%)",
        }}
      >
        {/* Dot-grid background pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle, #C9A227 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 70% 50%, rgba(201,162,39,0.08) 0%, transparent 60%)",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* LEFT: copy */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="flex flex-col gap-6"
            >
              {/* Badge */}
              <motion.div variants={fadeUp}>
                <span
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold border"
                  style={{
                    backgroundColor: "rgba(201,162,39,0.12)",
                    borderColor: "rgba(201,162,39,0.35)",
                    color: "#E8C356",
                  }}
                >
                  <Shield className="w-3.5 h-3.5" />
                  สำนักงานส่งเสริมวิสาหกิจขนาดกลางและขนาดย่อม
                </span>
              </motion.div>

              {/* Headline */}
              <motion.div variants={fadeUp}>
                <h1 className="text-5xl sm:text-6xl font-bold leading-tight text-white">
                  วิเคราะห์ธุรกิจ
                  <br />
                  <span className="text-white">SME </span>
                  <span
                    className="relative"
                    style={{ color: "#C9A227" }}
                  >
                    อย่างแม่นยำ
                  </span>
                  <br />
                  <span className="text-white">ด้วย </span>
                  <span
                    className="relative inline-block px-3 py-0.5 rounded-lg font-extrabold"
                    style={{
                      backgroundColor: "#C9A227",
                      color: "#06122B",
                    }}
                  >
                    AI
                  </span>
                </h1>
              </motion.div>

              {/* Subheadline */}
              <motion.p
                variants={fadeUp}
                className="text-lg text-slate-300 leading-relaxed max-w-lg"
              >
                ระบบวิเคราะห์โมเดลธุรกิจตาม Business Model Canvas ระบุปัญหาเชิงลึก
                และแนะนำหน่วยงานภาครัฐที่เหมาะสมกับความต้องการของธุรกิจคุณโดยตรง
              </motion.p>

              {/* CTA buttons */}
              <motion.div variants={fadeUp} className="flex flex-wrap gap-4 pt-2">
                <Link href="/assessment">
                  <Button
                    size="lg"
                    className="text-base font-bold px-8 py-6 rounded-xl shadow-lg gap-2 hover:opacity-90 transition-opacity cursor-pointer"
                    style={{ backgroundColor: "#C9A227", color: "#06122B" }}
                  >
                    เริ่มประเมินธุรกิจ ฟรี
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/admin">
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-base font-semibold px-8 py-6 rounded-xl border-2 bg-transparent hover:bg-white/10 transition-colors cursor-pointer"
                    style={{ borderColor: "rgba(255,255,255,0.4)", color: "white" }}
                  >
                    ดูตัวอย่างผล
                  </Button>
                </Link>
              </motion.div>

              {/* Trust signals */}
              <motion.div
                variants={fadeUp}
                className="flex items-center gap-6 pt-2"
              >
                {[
                  { icon: CheckCircle2, text: "ไม่เสียค่าใช้จ่าย" },
                  { icon: CheckCircle2, text: "ใช้เวลาเพียง 5-10 นาที" },
                  { icon: CheckCircle2, text: "ผลแม่นยำ ปลอดภัย" },
                ].map(({ icon: Icon, text }) => (
                  <div
                    key={text}
                    className="flex items-center gap-1.5 text-sm"
                    style={{ color: "#94a3b8" }}
                  >
                    <Icon className="w-4 h-4" style={{ color: "#C9A227" }} />
                    {text}
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* RIGHT: floating stats card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="hidden lg:flex flex-col gap-4"
            >
              {/* Main card */}
              <div
                className="rounded-2xl p-6 border shadow-2xl"
                style={{
                  backgroundColor: "rgba(255,255,255,0.06)",
                  backdropFilter: "blur(20px)",
                  borderColor: "rgba(255,255,255,0.12)",
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">
                      ผลการวิเคราะห์
                    </p>
                    <p className="text-sm text-white font-semibold mt-0.5">
                      บริษัท ตัวอย่าง จำกัด
                    </p>
                  </div>
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-extrabold"
                    style={{
                      background: "linear-gradient(135deg, #C9A227, #9E7B18)",
                      color: "#06122B",
                    }}
                  >
                    72
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { label: "ด้านการตลาด", pct: 82, color: "#f97316" },
                    { label: "ด้านการเงิน", pct: 65, color: "#ef4444" },
                    { label: "ด้านดิจิทัล", pct: 55, color: "#8b5cf6" },
                  ].map(({ label, pct, color }) => (
                    <div key={label}>
                      <div className="flex justify-between text-xs mb-1">
                        <span style={{ color: "#cbd5e1" }}>{label}</span>
                        <span style={{ color }}>{pct}%</span>
                      </div>
                      <div
                        className="h-1.5 rounded-full overflow-hidden"
                        style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 1, delay: 0.8 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  className="mt-4 pt-4 border-t grid grid-cols-3 gap-3"
                  style={{ borderColor: "rgba(255,255,255,0.08)" }}
                >
                  {[
                    { val: "3", label: "ปัญหาที่พบ" },
                    { val: "2", label: "หน่วยงาน" },
                    { val: "5", label: "คำแนะนำ" },
                  ].map(({ val, label }) => (
                    <div key={label} className="text-center">
                      <div
                        className="text-lg font-bold"
                        style={{ color: "#C9A227" }}
                      >
                        {val}
                      </div>
                      <div className="text-xs" style={{ color: "#64748b" }}>
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge cards */}
              <div className="flex gap-3">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="flex-1 rounded-xl p-4 border"
                  style={{
                    backgroundColor: "rgba(201,162,39,0.1)",
                    borderColor: "rgba(201,162,39,0.25)",
                  }}
                >
                  <TrendingUp
                    className="w-5 h-5 mb-2"
                    style={{ color: "#C9A227" }}
                  />
                  <p className="text-xs text-white font-semibold">
                    แนะนำ สสว.
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    ด้านการตลาด
                  </p>
                </motion.div>
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 3.5,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                  className="flex-1 rounded-xl p-4 border"
                  style={{
                    backgroundColor: "rgba(139,92,246,0.1)",
                    borderColor: "rgba(139,92,246,0.25)",
                  }}
                >
                  <Sparkles
                    className="w-5 h-5 mb-2"
                    style={{ color: "#8b5cf6" }}
                  />
                  <p className="text-xs text-white font-semibold">
                    AI วิเคราะห์แล้ว
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    ความมั่นใจ 88%
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H0Z"
              fill="#f8fafc"
            />
          </svg>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.span
              variants={fadeUp}
              className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1 rounded-full"
              style={{
                color: "#C9A227",
                backgroundColor: "rgba(201,162,39,0.1)",
              }}
            >
              ระบบวิเคราะห์อัจฉริยะ
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="text-4xl font-bold text-slate-900"
            >
              ครบทุกมิติที่ธุรกิจต้องการ
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-3 text-lg text-slate-500 max-w-xl mx-auto"
            >
              ระบบวิเคราะห์แบบองค์รวมตาม Business Model Canvas ทั้ง 9 มิติ
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: BarChart3,
                iconBg: "#dbeafe",
                iconColor: "#2563eb",
                title: "วิเคราะห์โมเดลธุรกิจ",
                desc: "วิเคราะห์ธุรกิจครบทุกด้านตามกรอบ Business Model Canvas ทั้ง Customer Segments, Value Propositions และอีก 7 มิติ เพื่อภาพรวมธุรกิจที่ชัดเจน",
              },
              {
                icon: AlertCircle,
                iconBg: "#ffedd5",
                iconColor: "#ea580c",
                title: "ระบุปัญหาสำคัญ",
                desc: "AI วิเคราะห์คำตอบของคุณเพื่อระบุปัญหาที่ซ่อนอยู่ พร้อมระดับความรุนแรงและคะแนนความเชื่อมั่น ช่วยให้รู้ว่าต้องแก้อะไรก่อน",
              },
              {
                icon: Building2,
                iconBg: "#dcfce7",
                iconColor: "#16a34a",
                title: "แนะนำหน่วยงานที่ควรติดต่อ",
                desc: "จับคู่ปัญหาของธุรกิจกับหน่วยงานรัฐที่เหมาะสม พร้อมช่องทางติดต่อ บริการที่ได้รับ และขั้นตอนต่อไปที่ชัดเจน",
              },
            ].map(({ icon: Icon, iconBg, iconColor, title, desc }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-default"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: iconBg }}
                >
                  <Icon className="w-7 h-7" style={{ color: iconColor }} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.span
              variants={fadeUp}
              className="inline-block text-xs font-bold uppercase tracking-widest mb-3 px-3 py-1 rounded-full"
              style={{
                color: "#0B1E3D",
                backgroundColor: "rgba(11,30,61,0.07)",
              }}
            >
              วิธีการใช้งาน
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="text-4xl font-bold text-slate-900"
            >
              3 ขั้นตอน รู้ผลทันที
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-3 text-lg text-slate-500"
            >
              ใช้เวลาเพียง 5-10 นาที ได้รับการวิเคราะห์เชิงลึกทันที
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="grid md:grid-cols-3 gap-8 relative"
          >
            {/* Connecting dotted line */}
            <div
              className="hidden md:block absolute top-10 left-1/3 right-1/3 h-0.5"
              style={{
                borderTop: "2px dashed #cbd5e1",
                top: "2.5rem",
              }}
            />

            {[
              {
                step: 1,
                icon: ClipboardList,
                title: "กรอกข้อมูลธุรกิจ",
                desc: "ให้ข้อมูลพื้นฐานเกี่ยวกับธุรกิจ เช่น ประเภทธุรกิจ ขนาด และรายได้",
                color: "#0B1E3D",
              },
              {
                step: 2,
                icon: MessageSquare,
                title: "ตอบคำถาม 9 ข้อ",
                desc: "ตอบคำถามเกี่ยวกับโมเดลธุรกิจ ปัญหา และความต้องการในปัจจุบัน",
                color: "#C9A227",
              },
              {
                step: 3,
                icon: Sparkles,
                title: "รับผลการวิเคราะห์",
                desc: "AI ประมวลผลและมอบรายงานวิเคราะห์พร้อมคำแนะนำเชิงปฏิบัติการ",
                color: "#16a34a",
              },
            ].map(({ step, icon: Icon, title, desc, color }) => (
              <motion.div
                key={step}
                variants={fadeUp}
                className="relative flex flex-col items-center text-center"
              >
                <div
                  className="relative z-10 w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-lg"
                  style={{ backgroundColor: color }}
                >
                  <Icon className="w-9 h-9 text-white" />
                  <div
                    className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white border-2 border-white"
                    style={{ backgroundColor: "#06122B" }}
                  >
                    {step}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed max-w-xs">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CREDIBILITY STRIP ── */}
      <section
        className="py-16"
        style={{
          background: "linear-gradient(135deg, #06122B 0%, #0B1E3D 100%)",
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-10"
          >
            <motion.p
              variants={fadeUp}
              className="text-lg text-slate-300"
            >
              ออกแบบสำหรับ{" "}
              <span
                className="font-bold"
                style={{ color: "#C9A227" }}
              >
                SME ไทย กว่า 3.2 ล้านราย
              </span>
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            {[
              {
                icon: Users,
                value: "3.2M+",
                label: "ผู้ประกอบการ SME",
                sub: "ที่ระบบนี้ออกแบบมาเพื่อช่วย",
              },
              {
                icon: Star,
                value: "9",
                label: "คำถามเชิงลึก",
                sub: "ตาม Business Model Canvas",
              },
              {
                icon: Sparkles,
                value: "6",
                label: "หมวดปัญหา",
                sub: "ที่ระบบสามารถระบุและแนะนำได้",
              },
            ].map(({ icon: Icon, value, label, sub }) => (
              <motion.div
                key={label}
                variants={fadeUp}
                className="rounded-2xl p-6 text-center border"
                style={{
                  backgroundColor: "rgba(255,255,255,0.05)",
                  borderColor: "rgba(201,162,39,0.2)",
                }}
              >
                <Icon
                  className="w-8 h-8 mx-auto mb-3"
                  style={{ color: "#C9A227" }}
                />
                <div
                  className="text-4xl font-extrabold mb-1"
                  style={{ color: "#C9A227" }}
                >
                  {value}
                </div>
                <div className="text-white font-semibold">{label}</div>
                <div className="text-slate-400 text-xs mt-1">{sub}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="py-24 bg-slate-50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2
              variants={fadeUp}
              className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-5 leading-tight"
            >
              พร้อมรับรู้จุดแข็ง
              <br />
              <span style={{ color: "#0B1E3D" }}>และจุดที่ต้องพัฒนา</span>
              <span style={{ color: "#C9A227" }}> ?</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-lg text-slate-500 mb-8 leading-relaxed"
            >
              เริ่มต้นการประเมินธุรกิจฟรี ไม่ต้องสมัครสมาชิก
              รับผลการวิเคราะห์เชิงลึกพร้อมคำแนะนำทันที
            </motion.p>
            <motion.div variants={fadeUp} className="flex justify-center gap-4">
              <Link href="/assessment">
                <Button
                  size="lg"
                  className="text-base font-bold px-10 py-6 rounded-xl gap-2 hover:opacity-90 transition-opacity cursor-pointer"
                  style={{ backgroundColor: "#0B1E3D", color: "white" }}
                >
                  เริ่มประเมินธุรกิจ ฟรี
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </motion.div>
            <motion.p
              variants={fadeUp}
              className="mt-6 text-xs text-slate-400"
            >
              * ระบบนี้เป็นต้นแบบ (Prototype) สำหรับการสาธิต
              ข้อมูลและผลการวิเคราะห์ยังไม่ใช่คำแนะนำจากผู้เชี่ยวชาญจริง
            </motion.p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
