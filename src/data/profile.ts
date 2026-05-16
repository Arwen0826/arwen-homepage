export type HeroFact = {
  value: string;
  label: string;
};

export type Capability = {
  eyebrow: string;
  title: string;
  description: string;
};

export type Impact = {
  metric: string;
  title: string;
  description: string;
};

export type Perspective = {
  title: string;
  description: string;
};

export type ContactItem = {
  label: string;
  value: string;
  href?: string;
};

export const profile = {
  name: "[姓名占位]",
  role: "集团信息化主管",
  roleEn: "Enterprise IT & AI Transformation",
  heroTitle: "连接业务系统、数据治理与 AI 落地。",
  heroLead:
    "面向集团型组织的信息化建设，关注系统能力、数据资产与 AI 应用如何真正进入业务流程，形成可持续的组织能力。",
  heroLeadEn:
    "A focused executive profile for enterprise systems, data governance, and practical AI adoption.",
  facts: [
    { value: "[年限]", label: "信息化管理经验" },
    { value: "[行业]", label: "集团业务场景" },
    { value: "[方向]", label: "AI 与数字化转型" }
  ] satisfies HeroFact[],
  capabilities: [
    {
      eyebrow: "Governance",
      title: "信息化治理",
      description:
        "从系统规划、权限边界、数据口径和安全合规入手，让信息化建设服务长期经营目标。"
    },
    {
      eyebrow: "Workflow",
      title: "业务流程协同",
      description:
        "连接财务、供应链、生产、销售与管理场景，推动流程在线化、透明化和可追踪。"
    },
    {
      eyebrow: "Data",
      title: "数据资产建设",
      description:
        "关注指标体系、主数据质量与经营分析，让数据成为管理决策和智能化应用的底座。"
    },
    {
      eyebrow: "AI",
      title: "AI 应用落地",
      description:
        "评估大模型、知识库、自动化与智能分析的真实边界，优先选择可验证、可运营的路径。"
    }
  ] satisfies Capability[],
  impacts: [
    {
      metric: "[成果占位 01]",
      title: "核心业务系统升级",
      description:
        "推动多部门系统整合与流程优化，提升关键业务数据的一致性、可见性和管理效率。"
    },
    {
      metric: "[成果占位 02]",
      title: "数据治理与经营分析体系",
      description:
        "建设统一指标口径和管理看板，为经营复盘、风险识别和决策分析提供稳定数据基础。"
    },
    {
      metric: "[成果占位 03]",
      title: "AI 场景试点与应用评估",
      description:
        "围绕知识管理、流程自动化和智能辅助分析设计试点，评估可行性、投入产出与治理要求。"
    }
  ] satisfies Impact[],
  perspectives: [
    {
      title: "先判断组织是否能采用",
      description:
        "AI 项目的难点通常不只在模型，而在数据基础、流程嵌入、权限边界和持续运营。"
    },
    {
      title: "用业务闭环衡量价值",
      description:
        "优先选择能被业务验证的场景，用效率、质量、风险和体验指标判断是否值得扩展。"
    },
    {
      title: "让安全与治理前置",
      description:
        "在知识库、自动化和智能分析场景中，尽早明确数据范围、使用责任和审计机制。"
    }
  ] satisfies Perspective[],
  keywords: ["集团信息化", "数字化转型", "数据治理", "业务协同", "AI 落地", "技术管理"],
  contacts: [
    { label: "Email", value: "your.email@example.com", href: "mailto:your.email@example.com" },
    { label: "GitHub", value: "[GitHub 链接占位]" },
    { label: "LinkedIn / 脉脉", value: "[职业主页链接占位]" },
    { label: "微信", value: "[微信号占位]" }
  ] satisfies ContactItem[]
};
