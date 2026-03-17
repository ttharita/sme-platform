import type {
  AssessmentAnswer,
  CompanyProfile,
  DiagnosedProblem,
  DiagnosticResult,
  IssueCategory,
  PriorityLevel,
} from "@/types";
import { keywordMappings } from "@/data/keywords";
import { departmentCategories } from "@/data/departments";

// ─────────────────────────────────────────────
// Keyword scoring engine
// ─────────────────────────────────────────────

function scoreText(text: string): Record<IssueCategory, number> {
  const lower = text.toLowerCase();
  const scores: Record<IssueCategory, number> = {
    finance: 0,
    marketing_sales: 0,
    digital_transformation: 0,
    operations: 0,
    capability_building: 0,
    standards_expansion: 0,
  };

  for (const mapping of keywordMappings) {
    for (const keyword of mapping.keywords) {
      if (lower.includes(keyword.toLowerCase())) {
        scores[mapping.category] += mapping.weight;
      }
    }
  }

  return scores;
}

function combineAnswerScores(answers: AssessmentAnswer[]): Record<IssueCategory, number> {
  // Weight answers differently based on question relevance
  const questionWeights: Record<number, number> = {
    1: 0.8,  // customer segments
    2: 0.8,  // value proposition
    3: 0.9,  // competitive advantage
    4: 1.0,  // channels
    5: 1.5,  // customer problems (highest weight - direct pain point)
    6: 1.2,  // revenue streams
    7: 1.3,  // cost structure
    8: 1.4,  // resource gaps
    9: 2.0,  // urgent needs (most direct signal)
  };

  const total: Record<IssueCategory, number> = {
    finance: 0,
    marketing_sales: 0,
    digital_transformation: 0,
    operations: 0,
    capability_building: 0,
    standards_expansion: 0,
  };

  for (const answer of answers) {
    const weight = questionWeights[answer.questionId] ?? 1.0;
    const scores = scoreText(answer.answer);
    for (const category of Object.keys(scores) as IssueCategory[]) {
      total[category] += scores[category] * weight;
    }
  }

  return total;
}

// ─────────────────────────────────────────────
// Problem description templates
// ─────────────────────────────────────────────

const problemTemplates: Record<
  IssueCategory,
  { title: string; descriptions: string[] }
