"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings,
  Building2,
  Tag,
  FileText,
  AlertTriangle,
  ChevronRight,
  Banknote,
  TrendingUp,
  Cpu,
  GraduationCap,
  Award,
  BarChart3,
  Database,
  Lock,
  Bell,
  Globe,
  CheckCircle2,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { departmentCategories } from "@/data/departments";
import { keywordMappings } from "@/data/keywords";
import { sampleSubmissions } from "@/data/sampleSubmissions";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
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
  return map[iconName] ?? Building2;
}

function getDeptColor(color: string): string {
  const map: Record<string, string> = {
    emerald: "#16a34a",
    blue: "#2563eb",
    violet: "#7c3aed",
    amber: "#d97706",
    rose: "#e11d48",
  };
  return map[color] ?? "#64748b";
}

function getCategoryBadgeStyle(category: string) {
  const map: Record<string, { bg: string; text: string; border: string }> = {
    finance: { bg: "#f0fdf4", text: "#166534", border: "#bbf7d0" },
    marketing_sales: { bg: "#eff6ff", text: "#1d4ed8", border: "#bfdbfe" },
    digital_transformation: { bg: "#f5f3ff", text: "#5b21b6", border: "#ddd6fe" },
    operations: { bg: "#fff7ed", text: "#9a3412", border: "#fed7aa" },
    capability_building: { bg: "#fffbeb", text: "#78350f", border: "#fde68a" },
    standards_expansion: { bg: "#fff1f2", text: "#9f1239", border: "#fecdd3" },
  };
  return map[category] ?? { bg: "#f8fafc", text: "#334155", border: "#e2e8f0" };
}

const categoryLabels: Record<string, string> = {
  finance: "การเงิน",
  marketing_sales: "การตลาด",
  digital_transformation: "ดิจิทัล",
  operations: "ดำเนินงาน",
  capability_building: "ศักยภาพ",
  standards_expansion: "มาตรฐาน",
};

const severityLabels: Record<string, string> = {
  critical: "วิกฤต",
  high: "สูง",
  medium: "ปานกลาง",
  low: "ต่ำ",
};

