export interface ProjectMeta {
  id?: number;
  projectTitle: string;
  subtitle: string;
  studentName: string;
  rollNo: string;
  guideName: string;
  institution: string;
  university: string;
  degree: string;
  academicYear: string;
  submittedDate: string;
}

export interface Chapter {
  id: number;
  number: string;
  title: string;
  pageStart: number;
  pageEnd: number;
  subsections: {
    number: string;
    title: string;
    page: number;
  }[];
}

export interface PageContent {
  pageNumber: number;
  chapterNumber: string;
  chapterTitle: string;
  sectionNumber?: string;
  sectionTitle?: string;
  title: string;
  contentParagraphs: string[];
  keyPoints?: string[];
  tables?: {
    title: string;
    headers: string[];
    rows: string[][];
  }[];
  diagramType?: "context_dfd" | "level1_dfd" | "level2_dfd" | "er_diagram" | "system_arch" | "gantt" | "roi_chart";
  codeModuleId?: string;
  figureCaption?: string;
  notes?: string;
}

export interface CodeModule {
  id: string;
  title: string;
  subtitle: string;
  pageNumber: number;
  category: string;
  description: string;
  filename: string;
  language: string;
  code: string;
  interfaceLook: {
    title: string;
    caption: string;
    features: string[];
    colorTheme: string;
  };
  explanation: {
    overview: string;
    steps: {
      step: number;
      title: string;
      description: string;
      highlightCode?: string;
    }[];
    securityDetails: string[];
    technicalPoints: string[];
  };
}

export interface Employee {
  id: number;
  empId: string;
  fullName: string;
  email: string;
  department: string;
  designation: string;
  basicSalary: number;
  hra: number;
  da: number;
  allowances: number;
  pfDeduction: number;
  taxDeduction: number;
  status: string;
  joinDate: string;
}

export interface PayrollRecord {
  id: number;
  empId: string;
  fullName?: string;
  department?: string;
  designation?: string;
  monthYear: string;
  workingDays: number;
  presentDays: number;
  basicPay: number;
  hra: number;
  da: number;
  allowances: number;
  grossSalary: number;
  pfDeduction: number;
  taxDeduction: number;
  lopDeduction: number;
  totalDeductions: number;
  netSalary: number;
  status: string;
  disbursementDate: string;
}