> = {
  finance: {
    title: "ปัญหาด้านการเงินและสภาพคล่อง",
    descriptions: [
      "ธุรกิจกำลังเผชิญกับความท้าทายด้านการเงิน ทั้งด้านสภาพคล่อง ต้นทุนที่สูง หรือการเข้าถึงแหล่งทุน ซึ่งอาจส่งผลต่อความต่อเนื่องของการดำเนินกิจการ",
      "ระบบการบริหารการเงินและการควบคุมต้นทุนยังต้องการการพัฒนา เพื่อเพิ่มความสามารถในการทำกำไรและความยั่งยืนทางการเงิน",
      "ธุรกิจมีภาระด้านต้นทุนและค่าใช้จ่ายที่หนัก ส่งผลต่อกระแสเงินสดและความสามารถในการลงทุนพัฒนาธุรกิจ",
    ],
  },
  marketing_sales: {
    title: "ปัญหาด้านการตลาดและการเข้าถึงลูกค้า",
    descriptions: [
      "ธุรกิจประสบปัญหาในการหาลูกค้าใหม่และรักษาลูกค้าเดิม ยังขาดกลยุทธ์การตลาดที่มีประสิทธิภาพและช่องทางการขายที่หลากหลาย",
      "ยอดขายและการเติบโตยังไม่เป็นไปตามเป้าหมาย เนื่องจากการสื่อสารคุณค่าของผลิตภัณฑ์และการเข้าถึงลูกค้าเป้าหมายยังไม่มีประสิทธิภาพเพียงพอ",
      "ธุรกิจพึ่งพาช่องทางการขายที่จำกัด ทำให้รายได้ไม่สม่ำเสมอและเสี่ยงต่อการสูญเสียส่วนแบ่งตลาด",
    ],
  },
  digital_transformation: {
    title: "ความต้องการพัฒนาระบบดิจิทัล",
    descriptions: [
      "ธุรกิจยังขาดการนำเทคโนโลยีดิจิทัลมาใช้ในการเพิ่มประสิทธิภาพการดำเนินงาน ซึ่งอาจทำให้สูญเสียความสามารถในการแข่งขัน",
      "ระบบข้อมูลและการจัดการยังพึ่งพาวิธีการแบบเดิม ทำให้เสียเวลาและมีโอกาสเกิดข้อผิดพลาดสูง",
      "การขาดช่องทางดิจิทัลที่แข็งแกร่งทำให้ธุรกิจพลาดโอกาสในการเข้าถึงลูกค้าออนไลน์และการขยายตลาด",
    ],
  },
  operations: {
    title: "ปัญหาด้านการดำเนินงานและประสิทธิภาพ",
    descriptions: [
      "กระบวนการดำเนินงานยังต้องการการปรับปรุงเพื่อเพิ่มประสิทธิภาพ ลดต้นทุน และยกระดับคุณภาพสินค้าหรือบริการ",
      "ห่วงโซ่อุปทานและระบบ logistics ยังมีจุดอ่อนที่ส่งผลต่อต้นทุนและความสามารถในการส่งมอบ",
    ],
  },
  capability_building: {
    title: "ความต้องการพัฒนาศักยภาพและองค์ความรู้",
    descriptions: [
      "ธุรกิจต้องการพัฒนาทักษะการบริหารจัดการ การวางแผนเชิงกลยุทธ์ และขีดความสามารถของทีมงาน เพื่อรองรับการเติบโตอย่างยั่งยืน",
      "ขาดแผนธุรกิจที่ชัดเจนและกลยุทธ์การพัฒนาองค์กรที่เป็นระบบ ส่งผลต่อทิศทางและการตัดสินใจทางธุรกิจ",
      "บุคลากรและผู้บริหารต้องการเสริมสร้างความรู้และทักษะเฉพาะด้านที่จำเป็นสำหรับการแข่งขันในยุคปัจจุบัน",
    ],
  },
  standards_expansion: {
    title: "การยกระดับมาตรฐานและขยายตลาด",
    descriptions: [
      "ธุรกิจมีศักยภาพในการขยายตลาดทั้งในประเทศและต่างประเทศ แต่ยังขาดการรับรองมาตรฐานที่จำเป็นและกลยุทธ์การขยายตลาดที่ชัดเจน",
      "การยกระดับมาตรฐานสินค้าและบริการให้เป็นที่ยอมรับในระดับสากลจะเป็นกุญแจสำคัญสู่โอกาสทางธุรกิจใหม่",
    ],
  },
};

// ─────────────────────────────────────────────
// Severity calculator
// ─────────────────────────────────────────────

function getSeverity(score: number, max: number): PriorityLevel {
  const ratio = max > 0 ? score / max : 0;
  if (ratio >= 0.7) return "critical";
  if (ratio >= 0.45) return "high";
  if (ratio >= 0.2) return "medium";
  return "low";
}

function getConfidence(score: number, max: number): number {
  const base = max > 0 ? (score / max) * 100 : 0;
  // Add slight randomization for realism
  const noise = Math.floor(Math.random() * 8) - 4;
  return Math.min(95, Math.max(55, Math.round(base + noise)));
}

// ─────────────────────────────────────────────
// Business summary generator
// ─────────────────────────────────────────────

function generateBusinessSummary(
  company: CompanyProfile,
  scores: Record<IssueCategory, number>,
  topCategories: IssueCategory[]
): string {
  const age = company.operatingYears;
  const size = company.employeeCount;
  const revenue = company.annualRevenue;
  const sector = company.businessType.split("/")[0].trim();

  const strengthMap: Partial<Record<IssueCategory, string>> = {
    digital_transformation: "ความพร้อมด้านดิจิทัล",
    marketing_sales: "การเข้าถึงตลาด",
    finance: "ความมั่นคงทางการเงิน",
    capability_building: "ศักยภาพบุคลากร",
    standards_expansion: "มาตรฐานและการขยายตลาด",
    operations: "ประสิทธิภาพการดำเนินงาน",
  };

  const challengeArea =
    topCategories.slice(0, 2).map((c) => strengthMap[c]).filter(Boolean).join(" และ ") ||
    "การพัฒนาธุรกิจ";

  const templates = [
    `${company.name} เป็นธุรกิจ${sector}ที่ดำเนินการมา${age} มีพนักงาน${size} รายได้ประมาณ${revenue} ต่อปี จากการวิเคราะห์พบว่ามีความท้าทายสำคัญด้าน${challengeArea} ซึ่งต้องการการสนับสนุนอย่างเร่งด่วน`,
    `จากการประเมินโมเดลธุรกิจของ ${company.name} ซึ่งเป็น SME ในภาค${sector} ดำเนินการมา${age} พบประเด็นสำคัญที่ต้องได้รับการพัฒนาด้าน${challengeArea} เพื่อเสริมขีดความสามารถในการแข่งขันและการเติบโตอย่างยั่งยืน`,
  ];

  return templates[Math.floor(Math.random() * templates.length)];
}