const severityColors: Record<string, string> = {
  critical: "bg-red-100 text-red-700 border-red-200",
  high: "bg-orange-100 text-orange-700 border-orange-200",
  medium: "bg-amber-100 text-amber-700 border-amber-200",
  low: "bg-green-100 text-green-700 border-green-200",
};

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("departments");

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: "#0B1E3D" }}
              >
                <Settings className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900">
                  Admin Demo Panel
                </h1>
                <p className="text-sm text-slate-500">
                  ระบบจัดการข้อมูล (สำหรับสาธิต)
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-amber-200 bg-amber-50">
              <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span className="text-xs font-semibold text-amber-700">
                Demo Mode — ข้อมูลสำหรับสาธิตเท่านั้น
              </span>
            </div>
          </div>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6 flex flex-wrap gap-1 h-auto rounded-xl p-1 bg-white border border-slate-200 shadow-sm w-full sm:w-auto">
            <TabsTrigger value="departments" className="gap-1.5 rounded-lg text-sm cursor-pointer">
              <Building2 className="w-3.5 h-3.5" />
              หน่วยงาน
            </TabsTrigger>
            <TabsTrigger value="keywords" className="gap-1.5 rounded-lg text-sm cursor-pointer">
              <Tag className="w-3.5 h-3.5" />
              Keyword Mapping
            </TabsTrigger>
            <TabsTrigger value="samples" className="gap-1.5 rounded-lg text-sm cursor-pointer">
              <FileText className="w-3.5 h-3.5" />
              ตัวอย่างข้อมูล
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-1.5 rounded-lg text-sm cursor-pointer">
              <Settings className="w-3.5 h-3.5" />
              การตั้งค่า
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: Departments */}
          <TabsContent value="departments">
            <motion.div
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.08 } } }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-slate-600">
                  {departmentCategories.length} หน่วยงาน
                </p>
                <Badge variant="outline" className="text-xs">
                  Display Only
                </Badge>
              </div>
              {departmentCategories.map((dept) => {
                const DeptIcon = getDeptIcon(dept.icon);
                const iconColor = getDeptColor(dept.color);
                return (
                  <motion.div
                    key={dept.id}
                    variants={fadeUp}
                    className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{
                          backgroundColor: `${iconColor}15`,
                          border: `1.5px solid ${iconColor}30`,
                        }}
                      >
                        <DeptIcon className="w-5 h-5" style={{ color: iconColor }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <h3 className="font-bold text-slate-900">{dept.name}</h3>
                          <span
                            className="text-xs px-2 py-0.5 rounded-full font-semibold border"
                            style={{
                              backgroundColor: `${iconColor}12`,
                              borderColor: `${iconColor}30`,
                              color: iconColor,
                            }}
                          >
                            {dept.id}
                          </span>
                        </div>
                        <p className="text-sm text-slate-500 mb-3 leading-relaxed">
                          {dept.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {dept.services.map((svc) => (
                            <span
                              key={svc}
                              className="inline-flex items-center gap-1 text-xs px-2 py-0.5 bg-slate-50 border border-slate-200 rounded-full text-slate-500"
                            >
                              <ChevronRight className="w-2.5 h-2.5" />
                              {svc}
                            </span>
                          ))}
                        </div>
                        {dept.contacts[0] && (
                          <div className="rounded-lg p-3 bg-slate-50 border border-slate-100 text-xs text-slate-500 flex flex-wrap gap-3">
                            <span>📞 {dept.contacts[0].phone}</span>
                            <span>✉️ {dept.contacts[0].email}</span>
                            <span>🌐 {dept.contacts[0].website}</span>
                            {dept.contacts[0].lineId && (
                              <span>💬 {dept.contacts[0].lineId}</span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </TabsContent>

          {/* TAB 2: Keyword Mapping */}
          <TabsContent value="keywords">
            <motion.div
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.07 } } }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-slate-600">
                  {keywordMappings.length} หมวดคำสำคัญ
                </p>
                <Badge variant="outline" className="text-xs">
                  Read Only
                </Badge>
              </div>
              {keywordMappings.map((mapping) => {
                const style = getCategoryBadgeStyle(mapping.category);
                const label = categoryLabels[mapping.category] ?? mapping.category;
                return (
                  <motion.div
                    key={mapping.category}
                    variants={fadeUp}
                    className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
                  >
                    <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-slate-400" />
                        <span
                          className="text-sm font-bold px-3 py-1 rounded-full border"
                          style={{
                            backgroundColor: style.bg,
                            color: style.text,
                            borderColor: style.border,
                          }}
                        >
                          {label}
                        </span>
                        <span className="text-xs text-slate-400 font-mono">
                          {mapping.category}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-400">Weight:</span>
                        <span
                          className="text-sm font-bold px-2 py-0.5 rounded-lg"
                          style={{
                            backgroundColor: style.bg,
                            color: style.text,
                          }}
                        >
                          {mapping.weight}x
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {mapping.keywords.map((kw) => (
                        <span
                          key={kw}
                          className="text-xs px-2.5 py-1 rounded-lg border font-medium"
                          style={{
                            backgroundColor: style.bg,
                            color: style.text,
                            borderColor: style.border,
                          }}
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-slate-400 mt-3">
                      {mapping.keywords.length} คำสำคัญ
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </TabsContent>

          {/* TAB 3: Sample Submissions */}
          <TabsContent value="samples">
            <motion.div
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.1 } } }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-slate-600">
                  {sampleSubmissions.length} ตัวอย่างข้อมูล
                </p>
                <Badge variant="outline" className="text-xs">
                  Demo Data
                </Badge>
              </div>
              {sampleSubmissions.map((sub) => (
                <motion.div
                  key={sub.id}
                  variants={fadeUp}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
                >
                  {/* Card header */}
                  <div
                    className="px-6 py-4 border-b border-slate-100"
                    style={{ backgroundColor: "rgba(11,30,61,0.02)" }}
                  >
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="text-xs font-bold px-2 py-0.5 rounded-lg font-mono"
                          style={{ backgroundColor: "#0B1E3D", color: "white" }}
                        >
                          {sub.id}
                        </span>
                        <h3 className="font-bold text-slate-900">{sub.company.name}</h3>
                      </div>
                      <span className="text-xs text-slate-400">
                        {new Date(sub.submittedAt).toLocaleDateString("th-TH", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    {/* Company info */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                      {[
                        { label: "ประเภท", value: sub.company.businessType.split("/")[0].trim() },
                        { label: "จังหวัด", value: sub.company.province },
                        { label: "พนักงาน", value: sub.company.employeeCount },
                        { label: "รายได้", value: sub.company.annualRevenue },
                      ].map(({ label, value }) => (
                        <div key={label} className="rounded-lg p-2.5 bg-slate-50">
                          <p className="text-xs text-slate-400 mb-0.5">{label}</p>
                          <p className="text-xs font-semibold text-slate-700">{value}</p>
                        </div>
                      ))}
                    </div>

                    {/* Business summary */}
                    <p className="text-sm text-slate-600 leading-relaxed mb-4 italic">
                      &ldquo;{sub.result.businessSummary}&rdquo;
                    </p>

                    {/* Diagnosed problems */}
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-400 mb-2">
                        ปัญหาที่วิเคราะห์ได้
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {sub.result.diagnosedProblems.map((prob, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border"
                          >
                            <span
                              className={`inline-block w-1.5 h-1.5 rounded-full ${
                                prob.severity === "critical"
                                  ? "bg-red-500"
                                  : prob.severity === "high"
                                  ? "bg-orange-500"
                                  : prob.severity === "medium"
                                  ? "bg-amber-500"
                                  : "bg-green-500"
                              }`}
                            />
                            <span className="font-semibold text-slate-600">{prob.title}</span>
                            <span
                              className={`text-xs px-1.5 py-0.5 rounded-full font-semibold border ${
                                severityColors[prob.severity] ?? severityColors.low
                              }`}
                            >
                              {severityLabels[prob.severity]}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Score & priority */}
                    <div className="mt-4 flex items-center gap-4 pt-4 border-t border-slate-100">
                      <div>
                        <span className="text-xs text-slate-400">Health Score: </span>
                        <span className="text-sm font-bold text-slate-900">
                          {sub.result.overallScore}/100
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-slate-400">Priority: </span>
                        <span
                          className={`text-xs font-bold px-2 py-0.5 rounded-full border ${
                            severityColors[sub.result.priorityLevel] ?? ""
                          }`}
                        >
                          {severityLabels[sub.result.priorityLevel]}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          {/* TAB 4: Settings */}
          <TabsContent value="settings">
            <motion.div
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.07 } } }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-slate-600">การตั้งค่าระบบ</p>
                <Badge variant="outline" className="text-xs">
                  Display Only
                </Badge>
              </div>

              {[
                {
                  icon: Database,
                  title: "ฐานข้อมูล",
                  desc: "จัดการการเชื่อมต่อฐานข้อมูลและการสำรองข้อมูล",
                  status: "เชื่อมต่อแล้ว",
                  statusColor: "text-green-600 bg-green-50 border-green-200",
                  items: [
                    "localStorage (Demo Mode)",
                    "สำรองข้อมูลอัตโนมัติ: ปิดใช้งาน",
                    "ขนาดข้อมูลสูงสุด: 5MB",
                  ],
                },
                {
                  icon: Globe,
                  title: "API & Integration",
                  desc: "การเชื่อมต่อกับระบบภายนอกและ AI Provider",
                  status: "Demo Mode",
                  statusColor: "text-amber-600 bg-amber-50 border-amber-200",
                  items: [
                    "AI Engine: Keyword Scoring (Demo)",
                    "LLM Integration: ยังไม่เปิดใช้งาน",
                    "สสว. API: รอการเชื่อมต่อ",
                  ],
                },
                {
                  icon: Bell,
                  title: "การแจ้งเตือน",
                  desc: "ตั้งค่าการแจ้งเตือนและ email notifications",
                  status: "ปิดใช้งาน",
                  statusColor: "text-slate-500 bg-slate-50 border-slate-200",
                  items: [
                    "Email notifications: ปิด",
                    "In-app notifications: เปิด",
                    "Weekly report: ปิด",
                  ],
                },
                {
                  icon: Lock,
                  title: "ความปลอดภัย",
                  desc: "การตั้งค่าความปลอดภัยและการเข้าถึงระบบ",
                  status: "ปลอดภัย",
                  statusColor: "text-green-600 bg-green-50 border-green-200",
                  items: [
                    "Authentication: Demo bypass",
                    "Data encryption: ไม่มี (Demo)",
                    "Session timeout: ไม่มี (Demo)",
                  ],
                },
              ].map(({ icon: Icon, title, desc, status, statusColor, items }) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-slate-500" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900">{title}</h3>
                        <p className="text-xs text-slate-500">{desc}</p>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full border flex-shrink-0 ${statusColor}`}
                    >
                      {status}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {items.map((item) => (
                      <div key={item} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-slate-300 flex-shrink-0" />
                        <span className="text-sm text-slate-500">{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
