"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  AlertTriangle,
  Building2,
  MapPin,
  Users,
  TrendingUp,
  Calendar,
  Phone,
  Globe,
  Mail,
  MessageCircle,
  CheckSquare,
  Printer,
  RefreshCcw,
  ChevronRight,
  Sparkles,
  AlertCircle,
  Loader2,
  BadgeCheck,
  Banknote,
  Cpu,
  GraduationCap,
  Award,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { loadResult, clearAll } from "@/lib/store";
import {
  getPriorityLabel,
  getPriorityColor,
  getSeverityLabel,
} from "@/lib/diagnostic";
import type { DiagnosticResult, PriorityLevel } from "@/types";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

const stagger = {
  show: { transition: { staggerChildren: 0.1 } },
};

function getDeptIcon(iconName: string) {
  const map: Record<string, React.ElementType> = {
    Banknote,
    TrendingUp,
    Cpu,
    GraduationCap,
    Award,
    BarChart3,
  };
  const Icon = map[iconName] ?? Building2;
  return Icon;
}

function getDeptColorStyle(color: string): { bg: string; border: string; icon: string } {
  const map: Record<string, { bg: string; border: string; icon: string }> = {
    emerald: { bg: "#f0fdf4", border: "#bbf7d0", icon: "#16a34a" },
    blue: { bg: "#eff6ff", border: "#bfdbfe", icon: "#2563eb" },
    violet: { bg: "#f5f3ff", border: "#ddd6fe", icon: "#7c3aed" },
    amber: { bg: "#fffbeb", border: "#fde68a", icon: "#d97706" },
    rose: { bg: "#fff1f2", border: "#fecdd3", icon: "#e11d48" },
  };
  return map[color] ?? { bg: "#f8fafc", border: "#e2e8f0", icon: "#64748b" };
}

function getSeverityStyle(level: PriorityLevel) {
  const map: Record<PriorityLevel, { border: string; bg: string; badge: string }> = {
    critical: { border: "#ef4444", bg: "#fef2f2", badge: "bg-red-100 text-red-700 border-red-200" },
    high: { border: "#f97316", bg: "#fff7ed", badge: "bg-orange-100 text-orange-700 border-orange-200" },
    medium: { border: "#f59e0b", bg: "#fffbeb", badge: "bg-amber-100 text-amber-700 border-amber-200" },
    low: { border: "#22c55e", bg: "#f0fdf4", badge: "bg-green-100 text-green-700 border-green-200" },
  };
  return map[level] ?? map.low;
}

function getScoreColor(score: number): string {
  if (score >= 75) return "#16a34a";
  if (score >= 55) return "#f59e0b";
  if (score >= 35) return "#f97316";
  return "#ef4444";
}