// ─────────────────────────────────────────────
// Department mapping
// ─────────────────────────────────────────────

const categoryToDepartment: Record<IssueCategory, string> = {
  finance: "finance",
  marketing_sales: "marketing_sales",
  digital_transformation: "digital_transformation",
  operations: "capability_building", // operations maps to capability_building department
  capability_building: "capability_building",
  standards_expansion: "standards_expansion",
};

// ─────────────────────────────────────────────
// Recommendation templates
// ─────────────────────────────────────────────

const recommendationTemplates: Record<IssueCategory, string[]> = {
  finance: [
    "ติดต่อขอรับคำปรึกษาด้านการเงินและการเข้าถึงสินเชื่อ SME ดอกเบี้ยต่ำจาก สสว.",
    "จัดทำแผนการเงินระยะสั้น 12 เดือน เพื่อบริหารกระแสเงินสดให้มีประสิทธิภาพ",
    "สำรวจโอกาสการค้ำประกันสินเชื่อและแหล่งทุนทางเลือกสำหรับ SME",
  ],
  marketing_sales: [
    "พัฒนากลยุทธ์การตลาดดิจิทัลที่ครอบคลุม ทั้ง Social Media, SEO และ E-Commerce",
    "เข้าร่วมโครงการ B2B Matching และงานแสดงสินค้าที่ สสว. จัดเพื่อขยายเครือข่ายลูกค้า",
    "วิเคราะห์และกำหนดกลุ่มเป้าหมายลูกค้าอย่างชัดเจน เพื่อสื่อสารอย่างตรงจุดและมีประสิทธิภาพ",
  ],
  digital_transformation: [
    "ใช้คูปองดิจิทัลจาก สสว. เพื่อพัฒนาระบบ ERP, POS หรือระบบจัดการธุรกิจ",
    "เข้าร่วมโปรแกรม Digital Transformation สำหรับ SME เพื่อยกระดับความสามารถดิจิทัล",
    "สร้างช่องทาง E-Commerce ที่เป็นมืออาชีพเพื่อขยายฐานลูกค้าออนไลน์",
  ],
  operations: [
    "ทบทวนและปรับปรุงกระบวนการดำเนินงานเพื่อลดต้นทุนและเพิ่มประสิทธิภาพ",
    "นำ Lean Management หรือ 5S มาใช้เพื่อลดของเสียในกระบวนการผลิต",
  ],
  capability_building: [
    "เข้าร่วมหลักสูตรพัฒนาผู้ประกอบการและการบริหารจัดการธุรกิจจาก สสว.",
    "ขอรับ Mentoring จากผู้เชี่ยวชาญอุตสาหกรรมผ่านโปรแกรม SME Mentor ของ สสว.",
    "จัดทำแผนธุรกิจฉบับสมบูรณ์เพื่อกำหนดทิศทางและเป้าหมายธุรกิจ 3-5 ปี",
  ],
  standards_expansion: [
    "ยื่นขอการรับรองมาตรฐานที่ตลาดเป้าหมายต้องการ เช่น ISO, GMP, HACCP",
    "เข้าร่วมโครงการพัฒนาสินค้าส่งออกและการเชื่อมโยงตลาดต่างประเทศของ สสว.",
    "ศึกษาข้อกำหนดและกระบวนการส่งออกไปยังตลาดเป้าหมายพร้อมขอรับการสนับสนุน",
  ],
};

// ─────────────────────────────────────────────
// Main diagnostic function
// NOTE: Structure allows LLM replacement in lib/diagnostic-llm.ts
// ─────────────────────────────────────────────

