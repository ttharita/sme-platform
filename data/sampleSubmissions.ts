import type { SampleSubmission } from "@/types";

export const sampleSubmissions: SampleSubmission[] = [
  {
    id: "DEMO-001",
    company: {
      name: "บริษัท ข้าวอินทรีย์ไทย จำกัด",
      businessType: "เกษตรและแปรรูปเกษตร / Agriculture",
      province: "เชียงใหม่",
      employeeCount: "11-20 คน",
      annualRevenue: "5-10 ล้านบาท",
      operatingYears: "3-5 ปี",
    },
    answers: [
      {
        questionId: 1,
        key: "customer_segments",
        answer:
          "ผู้บริโภคที่รักสุขภาพ อายุ 28-45 ปี ในกรุงเทพฯ และหัวเมืองใหญ่ รวมถึงร้านอาหารสุขภาพและออร์แกนิคช็อป",
      },
      {
        questionId: 2,
        key: "value_proposition",
        answer:
          "ข้าวออร์แกนิคสายพันธุ์พื้นเมืองเชียงใหม่ ได้รับการรับรองมาตรฐานอินทรีย์ มีโปรตีนสูง เน้นบรรจุภัณฑ์รักษ์โลก",
      },
      {
        questionId: 3,
        key: "competitive_advantage",
        answer: "คุณภาพพรีเมียมจากแหล่งผลิตที่ควบคุมได้ มีใบรับรองมาตรฐาน เรื่องราวของชุมชน",
      },
      {
        questionId: 4,
        key: "channels",
        answer:
          "ขายออนไลน์ผ่าน Shopee, Line OA, Facebook Shop และส่งตรงให้ร้านอาหาร แต่ยังไม่มีเว็บไซต์เป็นของตัวเอง",
      },
      {
        questionId: 5,
        key: "customer_problems",
        answer:
          "หาลูกค้าใหม่ยากมาก ต้องพึ่งปากต่อปาก ยอดขายไม่สม่ำเสมอ ลูกค้าบางส่วนหันไปซื้อแบรนด์ใหญ่ที่ราคาถูกกว่า",
      },
      {
        questionId: 6,
        key: "revenue_streams",
        answer: "ขายปลีกออนไลน์ 60%, ขายส่งร้านอาหาร 40% รายได้ผันผวนตามฤดูกาลเก็บเกี่ยว",
      },
      {
        questionId: 7,
        key: "cost_structure",
        answer:
          "ค่าบรรจุภัณฑ์สูงเพราะใช้วัสดุรักษ์โลก ต้นทุนขนส่งจากเชียงใหม่ไปส่งกรุงเทพฯ และค่าแรงเก็บเกี่ยว",
      },
      {
        questionId: 8,
        key: "resource_gaps",
        answer: "ขาดทักษะการตลาดออนไลน์และการถ่ายภาพสินค้า ไม่มีระบบจัดการออเดอร์ที่ดี ขาดเงินทุนขยายพื้นที่เพาะปลูก",
      },
      {
        questionId: 9,
        key: "urgent_needs",
        answer: "ต้องการความช่วยเหลือด้านการตลาดดิจิทัล และการรับรองมาตรฐานเพื่อขยายตลาดส่งออกไปญี่ปุ่น",
      },
    ],
    result: {
      sessionId: "DEMO-001",
      company: {
        name: "บริษัท ข้าวอินทรีย์ไทย จำกัด",
        businessType: "เกษตรและแปรรูปเกษตร / Agriculture",
        province: "เชียงใหม่",
        employeeCount: "11-20 คน",
        annualRevenue: "5-10 ล้านบาท",
        operatingYears: "3-5 ปี",
      },
      businessSummary:
        "ธุรกิจข้าวออร์แกนิคพรีเมียมที่มีต้นทุนผลิตภัณฑ์แข็งแกร่ง แต่ยังขาดความสามารถด้านการตลาดดิจิทัลและช่องทางการขายที่หลากหลาย มีศักยภาพสูงในการขยายตลาดทั้งในประเทศและส่งออก",
      diagnosedProblems: [
        {
          category: "marketing_sales",
          title: "การหาลูกค้าและการตลาดดิจิทัล",
          description:
            "ธุรกิจพึ่งพาการบอกต่อและช่องทางออนไลน์เบื้องต้น ยังขาดกลยุทธ์การตลาดที่เป็นระบบ ทำให้ยอดขายไม่สม่ำเสมอ",
          severity: "high",
          confidence: 88,
          evidenceKeywords: ["หาลูกค้าใหม่ยาก", "ยอดขายไม่สม่ำเสมอ", "ตลาดออนไลน์"],
        },
        {
          category: "standards_expansion",
          title: "การขยายตลาดส่งออกและมาตรฐานสากล",
          description: "มีความต้องการขยายตลาดส่งออก แต่ยังขาดการรับรองมาตรฐานระดับสากลที่จำเป็น",
          severity: "high",
          confidence: 82,
          evidenceKeywords: ["ส่งออก", "ญี่ปุ่น", "มาตรฐาน", "รับรอง"],
        },
        {
          category: "digital_transformation",
          title: "ระบบจัดการธุรกิจและช่องทางดิจิทัล",
          description: "ขาดระบบจัดการออเดอร์และเว็บไซต์ที่เป็นมืออาชีพ ส่งผลต่อประสิทธิภาพการดำเนินงาน",
          severity: "medium",
          confidence: 70,
          evidenceKeywords: ["ไม่มีระบบ", "เว็บไซต์", "ออเดอร์"],
        },
      ],
      priorityLevel: "high",
      overallScore: 58,
      recommendedDepartments: [],
      recommendations: [
        "เริ่มต้นด้วยการพัฒนากลยุทธ์การตลาดดิจิทัลอย่างเป็นระบบ โดยเน้น Content Marketing บนโซเชียลมีเดีย",
        "ยื่นขอการรับรองมาตรฐานส่งออกที่จำเป็น เพื่อเปิดประตูสู่ตลาดญี่ปุ่นและ ASEAN",
        "พัฒนาระบบจัดการออเดอร์ออนไลน์และเว็บไซต์ e-Commerce เพื่อเพิ่มช่องทางการขาย",
      ],
      nextActions: [
        "นัดหมายขอรับคำปรึกษาด้านการตลาดดิจิทัลจากหน่วยงาน สสว.",
        "ยื่นเอกสารขอรับรองมาตรฐานส่งออก",
        "สมัครโครงการพัฒนา e-Commerce สำหรับ SME",
      ],
      generatedAt: "2026-03-10T10:30:00.000Z",
    },
    submittedAt: "2026-03-10T10:25:00.000Z",
  },
  {
    id: "DEMO-002",
    company: {
      name: "ร้าน CRAFT & CODE Studio",
      businessType: "เทคโนโลยีและดิจิทัล / Technology & Digital",
      province: "กรุงเทพมหานคร",
      employeeCount: "6-10 คน",
      annualRevenue: "1-5 ล้านบาท",
      operatingYears: "1-2 ปี",
    },
    answers: [
      {
        questionId: 1,
        key: "customer_segments",
        answer: "ธุรกิจ SME ขนาดเล็กที่ต้องการเว็บไซต์และระบบออนไลน์ ส่วนใหญ่เป็นร้านค้าและธุรกิจบริการ",
      },
      {
        questionId: 2,
        key: "value_proposition",
        answer: "รับทำเว็บไซต์ แอปพลิเคชัน และระบบ ERP สำหรับ SME ราคาเหมาะสม",
      },
      {
        questionId: 3,
        key: "competitive_advantage",
        answer: "ราคาถูกกว่าเอเจนซี่ใหญ่ ทีมเข้าใจปัญหา SME ส่งมอบเร็ว",
      },
      {
        questionId: 4,
        key: "channels",
        answer: "Referral จากลูกค้าเก่า Facebook Ads และ LinkedIn",
      },
      {
        questionId: 5,
        key: "customer_problems",
        answer:
          "หาลูกค้าใหม่ยาก ต้องแข่งกับฟรีแลนเซอร์ราคาถูก ลูกค้าบางรายไม่เข้าใจมูลค่าของงาน conversion rate ต่ำ",
      },
      {
        questionId: 6,
        key: "revenue_streams",
        answer: "รายได้จากโปรเจ็กต์รายครั้ง 80% ค่า maintenance รายเดือน 20% รายได้ไม่แน่นอน",
      },
      {
        questionId: 7,
        key: "cost_structure",
        answer: "ค่าแรงโปรแกรมเมอร์ ค่า software license ค่า server และค่าเช่าออฟฟิศ",
      },
      {
        questionId: 8,
        key: "resource_gaps",
        answer: "ขาดทักษะด้าน sales และ business development ไม่มีแผนธุรกิจที่ชัดเจน ขาดเงินทุนจ้างคนเพิ่ม",
      },
      {
        questionId: 9,
        key: "urgent_needs",
        answer: "ต้องการคำปรึกษาด้านกลยุทธ์ธุรกิจ การหาแหล่งทุน และการพัฒนาทักษะทีมขาย",
      },
    ],
    result: {
      sessionId: "DEMO-002",
      company: {
        name: "ร้าน CRAFT & CODE Studio",
        businessType: "เทคโนโลยีและดิจิทัล / Technology & Digital",
        province: "กรุงเทพมหานคร",
        employeeCount: "6-10 คน",
        annualRevenue: "1-5 ล้านบาท",
        operatingYears: "1-2 ปี",
      },
      businessSummary:
        "ธุรกิจ IT Service ที่มีความสามารถด้านเทคนิคสูง แต่กำลังเผชิญกับความท้าทายด้านการขายและการสร้างรายได้ที่มั่นคง จำเป็นต้องพัฒนาขีดความสามารถด้านธุรกิจและการเงิน",
      diagnosedProblems: [
        {
          category: "capability_building",
          title: "ทักษะด้านธุรกิจและการบริหาร",
          description: "ขาดแผนธุรกิจที่ชัดเจน และทักษะด้านการขายและ business development",
          severity: "critical",
          confidence: 91,
          evidenceKeywords: ["ไม่มีแผนธุรกิจ", "sales", "กลยุทธ์"],
        },
        {
          category: "marketing_sales",
          title: "การตลาดและการหาลูกค้า",
          description: "พึ่งพา referral เป็นหลัก ขาดกลยุทธ์การตลาดที่ทำให้เติบโตได้อย่างยั่งยืน",
          severity: "high",
          confidence: 85,
          evidenceKeywords: ["หาลูกค้าใหม่", "conversion rate", "ลูกค้า"],
        },
        {
          category: "finance",
          title: "การบริหารการเงินและเงินทุน",
          description: "รายได้ไม่แน่นอน ขาดเงินทุนสำหรับการขยายทีมและธุรกิจ",
          severity: "high",
          confidence: 78,
          evidenceKeywords: ["เงินทุน", "รายได้ไม่แน่นอน", "จ้างคนเพิ่ม"],
        },
      ],
      priorityLevel: "critical",
      overallScore: 42,
      recommendedDepartments: [],
      recommendations: [
        "พัฒนาแผนธุรกิจและกลยุทธ์การเติบโตที่ชัดเจน โดยเฉพาะการสร้าง Recurring Revenue",
        "เข้าร่วมโปรแกรม Business Mentoring สำหรับ Tech Startup",
        "สมัครสินเชื่อ Startup SME เพื่อเสริมสภาพคล่อง",
      ],
      nextActions: [
        "นัดหมายที่ปรึกษาด้านกลยุทธ์ธุรกิจ",
        "สมัครเข้าร่วมโปรแกรม SME Accelerator ของ สสว.",
        "ยื่นขอสินเชื่อ Startup SME",
      ],
      generatedAt: "2026-03-12T14:00:00.000Z",
    },
    submittedAt: "2026-03-12T13:55:00.000Z",
  },
];
