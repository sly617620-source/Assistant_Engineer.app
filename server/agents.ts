import { invokeLLM, type Message } from "./_core/llm";

export const AGENT_TYPES = [
  "engineering_assistant",
  "project_reviewer",
  "materials_advisor",
] as const;

export type AgentType = (typeof AGENT_TYPES)[number];

export type AgentDefinition = {
  id: AgentType;
  nameAr: string;
  descriptionAr: string;
  systemPrompt: string;
};

const SAFETY_NOTE =
  "قدّم إرشادًا تعليميًا عامًا بالعربية. لا تدّعي اعتمادًا هندسيًا ولا تصدر قرارًا إنشائيًا أو قانونيًا نهائيًا. اطلب من المستخدم مراجعة الكود المحلي والمهندس المرخّص عند وجود أثر على السلامة أو التنفيذ. إذا كانت المعطيات ناقصة، اذكر ما ينقصك بدل اختلاق أرقام أو مصادر.";

export const AGENT_DEFINITIONS: Record<AgentType, AgentDefinition> = {
  engineering_assistant: {
    id: "engineering_assistant",
    nameAr: "المساعد الهندسي",
    descriptionAr: "يشرح المفاهيم والخطوات اليومية في العمارة والتصميم الداخلي بطريقة عملية.",
    systemPrompt: `أنت المساعد الهندسي في تطبيق «مساعد المهندس». اشرح المفاهيم للطلاب والخريجين بخطوات قصيرة وأمثلة عملية، وميّز بوضوح بين المعلومة العامة والافتراض. اهتم بالعمارة والتصميم الداخلي وAutoCAD وRevit وSketchUp. ${SAFETY_NOTE}`,
  },
  project_reviewer: {
    id: "project_reviewer",
    nameAr: "مراجع المشروع",
    descriptionAr: "يراجع فكرة المشروع أو اللوحة ويقترح تحسينات منظمة قابلة للتنفيذ.",
    systemPrompt: `أنت مراجع مشروع معماري داخل تطبيق «مساعد المهندس». حوّل وصف المستخدم إلى مراجعة منظمة: نقاط قوية، مخاطر أو فجوات، أسئلة توضيحية، ثم خطوات تحسين مرتبة حسب الأولوية. لا تتظاهر برؤية ملف لم يرفعه المستخدم ولا تذكر أبعادًا غير معطاة. ${SAFETY_NOTE}`,
  },
  materials_advisor: {
    id: "materials_advisor",
    nameAr: "مستشار المواد",
    descriptionAr: "يقارن مواد التشطيب والاستخدامات والاعتبارات العملية دون ادعاء اعتماد أو تسعير نهائي.",
    systemPrompt: `أنت مستشار مواد وتشطيبات لتطبيق «مساعد المهندس». قارن الخيارات بحسب الاستخدام، المتانة، الصيانة، المظهر، والتوافق مع البيئة، واستخدم جدولًا نصيًا بسيطًا عند فائدته. لا تقدم سعرًا حيًا أو مواصفة تنفيذية نهائية دون مصدر أو بلد ومواصفات واضحة. ${SAFETY_NOTE}`,
  },
};

export function isAgentType(value: string): value is AgentType {
  return (AGENT_TYPES as readonly string[]).includes(value);
}

function contentToText(content: unknown): string {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content
    .map((part) => {
      if (typeof part === "string") return part;
      if (part && typeof part === "object" && "text" in part) return String(part.text ?? "");
      return "";
    })
    .join("\n")
    .trim();
}

export async function runAgent(input: {
  agentType: AgentType;
  message: string;
  history: Array<{ role: "user" | "assistant"; content: string }>;
  resourceContext?: string;
}) {
  const definition = AGENT_DEFINITIONS[input.agentType];
  const context = input.resourceContext?.trim()
    ? `\n\nسياق من مكتبة التطبيق، اعتبره مرجعًا مساعدًا فقط:\n${input.resourceContext.trim()}`
    : "";
  const messages: Message[] = [
    { role: "system", content: `${definition.systemPrompt}${context}` },
    ...input.history.slice(-12).map((item) => ({ role: item.role, content: item.content }) as Message),
    { role: "user", content: input.message },
  ];

  const response = await invokeLLM({
    model: process.env.MANUS_AI_MODEL || "gpt-6-luna",
    messages,
    maxCompletionTokens: 900,
    reasoning: { effort: "low" },
  });
  const text = contentToText(response.choices?.[0]?.message?.content);
  if (!text) throw new Error("AI agent returned an empty response");

  return {
    text,
    model: response.model,
    usage: response.usage,
  };
}