export function runDiagnostic(
  company: CompanyProfile,
  answers: AssessmentAnswer[]
): DiagnosticResult {
  const scores = combineAnswerScores(answers);
  const maxScore = Math.max(...Object.values(scores));

  // Sort categories by score
  const sortedCategories = (Object.keys(scores) as IssueCategory[]).sort(
    (a, b) => scores[b] - scores[a]
  );

  // Take top categories (score > threshold)
  const threshold = maxScore * 0.15;
  const activeCategories = sortedCategories.filter((c) => scores[c] >= threshold);
  const topCategories = activeCategories.slice(0, 4);

  // Build diagnosed problems
  const diagnosedProblems: DiagnosedProblem[] = topCategories.map((category) => {
    const template = problemTemplates[category];
    const descIdx = Math.floor(Math.random() * template.descriptions.length);
    const keywords = keywordMappings
      .find((m) => m.category === category)
      ?.keywords.slice(0, 5) ?? [];

    // Find keywords that actually appear in answers
    const allAnswerText = answers.map((a) => a.answer).join(" ").toLowerCase();
    const evidenceKeywords = keywords.filter((k) => allAnswerText.includes(k.toLowerCase()));

    return {
      category,
      title: template.title,
      description: template.descriptions[descIdx],
      severity: getSeverity(scores[category], maxScore),
      confidence: getConfidence(scores[category], maxScore),
      evidenceKeywords: evidenceKeywords.slice(0, 4),
    };
  });

  // Overall priority
  const topSeverity = diagnosedProblems[0]?.severity ?? "low";
  const priorityLevel: PriorityLevel = topSeverity;

  // Health score (inverse of problem severity)
  const avgScore = Object.values(scores).reduce((a, b) => a + b, 0) / 6;
  const rawHealth = maxScore > 0 ? Math.max(0, 100 - (avgScore / maxScore) * 60) : 75;
  const overallScore = Math.round(rawHealth);

  // Recommended departments (deduplicated)
  const deptIds = [...new Set(topCategories.map((c) => categoryToDepartment[c]))];
  const recommendedDepartments = deptIds
    .map((id) => departmentCategories.find((d) => d.id === id))
    .filter(Boolean) as typeof departmentCategories;

  // Recommendations
  const recommendations: string[] = [];
  for (const category of topCategories.slice(0, 3)) {
    const recs = recommendationTemplates[category];
    if (recs.length > 0) {
      recommendations.push(recs[Math.floor(Math.random() * recs.length)]);
    }
  }

  // Next actions
  const nextActions = [
    `โทรติดต่อ สสว. ที่สายด่วน 1301 เพื่อนัดหมายขอรับคำปรึกษา`,
    `เตรียมเอกสารธุรกิจ (ทะเบียนพาณิชย์, งบการเงิน) สำหรับการขอรับบริการ`,
    `ศึกษาโครงการและสิทธิประโยชน์สำหรับ SME ที่เว็บไซต์ www.sme.go.th`,
    `กรอกแบบประเมินความต้องการเพิ่มเติมเพื่อรับการสนับสนุนที่ตรงกับความต้องการ`,
  ];

  return {
    sessionId: `SME-${Date.now()}`,
    company,
    businessSummary: generateBusinessSummary(company, scores, topCategories),
    diagnosedProblems,
    priorityLevel,
    overallScore,
    recommendedDepartments,
    recommendations,
    nextActions,
    generatedAt: new Date().toISOString(),
  };
}

// ─────────────────────────────────────────────
// Helper: priority labels
// ─────────────────────────────────────────────

export function getPriorityLabel(level: PriorityLevel): string {
  const labels: Record<PriorityLevel, string> = {
    critical: "เร่งด่วนมาก",
    high: "เร่งด่วนสูง",
    medium: "ควรดำเนินการ",
    low: "ปรับปรุงทั่วไป",
  };
  return labels[level];
}

export function getPriorityColor(level: PriorityLevel): string {
  const colors: Record<PriorityLevel, string> = {
    critical: "text-red-600 bg-red-50 border-red-200",
    high: "text-orange-600 bg-orange-50 border-orange-200",
    medium: "text-amber-600 bg-amber-50 border-amber-200",
    low: "text-green-600 bg-green-50 border-green-200",
  };
  return colors[level];
}

export function getSeverityLabel(level: PriorityLevel): string {
  const labels: Record<PriorityLevel, string> = {
    critical: "วิกฤต",
    high: "สูง",
    medium: "ปานกลาง",
    low: "ต่ำ",
  };
  return labels[level];
}
