import type { DepartmentCategory } from "@/types";

export const departmentCategories: DepartmentCategory[] = [
  {
    id: "finance",
    name: "หน่วยงานด้านการเงิน",
    description:
      "ให้คำปรึกษาและสนับสนุนด้านการเงิน สินเชื่อ การบัญชี และการวางแผนทางการเงินสำหรับ SME",
    services: [
      "สินเชื่อดอกเบี้ยต่ำสำหรับ SME",
      "การค้ำประกันสินเชื่อ",
      "คำปรึกษาด้านการบัญชีและภาษี",
      "แผนการจัดการกระแสเงินสด",
      "โครงการพักชำระหนี้และปรับโครงสร้างหนี้",
      "การเข้าถึงแหล่งทุนทางเลือก",
    ],
    icon: "Banknote",
    color: "emerald",
    contacts: [
      {
        label: "ฝ่ายสนับสนุนการเงิน SME (ตัวอย่าง)",
        phone: "1301",
        email: "finance@sme.go.th",
        website: "https://www.sme.go.th",
        lineId: "@osmep_finance",
        address: "อาคาร สสว. ชั้น 3 ถนนพหลโยธิน กรุงเทพฯ",
        isPlaceholder: true,
      },
    ],
  },
  {
    id: "marketing_sales",
    name: "หน่วยงานด้านการตลาดและการเข้าถึงลูกค้า",
    description:
      "สนับสนุนการพัฒนาตลาด กลยุทธ์การตลาด การสร้างแบรนด์ และการเพิ่มช่องทางการจัดจำหน่าย",
    services: [
      "กลยุทธ์การตลาดดิจิทัล",
      "การพัฒนาแบรนด์และบรรจุภัณฑ์",
      "การเชื่อมโยงตลาดและ B2B Matching",
      "การออกงานแสดงสินค้าในประเทศและต่างประเทศ",
      "โครงการ SME Online Market",
      "การพัฒนา E-Commerce",
    ],
    icon: "TrendingUp",
    color: "blue",
    contacts: [
      {
        label: "ฝ่ายพัฒนาตลาดและการค้า (ตัวอย่าง)",
        phone: "1301",
        email: "market@sme.go.th",
        website: "https://www.sme.go.th",
        lineId: "@osmep_market",
        address: "อาคาร สสว. ชั้น 4 ถนนพหลโยธิน กรุงเทพฯ",
        isPlaceholder: true,
      },
    ],
  },
  {
    id: "digital_transformation",
    name: "หน่วยงานด้านดิจิทัลและนวัตกรรม",
    description:
      "ส่งเสริมการนำเทคโนโลยีดิจิทัลและนวัตกรรมมาใช้ในการพัฒนาธุรกิจ SME ให้ทันสมัยและแข่งขันได้",
    services: [
      "โปรแกรม Digital Transformation สำหรับ SME",
      "คูปองดิจิทัลพัฒนาระบบธุรกิจ",
      "การพัฒนาซอฟต์แวร์และระบบ ERP/POS",
      "การนำ AI และ Data Analytics มาใช้งาน",
      "การอบรมทักษะดิจิทัลสำหรับผู้ประกอบการ",
      "นวัตกรรมผลิตภัณฑ์และกระบวนการ",
    ],
    icon: "Cpu",
    color: "violet",
    contacts: [
      {
        label: "ฝ่ายส่งเสริมดิจิทัลและนวัตกรรม (ตัวอย่าง)",
        phone: "1301",
        email: "digital@sme.go.th",
        website: "https://www.sme.go.th",
        lineId: "@osmep_digital",
        address: "อาคาร สสว. ชั้น 5 ถนนพหลโยธิน กรุงเทพฯ",
        isPlaceholder: true,
      },
    ],
  },
  {
    id: "capability_building",
    name: "หน่วยงานด้านพัฒนาศักยภาพผู้ประกอบการ",
    description:
      "พัฒนาความรู้ ทักษะ และขีดความสามารถของผู้ประกอบการ SME ผ่านการฝึกอบรม การให้คำปรึกษา และการจับคู่กับผู้เชี่ยวชาญ",
    services: [
      "หลักสูตรพัฒนาผู้ประกอบการ SME",
      "โปรแกรม Business Coaching & Mentoring",
      "การทำแผนธุรกิจและแผนการเงิน",
      "การพัฒนาทักษะการบริหารจัดการ",
      "เครือข่าย SME Cluster",
      "โครงการ Young Entrepreneur",
    ],
    icon: "GraduationCap",
    color: "amber",
    contacts: [
      {
        label: "ฝ่ายพัฒนาผู้ประกอบการ (ตัวอย่าง)",
        phone: "1301",
        email: "develop@sme.go.th",
        website: "https://www.sme.go.th",
        lineId: "@osmep_develop",
        address: "อาคาร สสว. ชั้น 6 ถนนพหลโยธิน กรุงเทพฯ",
        isPlaceholder: true,
      },
    ],
  },
  {
    id: "standards_expansion",
    name: "หน่วยงานด้านมาตรฐานและการขยายตลาด",
    description:
      "ช่วย SME ยกระดับมาตรฐานสินค้าและบริการ รับรองคุณภาพ และเปิดตลาดใหม่ทั้งในประเทศและต่างประเทศ",
    services: [
      "การรับรองมาตรฐาน ISO, GMP, HACCP",
      "การพัฒนาสินค้าส่งออก",
      "การเชื่อมโยงตลาด ASEAN และต่างประเทศ",
      "โครงการ OTOP และ SME Premium",
      "ทรัพย์สินทางปัญญาและสิทธิบัตร",
      "การวิจัยและพัฒนาผลิตภัณฑ์",
    ],
    icon: "Award",
    color: "rose",
    contacts: [
      {
        label: "ฝ่ายมาตรฐานและขยายตลาด (ตัวอย่าง)",
        phone: "1301",
        email: "standard@sme.go.th",
        website: "https://www.sme.go.th",
        lineId: "@osmep_standard",
        address: "อาคาร สสว. ชั้น 7 ถนนพหลโยธิน กรุงเทพฯ",
        isPlaceholder: true,
      },
    ],
  },
];
