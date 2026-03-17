"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Building2,
  Edit3,
  Sparkles,
  Loader2,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  MapPin,
  Users,
  TrendingUp,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { loadAssessment, saveResult } from "@/lib/store";
import { runDiagnostic } from "@/lib/diagnostic";
import type { AssessmentState } from "@/types";

export default function ReviewPage() {
  const router = useRouter();
  const [state, setState] = useState<AssessmentState | null>(null);
  const [expandedQ, setExpandedQ] = useState<Record<number, boolean>>({});
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    const saved = loadAssessment();
    if (!saved || !saved.completedAt) {
      toast.error("ไม่พบข้อมูลการประเมิน กรุณาเริ่มใหม่");
      router.replace("/assessment");
      return;
    }
    setState(saved);
    // expand all by default
    const exp: Record<number, boolean> = {};
    saved.answers.forEach((a) => (exp[a.questionId] = false));
    setExpandedQ(exp);
  }, [router]);

  const toggleQ = (id: number) =>
    setExpandedQ((p) => ({ ...p, [id]: !p[id] }));

  const handleAnalyze = () => {
    if (!state) return;
    setAnalyzing(true);
    toast.loading("กำลังวิเคราะห์ธุรกิจด้วย AI...", { id: "analyzing" });

    setTimeout(() => {
      try {
        const result = runDiagnostic(state.company, state.answers);
        saveResult(result);
        toast.success("วิเคราะห์สำเร็จ!", { id: "analyzing" });
        router.push("/result");
      } catch {
        toast.error("เกิดข้อผิดพลาด กรุณาลองใหม่", { id: "analyzing" });
        setAnalyzing(false);
      }
    }, 2200);
  };

  const questionLabels = [
    "กลุ่มลูกค้าหลัก",
    "สินค้า / บริการหลัก",
    "ข้อได้เปรียบเชิงแข่งขัน",
    "ช่องทางการขาย",
    "ปัญหาด้านลูกค้า",
    "แหล่งรายได้",
    "โครงสร้างต้นทุน",
    "ทรัพยากรที่ขาด",
    "ความต้องการเร่งด่วน",
  ];

  if (!state) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
      </div>
    );
  }

  const { company, answers } = state;
  const filledAnswers = answers.filter((a) => a.answer.trim().length > 0);

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3"
            style={{
              backgroundColor: "rgba(201,162,39,0.1)",
              color: "#C9A227",
            }}
          >
            ขั้นตอนสุดท้าย
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900">
            ตรวจสอบข้อมูลก่อนวิเคราะห์
          </h1>
          <p className="text-slate-500 mt-2">
            ตรวจสอบข้อมูลให้ถูกต้องก่อนให้ AI วิเคราะห์ธุรกิจของคุณ
          </p>
        </motion.div>

        {/* Company Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-5"
        >
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: "#0B1E3D" }}
              >
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">ข้อมูลกิจการ</h2>
                <p className="text-xs text-slate-400">ข้อมูลพื้นฐาน</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push("/assessment")}
              className="gap-1.5 rounded-lg text-xs cursor-pointer"
            >
              <Edit3 className="w-3 h-3" />
              แก้ไข
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="col-span-2 sm:col-span-3">
              <p className="text-xs text-slate-400 mb-0.5">ชื่อกิจการ</p>
              <p className="font-bold text-lg text-slate-900">{company.name}</p>
            </div>
            {[
              { icon: TrendingUp, label: "ประเภทธุรกิจ", value: company.businessType },
              { icon: MapPin, label: "จังหวัด", value: company.province },
              { icon: Users, label: "พนักงาน", value: company.employeeCount },
              { icon: TrendingUp, label: "รายได้ต่อปี", value: company.annualRevenue },
              { icon: Calendar, label: "ระยะเวลา", value: company.operatingYears },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label}>
                <p className="text-xs text-slate-400 flex items-center gap-1 mb-0.5">
                  <Icon className="w-3 h-3" />
                  {label}
                </p>
                <p className="text-sm font-semibold text-slate-700">{value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Answers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-5"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-bold text-slate-900">คำตอบทั้ง 9 ข้อ</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                ตอบแล้ว {filledAnswers.length} / 9 ข้อ
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push("/assessment")}
              className="gap-1.5 rounded-lg text-xs cursor-pointer"
            >
              <Edit3 className="w-3 h-3" />
              แก้ไข
            </Button>
          </div>

          <div className="space-y-3">
            {answers.map((ans, idx) => {
              const label = questionLabels[idx] ?? `คำถามที่ ${idx + 1}`;
              const hasAnswer = ans.answer.trim().length > 0;
              const isOpen = expandedQ[ans.questionId];
              return (
                <div
                  key={ans.questionId}
                  className="rounded-xl border border-slate-100 overflow-hidden"
                >
                  <button
                    onClick={() => toggleQ(ans.questionId)}
                    className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                          hasAnswer
                            ? "bg-green-100 text-green-600"
                            : "bg-red-100 text-red-500"
                        }`}
                      >
                        {hasAnswer ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                      </div>
                      <span className="text-sm font-semibold text-slate-700">
                        {idx + 1}. {label}
                      </span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 border-t border-slate-100">
                      {hasAnswer ? (
                        <p className="text-sm text-slate-600 leading-relaxed mt-3">
                          {ans.answer}
                        </p>
                      ) : (
                        <p className="text-sm text-red-400 mt-3 italic">
                          ยังไม่ได้ตอบคำถามนี้
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="rounded-xl p-4 border border-amber-200 bg-amber-50 mb-6"
        >
          <p className="text-xs text-amber-700 leading-relaxed">
            <span className="font-bold">หมายเหตุ:</span>{" "}
            ระบบนี้เป็นต้นแบบ (Prototype) สำหรับการสาธิต
            ผลการวิเคราะห์เป็นเพียงข้อมูลเบื้องต้นและไม่ใช่คำแนะนำจากผู้เชี่ยวชาญจริง
          </p>
        </motion.div>

        {/* Analyze button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Button
            onClick={handleAnalyze}
            disabled={analyzing || filledAnswers.length < 9}
            className="w-full py-6 text-lg font-bold rounded-2xl gap-3 shadow-lg hover:opacity-90 transition-opacity cursor-pointer"
            style={{ backgroundColor: "#0B1E3D", color: "white" }}
          >
            {analyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                กำลังวิเคราะห์ธุรกิจ...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" style={{ color: "#C9A227" }} />
                วิเคราะห์ด้วย AI
              </>
            )}
          </Button>
          {filledAnswers.length < 9 && (
            <p className="text-center text-xs text-red-500 mt-2">
              กรุณาตอบครบทั้ง 9 ข้อก่อนวิเคราะห์
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
