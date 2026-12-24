export type AgentKind = "flower" | "shield" | "blob" | "capsule" | "egg" | "orb";

export type Agent = {
  id: string;
  name: string;
  subtitle: string;
  kind: AgentKind;
  colors: [string, string, string];
};

export const agents: Agent[] = [
  {
    id: "seo-security-product",
    name: "SEO + Security + Product...",
    subtitle: "Start a conversation",
    kind: "flower",
    colors: ["#a89bed", "#e4a1d9", "#8fb9f2"],
  },
  {
    id: "customer-success",
    name: "customer success agent",
    subtitle: "Start a conversation",
    kind: "blob",
    colors: ["#9bd9c8", "#c6f2e1", "#84c6b5"],
  },
  {
    id: "seo-security-analytics",
    name: "SEO + Security + Analyti...",
    subtitle: "I'll approach this from the...",
    kind: "flower",
    colors: ["#9c93ea", "#de8fc9", "#8db3ef"],
  },
  {
    id: "seo-support-analytics",
    name: "SEO + Support + Analyti...",
    subtitle: "Start a conversation",
    kind: "flower",
    colors: ["#df92cb", "#97d2de", "#8db3ef"],
  },
  {
    id: "design-product-cloud",
    name: "Design + Product + Clou...",
    subtitle: "I'd begin by mapping the ...",
    kind: "blob",
    colors: ["#9ed6e1", "#9f93ea", "#a2d7c8"],
  },
  {
    id: "security-seo-research",
    name: "Security + SEO + Research",
    subtitle: "Start a conversation",
    kind: "flower",
    colors: ["#dfcc9b", "#a8dbe4", "#a397ec"],
  },
  {
    id: "landing-page-designer",
    name: "landing page designer",
    subtitle: "Give the hero one clear a...",
    kind: "capsule",
    colors: ["#9dcccb", "#a2d7c8", "#9fd7e2"],
  },
  {
    id: "content-reviewer",
    name: "content reviewer",
    subtitle: "The shorter opening feel...",
    kind: "shield",
    colors: ["#8ab2ef", "#a8dbe4", "#9f93ea"],
  },
  {
    id: "marketing-bot",
    name: "marketing bot",
    subtitle: "Lead with the problem yo...",
    kind: "shield",
    colors: ["#95d3e4", "#bfe8dc", "#8db3ef"],
  },
  {
    id: "seo-bot",
    name: "seo bot",
    subtitle: "Start with a practical guid...",
    kind: "flower",
    colors: ["#9a96ec", "#c4a0e3", "#a8dbe4"],
  },
  {
    id: "research-assistant",
    name: "research assistant",
    subtitle: "Ask about the last time th...",
    kind: "egg",
    colors: ["#d6c79a", "#f2e4b9", "#dfcc9b"],
  },
  {
    id: "support-guide",
    name: "support guide",
    subtitle: "Start with the tools they us...",
    kind: "capsule",
    colors: ["#98d4e3", "#a7e1d4", "#8ab2ef"],
  },
];

export type LayerNode = {
  id: string;
  name: string;
  type: "frame" | "stack" | "group" | "text" | "component";
  children?: LayerNode[];
};

export const layerTree: LayerNode[] = [
  {
    id: "multi-agent-screen",
    name: "multi agent screen",
    type: "frame",
    children: [
      {
        id: "sidebar",
        name: "sidebar",
        type: "stack",
        children: [
          {
            id: "top-row",
            name: "top row",
            type: "stack",
            children: [
              { id: "search", name: "search", type: "component" },
              { id: "marketplace", name: "marketplace", type: "component" },
              { id: "add", name: "add", type: "component" },
            ],
          },
          { id: "chat-list", name: "chat list", type: "stack" },
          { id: "footer", name: "footer", type: "stack" },
        ],
      },
      {
        id: "conversation",
        name: "conversation",
        type: "stack",
        children: [
          { id: "header", name: "header", type: "stack" },
          { id: "empty-state", name: "empty state", type: "stack" },
        ],
      },
    ],
  },
];

export type Page = { id: string; name: string; ext: string };

export const pages: Page[] = [
  { id: "agentic-chat", name: "agentic chat", ext: ".tsx" },
  { id: "billing", name: "billing", ext: ".tsx" },
  { id: "home", name: "home", ext: ".tsx" },
  { id: "settings", name: "settings", ext: ".tsx" },
];

export const taskSteps = [
  "Planning the design",
  "Checking components",
  "Updating canvas",
  "Reviewing changes",
];