export default function ResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const r = loadResult();
    if (!r) {
      toast.error("ไม่พบผลการวิเคราะห์ กรุณาเริ่มใหม่");
      router.replace("/assessment");
      return;
    }
    setResult(r);
    setLoading(false);
  }, [router]);

  const handleRestart = () => {
    clearAll();
    router.push("/assessment");
  };

  const handleExport = () => {
    toast.info("ฟีเจอร์นี้จะพร้อมใช้งานในเวอร์ชันถัดไป");
  };

  if (loading || !result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
      </div>
    );
  }

  const { company, businessSummary, diagnosedProblems, priorityLevel, overallScore, recommendedDepartments, recommendations, nextActions } = result;
  const scoreColor = getScoreColor(overallScore);
  const priorityCss = getPriorityColor(priorityLevel);

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold border mb-3"
            style={{
              backgroundColor: "rgba(201,162,39,0.08)",
              borderColor: "rgba(201,162,39,0.3)",
              color: "#C9A227",
            }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            ผลการวิเคราะห์โดย AI — {new Date(result.generatedAt).toLocaleDateString("th-TH", { day: "numeric", month: "long", year: "numeric" })}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            รายงานผลการวิเคราะห์ธุรกิจ
          </h1>
          <p className="text-slate-500 mt-2">Session ID: {result.sessionId}</p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_300px] gap-8 items-start">
          {/* ── MAIN LEFT ── */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="space-y-6"
          >
            {/* A) Business Snapshot */}
            <motion.div
              variants={fadeUp}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
            >
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Building2 className="w-4 h-4 text-slate-400" />
                    <span className="text-xs text-slate-400 uppercase tracking-wide font-semibold">Business Snapshot</span>
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900 mb-3">
                    {company.name}
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                    {[
                      { icon: TrendingUp, label: "ประเภท", value: company.businessType.split("/")[0].trim() },
                      { icon: MapPin, label: "จังหวัด", value: company.province },
                      { icon: Users, label: "พนักงาน", value: company.employeeCount },
                      { icon: Calendar, label: "ดำเนินการ", value: company.operatingYears },
                    ].map(({ icon: Icon, label, value }) => (
                      <div key={label} className="rounded-xl p-3 bg-slate-50">
                        <div className="flex items-center gap-1 mb-1">
                          <Icon className="w-3 h-3 text-slate-400" />
                          <span className="text-xs text-slate-400">{label}</span>
                        </div>
                        <p className="text-xs font-semibold text-slate-700 leading-snug">{value}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{businessSummary}</p>
                </div>
                {/* Score circle */}
                <div className="flex-shrink-0 flex flex-col items-center gap-1">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center border-4 shadow-sm"
                    style={{ borderColor: scoreColor, backgroundColor: `${scoreColor}15` }}
                  >
                    <span className="text-2xl font-extrabold" style={{ color: scoreColor }}>
                      {overallScore}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 font-semibold text-center leading-tight">
                    Health<br />Score
                  </p>
                </div>
              </div>
            </motion.div>

            {/* B) Diagnosed Problems */}
            <motion.div variants={fadeUp}>
              <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-orange-500" />
                ปัญหาที่วิเคราะห์ได้
              </h3>
              <div className="space-y-4">
                {diagnosedProblems.map((prob, i) => {
                  const style = getSeverityStyle(prob.severity);
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-white rounded-2xl border shadow-sm overflow-hidden"
                      style={{ borderColor: style.border }}
                    >
                      <div
                        className="h-1.5"
                        style={{ backgroundColor: style.border }}
                      />
                      <div className="p-5">
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <h4 className="font-bold text-slate-900 text-base leading-snug">
                            {prob.title}
                          </h4>
                          <span
                            className={`flex-shrink-0 text-xs font-bold px-2.5 py-1 rounded-full border ${style.badge}`}
                          >
                            {getSeverityLabel(prob.severity)}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed mb-4">
                          {prob.description}
                        </p>
                        {/* Confidence bar */}
                        <div>
                          <div className="flex justify-between text-xs text-slate-400 mb-1">
                            <span>ความเชื่อมั่น</span>
                            <span className="font-semibold">{prob.confidence}%</span>
                          </div>
                          <Progress value={prob.confidence} className="h-1.5" />
                        </div>
                        {/* Evidence keywords */}
                        {prob.evidenceKeywords.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {prob.evidenceKeywords.map((kw) => (
                              <span
                                key={kw}
                                className="text-xs px-2 py-0.5 rounded-full border"
                                style={{
                                  backgroundColor: style.bg,
                                  borderColor: style.border,
                                  color: "#64748b",
                                }}
                              >
                                {kw}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* C) Recommended Departments */}
            {recommendedDepartments.length > 0 && (
              <motion.div variants={fadeUp}>
                <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <Building2 className="w-5 h-5" style={{ color: "#0B1E3D" }} />
                  หน่วยงานที่แนะนำ
                </h3>
                <div className="space-y-4">
                  {recommendedDepartments.map((dept, i) => {
                    const DeptIcon = getDeptIcon(dept.icon);
                    const cs = getDeptColorStyle(dept.color);
                    const contact = dept.contacts[0];
                    return (
                      <motion.div
                        key={dept.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.12 }}
                        className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
                      >
                        <div className="flex items-start gap-4">
                          <div
                            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: cs.bg, border: `1.5px solid ${cs.border}` }}
                          >
                            <DeptIcon className="w-6 h-6" style={{ color: cs.icon }} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-slate-900 mb-1">{dept.name}</h4>
                            <p className="text-sm text-slate-500 leading-relaxed mb-3">{dept.description}</p>
                            {/* Services */}
                            <div className="grid sm:grid-cols-2 gap-1.5 mb-4">
                              {dept.services.slice(0, 4).map((svc) => (
                                <div key={svc} className="flex items-start gap-1.5">
                                  <ChevronRight className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" style={{ color: cs.icon }} />
                                  <span className="text-xs text-slate-600">{svc}</span>
                                </div>
                              ))}
                            </div>
                            {/* Contact info */}
                            {contact && (
                              <div
                                className="rounded-xl p-4 border"
                                style={{ backgroundColor: cs.bg, borderColor: cs.border }}
                              >
                                <p className="text-xs font-bold text-slate-600 mb-2">{contact.label}</p>
                                <div className="flex flex-wrap gap-3">
                                  <a
                                    href={`tel:${contact.phone}`}
                                    className="flex items-center gap-1.5 text-xs font-semibold rounded-lg px-3 py-1.5 text-white"
                                    style={{ backgroundColor: cs.icon }}
                                  >
                                    <Phone className="w-3 h-3" />
                                    {contact.phone}
                                  </a>
                                  <a
                                    href={contact.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-1.5 text-xs font-semibold rounded-lg px-3 py-1.5 border"
                                    style={{ borderColor: cs.border, color: cs.icon }}
                                  >
                                    <Globe className="w-3 h-3" />
                                    เว็บไซต์
                                  </a>
                                  <a
                                    href={`mailto:${contact.email}`}
                                    className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-700"
                                  >
                                    <Mail className="w-3 h-3" />
                                    {contact.email}
                                  </a>
                                  {contact.lineId && (
                                    <span className="flex items-center gap-1.5 text-xs text-slate-400">
                                      <MessageCircle className="w-3 h-3" />
                                      {contact.lineId}
                                    </span>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* D) Recommendations */}
            {recommendations.length > 0 && (
              <motion.div variants={fadeUp}>
                <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <BadgeCheck className="w-5 h-5 text-green-600" />
                  แนวทางที่ควรทำต่อ
                </h3>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                  <div className="space-y-4">
                    {recommendations.map((rec, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 text-white"
                          style={{ backgroundColor: "#0B1E3D" }}
                        >
                          {i + 1}
                        </div>
                        <p className="text-sm text-slate-700 leading-relaxed pt-0.5">{rec}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* E) Disclaimer */}
            <motion.div
              variants={fadeUp}
              className="rounded-2xl border border-amber-200 bg-amber-50 p-5 flex items-start gap-3"
            >
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-amber-800 leading-relaxed">
                <span className="font-bold">ข้อจำกัดความรับผิดชอบ:</span>{" "}
                ข้อมูลการติดต่อในระบบนี้เป็นข้อมูลตัวอย่าง สำหรับการสาธิตต้นแบบเท่านั้น
                ยังไม่ใช่ข้อมูลจริงของหน่วยงาน ผลการวิเคราะห์ไม่ใช่คำแนะนำจากผู้เชี่ยวชาญจริง
                โปรดใช้ดุลยพินิจในการตัดสินใจ
              </p>
            </motion.div>
          </motion.div>

          {/* ── RIGHT STICKY SIDEBAR ── */}
          <div className="lg:sticky lg:top-24 space-y-4">
            {/* Priority Level */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5"
            >
              <p className="text-xs font-bold uppercase tracking-wide text-slate-400 mb-3">
                ระดับความเร่งด่วน
              </p>
              <div className={`rounded-xl border px-4 py-3 text-center ${priorityCss}`}>
                <div className="text-2xl font-extrabold">
                  {getPriorityLabel(priorityLevel)}
                </div>
                <div className="text-xs mt-0.5 opacity-80 capitalize">
                  {priorityLevel}
                </div>
              </div>
            </motion.div>

            {/* Next Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5"
            >
              <p className="text-xs font-bold uppercase tracking-wide text-slate-400 mb-4">
                ขั้นตอนต่อไป
              </p>
              <div className="space-y-3">
                {nextActions.map((action, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <CheckSquare
                      className="w-4 h-4 flex-shrink-0 mt-0.5"
                      style={{ color: "#C9A227" }}
                    />
                    <p className="text-xs text-slate-600 leading-relaxed">{action}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-2"
            >
              <Button
                onClick={handleExport}
                variant="outline"
                className="w-full gap-2 rounded-xl font-semibold cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                พิมพ์ / Export PDF
              </Button>
              <Button
                onClick={handleRestart}
                className="w-full gap-2 rounded-xl font-semibold cursor-pointer"
                style={{ backgroundColor: "#0B1E3D", color: "white" }}
              >
                <RefreshCcw className="w-4 h-4" />
                เริ่มประเมินใหม่
              </Button>
            </motion.div>

            {/* Score summary mini-card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="rounded-2xl border border-slate-100 shadow-sm p-5 bg-white"
            >
              <p className="text-xs font-bold uppercase tracking-wide text-slate-400 mb-3">
                สรุปผล
              </p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Health Score</span>
                  <span className="font-bold" style={{ color: scoreColor }}>
                    {overallScore}/100
                  </span>
                </div>
                <Progress value={overallScore} className="h-2" />
                <div className="flex justify-between text-xs text-slate-400 pt-1">
                  <span>ปัญหาที่พบ: {diagnosedProblems.length}</span>
                  <span>หน่วยงาน: {recommendedDepartments.length}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
