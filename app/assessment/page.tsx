"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Building2,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import {
  questions,
  businessTypeOptions,
  provinceOptions,
  employeeCountOptions,
  annualRevenueOptions,
  operatingYearsOptions,
} from "@/data/questions";
import { saveAssessment, loadAssessment } from "@/lib/store";
import type { CompanyProfile, AssessmentAnswer, AssessmentState } from "@/types";

const TOTAL_STEPS = 10; // 0 = profile, 1-9 = questions

const slideVariants = {
  enterFromRight: { x: 60, opacity: 0 },
  enterFromLeft: { x: -60, opacity: 0 },
  center: { x: 0, opacity: 1 },
  exitToLeft: { x: -60, opacity: 0 },
  exitToRight: { x: 60, opacity: 0 },
};

export default function AssessmentPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");
  const [company, setCompany] = useState<CompanyProfile>({
    name: "",
    businessType: "",
    province: "",
    employeeCount: "",
    annualRevenue: "",
    operatingYears: "",
  });
  const [answers, setAnswers] = useState<AssessmentAnswer[]>(
    questions.map((q) => ({ questionId: q.id, key: q.key, answer: "" }))
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  // Load existing state
  useEffect(() => {
    const saved = loadAssessment();
    if (saved) {
      setCompany(saved.company);
      setAnswers(saved.answers);
      setCurrentStep(saved.currentStep ?? 0);
    }
  }, []);

  // Auto-save
  const saveProgress = useCallback(
    (step: number) => {
      const state: AssessmentState = {
        company,
        answers,
        currentStep: step,
      };
      saveAssessment(state);
    },
    [company, answers]
  );

  const validateStep = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 0) {
      if (!company.name.trim()) newErrors.name = "กรุณากรอกชื่อกิจการ";
      if (!company.businessType) newErrors.businessType = "กรุณาเลือกประเภทธุรกิจ";
      if (!company.province) newErrors.province = "กรุณาเลือกจังหวัด";
      if (!company.employeeCount) newErrors.employeeCount = "กรุณาเลือกจำนวนพนักงาน";
      if (!company.annualRevenue) newErrors.annualRevenue = "กรุณาเลือกช่วงรายได้";
      if (!company.operatingYears) newErrors.operatingYears = "กรุณาเลือกระยะเวลาดำเนินกิจการ";
    } else {
      const qIdx = currentStep - 1;
      const ans = answers[qIdx]?.answer ?? "";
      if (ans.trim().length < 10) {
        newErrors[`q${currentStep}`] = "กรุณาตอบคำถามอย่างน้อย 10 ตัวอักษร";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const goNext = () => {
    if (!validateStep()) {
      toast.error("กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    }

    if (currentStep === TOTAL_STEPS - 1) {
      // Last step -> save and go to review
      setSaving(true);
      const state: AssessmentState = {
        company,
        answers,
        currentStep: TOTAL_STEPS - 1,
        completedAt: new Date().toISOString(),
      };
      saveAssessment(state);
      toast.success("บันทึกข้อมูลสำเร็จ!");
      setTimeout(() => router.push("/review"), 600);
      return;
    }

    setDirection("forward");
    const nextStep = currentStep + 1;
    saveProgress(nextStep);
    setCurrentStep(nextStep);
  };

  const goBack = () => {
    if (currentStep === 0) return;
    setDirection("backward");
    const prevStep = currentStep - 1;
    saveProgress(prevStep);
    setCurrentStep(prevStep);
  };

  const updateAnswer = (questionId: number, key: string, value: string) => {
    setAnswers((prev) =>
      prev.map((a) => (a.questionId === questionId ? { ...a, answer: value } : a))
    );
  };

  const progressPercent = Math.round((currentStep / (TOTAL_STEPS - 1)) * 100);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top progress bar */}
      <div
        className="sticky top-16 z-40 border-b border-slate-100 bg-white/95 backdrop-blur px-4 py-3"
      >
        <div className="mx-auto max-w-5xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-600">
              ขั้นตอนที่{" "}
              <span className="font-bold" style={{ color: "#0B1E3D" }}>
                {currentStep + 1}
              </span>{" "}
              / {TOTAL_STEPS}
            </span>
            <span className="text-sm text-slate-400">{progressPercent}% เสร็จสิ้น</span>
          </div>
          <Progress value={progressPercent} className="h-2" />
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-[260px_1fr] gap-8">
          {/* LEFT SIDEBAR: step navigation */}
          <aside className="hidden lg:flex flex-col gap-1">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 px-3">
              ขั้นตอนทั้งหมด
            </p>
            {/* Step 0: Company profile */}
            <button
              onClick={() => {
                if (currentStep > 0) {
                  setDirection("backward");
                  setCurrentStep(0);
                }
              }}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                currentStep === 0
                  ? "text-white font-semibold"
                  : "text-slate-500 hover:bg-slate-100"
              }`}
              style={
                currentStep === 0
                  ? { backgroundColor: "#0B1E3D" }
                  : {}
              }
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  currentStep === 0
                    ? "bg-white text-[#0B1E3D]"
                    : currentStep > 0
                    ? "bg-green-100 text-green-600"
                    : "bg-slate-200 text-slate-500"
                }`}
              >
                {currentStep > 0 ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <Building2 className="w-3 h-3" />
                )}
              </div>
              <span className="text-sm leading-tight">ข้อมูลกิจการ</span>
            </button>

            {/* Steps 1-9 */}
            {questions.map((q, idx) => {
              const stepNum = idx + 1;
              const isActive = currentStep === stepNum;
              const isCompleted = currentStep > stepNum;
              const isPast = currentStep > idx;
              return (
                <button
                  key={q.id}
                  onClick={() => {
                    if (isPast || isCompleted) {
                      setDirection(currentStep > stepNum ? "backward" : "forward");
                      setCurrentStep(stepNum);
                    }
                  }}
                  disabled={!isPast && !isCompleted && !isActive}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                    isActive
                      ? "text-white font-semibold"
                      : isPast || isCompleted
                      ? "text-slate-600 hover:bg-slate-100 cursor-pointer"
                      : "text-slate-300 cursor-default"
                  }`}
                  style={isActive ? { backgroundColor: "#0B1E3D" } : {}}
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                      isActive
                        ? "bg-white text-[#0B1E3D]"
                        : isCompleted
                        ? "bg-green-100 text-green-600"
                        : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : stepNum}
                  </div>
                  <span className="text-sm leading-tight line-clamp-2">
                    {q.bmc_pillar}
                  </span>
                </button>
              );
            })}
          </aside>

          {/* MAIN CONTENT */}
          <div className="flex-1">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentStep}
                initial={
                  direction === "forward"
                    ? slideVariants.enterFromRight
                    : slideVariants.enterFromLeft
                }
                animate={slideVariants.center}
                exit={
                  direction === "forward"
                    ? slideVariants.exitToLeft
                    : slideVariants.exitToRight
                }
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                {currentStep === 0 ? (
                  /* Company profile form */
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: "#0B1E3D" }}
                      >
                        <Building2 className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-slate-900">
                          ข้อมูลกิจการ
                        </h2>
                        <p className="text-sm text-slate-500">
                          กรอกข้อมูลพื้นฐานของธุรกิจคุณ
                        </p>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      {/* Business Name */}
                      <div className="sm:col-span-2">
                        <Label className="text-sm font-semibold text-slate-700 mb-1.5 block">
                          ชื่อกิจการ / ชื่อร้าน *
                        </Label>
                        <input
                          type="text"
                          placeholder="เช่น ร้านข้าวแกงเจ้าเก่า, บริษัท ดีไซน์ไทย จำกัด"
                          value={company.name}
                          onChange={(e) =>
                            setCompany((p) => ({ ...p, name: e.target.value }))
                          }
                          className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors ${
                            errors.name
                              ? "border-red-300 bg-red-50"
                              : "border-slate-200 bg-slate-50 focus:border-[#0B1E3D] focus:bg-white"
                          }`}
                        />
                        {errors.name && (
                          <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                        )}
                      </div>

                      {/* Business Type */}
                      <div>
                        <Label className="text-sm font-semibold text-slate-700 mb-1.5 block">
                          ประเภทธุรกิจ *
                        </Label>
                        <Select
                          value={company.businessType}
                          onValueChange={(v) =>
                            setCompany((p) => ({ ...p, businessType: v ?? "" }))
                          }
                        >
                          <SelectTrigger
                            className={`rounded-xl ${errors.businessType ? "border-red-300" : ""}`}
                          >
                            <SelectValue placeholder="เลือกประเภทธุรกิจ" />
                          </SelectTrigger>
                          <SelectContent>
                            {businessTypeOptions.map((opt) => (
                              <SelectItem key={opt} value={opt}>
                                {opt}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.businessType && (
                          <p className="text-red-500 text-xs mt-1">{errors.businessType}</p>
                        )}
                      </div>

                      {/* Province */}
                      <div>
                        <Label className="text-sm font-semibold text-slate-700 mb-1.5 block">
                          จังหวัดที่ตั้งกิจการ *
                        </Label>
                        <Select
                          value={company.province}
                          onValueChange={(v) =>
                            setCompany((p) => ({ ...p, province: v ?? "" }))
                          }
                        >
                          <SelectTrigger
                            className={`rounded-xl ${errors.province ? "border-red-300" : ""}`}
                          >
                            <SelectValue placeholder="เลือกจังหวัด" />
                          </SelectTrigger>
                          <SelectContent className="max-h-60">
                            {provinceOptions.map((opt) => (
                              <SelectItem key={opt} value={opt}>
                                {opt}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.province && (
                          <p className="text-red-500 text-xs mt-1">{errors.province}</p>
                        )}
                      </div>

                      {/* Employee Count */}
                      <div>
                        <Label className="text-sm font-semibold text-slate-700 mb-1.5 block">
                          จำนวนพนักงาน *
                        </Label>
                        <Select
                          value={company.employeeCount}
                          onValueChange={(v) =>
                            setCompany((p) => ({ ...p, employeeCount: v ?? "" }))
                          }
                        >
                          <SelectTrigger
                            className={`rounded-xl ${errors.employeeCount ? "border-red-300" : ""}`}
                          >
                            <SelectValue placeholder="เลือกจำนวนพนักงาน" />
                          </SelectTrigger>
                          <SelectContent>
                            {employeeCountOptions.map((opt) => (
                              <SelectItem key={opt} value={opt}>
                                {opt}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.employeeCount && (
                          <p className="text-red-500 text-xs mt-1">{errors.employeeCount}</p>
                        )}
                      </div>

                      {/* Annual Revenue */}
                      <div>
                        <Label className="text-sm font-semibold text-slate-700 mb-1.5 block">
                          รายได้ต่อปี (โดยประมาณ) *
                        </Label>
                        <Select
                          value={company.annualRevenue}
                          onValueChange={(v) =>
                            setCompany((p) => ({ ...p, annualRevenue: v ?? "" }))
                          }
                        >
                          <SelectTrigger
                            className={`rounded-xl ${errors.annualRevenue ? "border-red-300" : ""}`}
                          >
                            <SelectValue placeholder="เลือกช่วงรายได้" />
                          </SelectTrigger>
                          <SelectContent>
                            {annualRevenueOptions.map((opt) => (
                              <SelectItem key={opt} value={opt}>
                                {opt}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.annualRevenue && (
                          <p className="text-red-500 text-xs mt-1">{errors.annualRevenue}</p>
                        )}
                      </div>

                      {/* Operating Years */}
                      <div className="sm:col-span-2">
                        <Label className="text-sm font-semibold text-slate-700 mb-1.5 block">
                          ระยะเวลาดำเนินกิจการ *
                        </Label>
                        <Select
                          value={company.operatingYears}
                          onValueChange={(v) =>
                            setCompany((p) => ({ ...p, operatingYears: v ?? "" }))
                          }
                        >
                          <SelectTrigger
                            className={`rounded-xl ${errors.operatingYears ? "border-red-300" : ""}`}
                          >
                            <SelectValue placeholder="เลือกระยะเวลา" />
                          </SelectTrigger>
                          <SelectContent>
                            {operatingYearsOptions.map((opt) => (
                              <SelectItem key={opt} value={opt}>
                                {opt}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.operatingYears && (
                          <p className="text-red-500 text-xs mt-1">{errors.operatingYears}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Question card */
                  (() => {
                    const qIdx = currentStep - 1;
                    const q = questions[qIdx];
                    const ans = answers[qIdx];
                    const errKey = `q${currentStep}`;
                    return (
                      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                        {/* BMC Pillar badge */}
                        <span
                          className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
                          style={{
                            backgroundColor: "rgba(201,162,39,0.1)",
                            color: "#C9A227",
                          }}
                        >
                          {q.bmc_pillar}
                        </span>

                        <h2 className="text-2xl font-bold text-slate-900 mb-2 leading-snug">
                          {q.question}
                        </h2>
                        <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                          {q.hint}
                        </p>

                        <textarea
                          rows={6}
                          placeholder={q.placeholder}
                          value={ans?.answer ?? ""}
                          onChange={(e) =>
                            updateAnswer(q.id, q.key, e.target.value)
                          }
                          className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors resize-none leading-relaxed ${
                            errors[errKey]
                              ? "border-red-300 bg-red-50"
                              : "border-slate-200 bg-slate-50 focus:border-[#0B1E3D] focus:bg-white"
                          }`}
                        />
                        <div className="flex items-center justify-between mt-2">
                          {errors[errKey] ? (
                            <p className="text-red-500 text-xs">{errors[errKey]}</p>
                          ) : (
                            <p className="text-slate-400 text-xs">
                              ตอบอย่างน้อย 10 ตัวอักษร
                            </p>
                          )}
                          <p className="text-slate-400 text-xs">
                            {ans?.answer?.length ?? 0} ตัวอักษร
                          </p>
                        </div>

                        {/* Hint box */}
                        <div
                          className="mt-4 rounded-xl p-4 border"
                          style={{
                            backgroundColor: "rgba(11,30,61,0.03)",
                            borderColor: "rgba(11,30,61,0.08)",
                          }}
                        >
                          <p className="text-xs text-slate-500 font-medium mb-1">
                            ตัวอย่างคำตอบ:
                          </p>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            {q.placeholder}
                          </p>
                        </div>
                      </div>
                    );
                  })()
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between mt-6">
              <Button
                variant="outline"
                onClick={goBack}
                disabled={currentStep === 0}
                className="gap-2 rounded-xl px-6 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                ย้อนกลับ
              </Button>

              <Button
                onClick={goNext}
                disabled={saving}
                className="gap-2 rounded-xl px-8 font-semibold cursor-pointer"
                style={{ backgroundColor: "#0B1E3D", color: "white" }}
              >
                {saving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    กำลังบันทึก...
                  </>
                ) : currentStep === TOTAL_STEPS - 1 ? (
                  <>
                    ตรวจสอบข้อมูล
                    <CheckCircle2 className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    ถัดไป
                    <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
