import { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronRight,
  Minus,
  Plus,
  Send,
  Sparkles,
} from "lucide-react";
import { taskSteps } from "../data";

type AgentPanelProps = {
  running: boolean;
  onRunningChange: (running: boolean) => void;
  onToast: (message: string) => void;
  title: string;
};

type ChatMessage = {
  id: number;
  role: "user" | "assistant";
  text: string;
};

const initialMessages: ChatMessage[] = [
  {
    id: 1,
    role: "user",
    text: "Design a multi-agent dashboard with a chat list, a group thread and an agent editor",
  },
];

const models = ["Opus 5.5", "Sonnet 5", "Haiku 4.5"];

function SkillsIcon() {
  return (
    <svg viewBox="0 0 14 14" width="12" height="13" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.4" y="1.7" width="9.2" height="10.6" rx="2.3" />
      <path d="M2.7 9.1h8.6" />
      <path d="M4.4 10.6h5.2" strokeLinecap="round" />
    </svg>
  );
}

function DesignSystemIcon() {
  return (
    <svg viewBox="0 0 14 14" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <circle cx="7" cy="7" r="1.1" fill="currentColor" stroke="none" />
      <ellipse cx="7" cy="7" rx="5.9" ry="2.45" transform="rotate(45 7 7)" />
      <ellipse cx="7" cy="7" rx="5.9" ry="2.45" transform="rotate(-45 7 7)" />
    </svg>
  );
}

export default function AgentPanel({
  running,
  onRunningChange,
  onToast,
  title,
}: AgentPanelProps) {
  const [tab, setTab] = useState<"style" | "agent" | "motion">("agent");
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [draft, setDraft] = useState("");
  const [taskCollapsed, setTaskCollapsed] = useState(false);
  const [completed, setCompleted] = useState(2);
  const [activeStep, setActiveStep] = useState(2);
  const [stepCount, setStepCount] = useState(4);
  const [taskFinished, setTaskFinished] = useState(false);
  const [model, setModel] = useState(models[0]);
  const [modelOpen, setModelOpen] = useState(false);
  const timers = useRef<number[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => timers.current.forEach((timer) => window.clearTimeout(timer));
  }, []);

  useEffect(() => {
    if (messages.length > 1) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages, completed]);

  const submitPrompt = () => {
    const text = draft.trim();
    if (!text) return;

    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];

    setMessages((current) => [
      ...current,
      { id: Date.now(), role: "user", text },
    ]);
    setDraft("");
    setTaskCollapsed(false);
    setTaskFinished(false);
    setStepCount(4);
    setCompleted(0);
    setActiveStep(0);
    onRunningChange(true);

    const plan = ["Planning the design", "Checking components", "Updating canvas", "Reviewing changes"];
    setStepCount(plan.length);

    plan.forEach((_, index) => {
      const timer = window.setTimeout(
        () => {
          if (index === plan.length - 1) {
            setCompleted(plan.length);
            setActiveStep(plan.length);
            setTaskFinished(true);
            onRunningChange(false);
            setMessages((current) => [
              ...current,
              {
                id: Date.now() + 1,
                role: "assistant",
                text: `Updated the multi-agent screen with your changes: “${text}”. The canvas is ready for review.`,
              },
            ]);
          } else {
            setCompleted(index + 1);
            setActiveStep(index + 1);
          }
        },
        950 + index * 1050,
      );
      timers.current.push(timer);
    });
  };

  const stopRun = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
    onRunningChange(false);
    setTaskFinished(true);
    setActiveStep(-1);
    const remaining = Math.max(stepCount - completed, 0);
    onToast(remaining > 0 ? "Generation paused — your prompt is saved" : "Generation stopped");
  };

  const stepsLeft = taskFinished ? 0 : Math.max(stepCount - completed, 0);

  return (
    <aside className="right-panel">
      <div className="agent-tabbar segmented" role="tablist" aria-label="Agent panel sections">
        {(["style", "agent", "motion"] as const).map((item) => (
          <button
            key={item}
            className={`segment ${tab === item ? "active" : ""}`}
            onClick={() => setTab(item)}
            role="tab"
            aria-selected={tab === item}
          >
            {item[0].toUpperCase() + item.slice(1)}
          </button>
        ))}
      </div>

      {tab === "agent" && (
        <>
          <div className="agent-title-row">
            <button className="agent-title" title="Switch dashboard">
              <span>{title}</span>
              <ChevronDown size={12} strokeWidth={1.9} />
            </button>
            <div className="agent-title-actions">
              <button
                className="plain-icon-button"
                aria-label="New conversation"
                title="New conversation"
                onClick={() => {
                  timers.current.forEach((timer) => window.clearTimeout(timer));
                  setMessages([]);
                  setCompleted(0);
                  setActiveStep(0);
                  setTaskFinished(false);
                  onRunningChange(false);
                  onToast("Started a fresh conversation");
                }}
              >
                <Plus size={15} strokeWidth={1.7} />
              </button>
              <button
                className="plain-icon-button"
                aria-label="Conversation options"
                title="Conversation options"
                onClick={() => onToast("Conversation options: rename, duplicate, export")}
              >
                <svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true">
                  <circle cx="3.2" cy="8" r="1.15" />
                  <circle cx="8" cy="8" r="1.15" />
                  <circle cx="12.8" cy="8" r="1.15" />
                </svg>
              </button>
            </div>
          </div>

          <div className="agent-chat">
            {messages.map((message) =>
              message.role === "user" ? (
                <div key={message.id} className="prompt-bubble">
                  {message.text}
                </div>
              ) : (
                <div key={message.id} className="assistant-bubble">
                  <span className="assistant-mark">
                    <Sparkles size={12} strokeWidth={1.9} />
                  </span>
                  <p>{message.text}</p>
                </div>
              ),
            )}

            {(messages.length > 0 || running) && stepCount > 0 && (
              <>
                <button className="thought-label" onClick={() => setTaskCollapsed((value) => !value)}>
                  Thought <ChevronRight size={10} strokeWidth={1.9} />
                </button>

                <div className={`task-card ${taskCollapsed ? "collapsed" : ""}`}>
                  <div className="task-card-header">
                    <span className={`task-spinner ${taskFinished || !running ? "quiet" : ""}`} aria-hidden="true" />
                    <span className="task-steps-left">
                      {taskFinished ? "All steps complete" : `${stepsLeft} ${stepsLeft === 1 ? "step" : "steps"} left`}
                    </span>
                    <button
                      className="task-collapse"
                      onClick={() => setTaskCollapsed((value) => !value)}
                      aria-label={taskCollapsed ? "Expand task details" : "Collapse task details"}
                      title={taskCollapsed ? "Expand" : "Collapse"}
                    >
                      {taskCollapsed ? <Plus size={12} strokeWidth={2} /> : <Minus size={12} strokeWidth={2} />}
                    </button>
                  </div>

                  {!taskCollapsed && (
                    <div className="task-steps">
                      {taskSteps.slice(0, stepCount).map((label, index) => {
                        const done = index < completed;
                        const active = !taskFinished && index === activeStep && index >= completed;
                        const pending = !done && !active;
                        return (
                          <div
                            key={label}
                            className={`task-step ${done ? "done" : ""} ${active ? "active" : ""} ${pending ? "pending" : ""}`}
                          >
                            <span className="task-step-icon">
                              {done ? (
                                <Check size={10} strokeWidth={2.6} />
                              ) : active ? (
                                <span className="mini-spinner" />
                              ) : (
                                <span className="pending-dots" />
                              )}
                            </span>
                            <span className="task-step-label">{label}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </>
            )}
            {messages.length === 0 && (
              <div className="chat-empty">
                <span className="chat-empty-mark">
                  <Sparkles size={17} strokeWidth={1.7} />
                </span>
                <strong>What should we design next?</strong>
                <p>Describe a screen, a flow, or a change. The agent team will plan it, build it on the canvas, and review every detail.</p>
                <div className="suggestion-chips">
                  {["Design a pricing page", "Refine the empty state", "Add a dark onboarding flow"].map((suggestion) => (
                    <button key={suggestion} onClick={() => setDraft(suggestion)}>
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="agent-lower">
            <div className="agent-tools-row">
              <button className="agent-tool-link" title="Skills" onClick={() => onToast("Skills: design review, accessibility, prototyping")}>
                <SkillsIcon />
                Skills
              </button>
              <button className="agent-tool-link" title="Design systems" onClick={() => onToast("Design system: Crystal UI · 42 components · 18 tokens")}>
                <DesignSystemIcon />
                Design systems
              </button>
            </div>

            <div className="composer">
              <textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    submitPrompt();
                  }
                }}
                placeholder="Hi, what do you need today?"
                rows={1}
                aria-label="Message the design agent"
              />
              <div className="composer-actions">
                <button className="composer-add" aria-label="Attach context" title="Attach files or context" onClick={() => onToast("Attach a screenshot, page or component (demo)")}>
                  <Plus size={14} strokeWidth={1.8} />
                </button>
                <div className="composer-right">
                  <div className="model-picker">
                    <button
                      className="model-trigger"
                      onClick={() => setModelOpen((open) => !open)}
                      aria-expanded={modelOpen}
                    >
                      <span>{model}</span>
                      <ChevronDown size={11} strokeWidth={1.8} />
                    </button>
                    {modelOpen && (
                      <div className="model-menu">
                        {models.map((item) => (
                          <button
                            key={item}
                            className={model === item ? "active" : ""}
                            onClick={() => {
                              setModel(item);
                              setModelOpen(false);
                            }}
                          >
                            <span>{item}</span>
                            {model === item && <Check size={12} strokeWidth={2} />}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <button
                    className="composer-send"
                    onClick={() => (running ? stopRun() : submitPrompt())}
                    disabled={!running && !draft.trim()}
                    aria-label={running ? "Stop generating" : "Send message"}
                    title={running ? "Stop generating" : "Send message"}
                  >
                    {running ? (
                      <span className="stop-square" />
                    ) : (
                      <Send size={13} strokeWidth={2} />
                    )}
                  </button>
                </div>
              </div>
              <span className="composer-glow" aria-hidden="true" />
            </div>
          </div>
        </>
      )}

      {tab === "style" && (
        <StylePanel onToast={onToast} />
      )}

      {tab === "motion" && (
        <MotionPanel onToast={onToast} />
      )}
    </aside>
  );
}

function StylePanel({ onToast }: { onToast: (message: string) => void }) {
  const [accent, setAccent] = useState("#1e67fd");
  const [radius, setRadius] = useState(12);
  const swatches = ["#1e67fd", "#7c3aed", "#10b981", "#f59e0b", "#f43f5e", "#e5e5e5"];
  return (
    <div className="inspector-panel">
      <div className="inspector-heading">Design tokens</div>
      <div className="inspector-card">
        <label className="inspector-label">Accent color</label>
        <div className="swatch-row">
          {swatches.map((color) => (
            <button
              key={color}
              className={`swatch ${accent === color ? "active" : ""}`}
              style={{ background: color }}
              onClick={() => setAccent(color)}
              aria-label={`Set accent to ${color}`}
            />
          ))}
        </div>
        <button className="inspector-apply" onClick={() => onToast(`Accent ${accent} applied to the selection (demo)`)}>
          Apply to selection
        </button>
      </div>
      <div className="inspector-card">
        <div className="inspector-row">
          <label className="inspector-label" htmlFor="radius">Corner radius</label>
          <span className="inspector-value">{radius}px</span>
        </div>
        <input id="radius" type="range" min="0" max="32" value={radius} onChange={(event) => setRadius(Number(event.target.value))} className="inspector-range" />
        <div className="radius-preview" style={{ borderRadius: radius }}>
          <span>R</span>
        </div>
      </div>
      <div className="inspector-card inspector-typography">
        <div className="inspector-row"><span className="inspector-label">Typeface</span><span className="inspector-value">Inter Variable</span></div>
        <div className="inspector-row"><span className="inspector-label">Base size</span><span className="inspector-value">13 / 18</span></div>
        <div className="inspector-row"><span className="inspector-label">Grid</span><span className="inspector-value">8 pt</span></div>
      </div>
    </div>
  );
}

function MotionPanel({ onToast }: { onToast: (message: string) => void }) {
  const [easing, setEasing] = useState("Ease out");
  const [duration, setDuration] = useState(240);
  const [enabled, setEnabled] = useState(true);
  return (
    <div className="inspector-panel">
      <div className="inspector-heading">Motion</div>
      <div className="inspector-card">
        <div className="inspector-row">
          <span className="inspector-label">Interface animations</span>
          <button className={`mini-toggle ${enabled ? "on" : ""}`} onClick={() => setEnabled((value) => !value)} aria-pressed={enabled}><span /></button>
        </div>
        <p className="inspector-copy">Animate transitions between empty, generating and completed states.</p>
      </div>
      <div className="inspector-card">
        <div className="inspector-row">
          <span className="inspector-label">Easing</span>
          <select value={easing} onChange={(event) => setEasing(event.target.value)} className="inspector-select">
            <option>Ease out</option>
            <option>Ease in out</option>
            <option>Spring</option>
            <option>Linear</option>
          </select>
        </div>
        <div className="inspector-row">
          <label className="inspector-label" htmlFor="duration">Duration</label>
          <span className="inspector-value">{duration}ms</span>
        </div>
        <input id="duration" type="range" min="80" max="800" step="20" value={duration} onChange={(event) => setDuration(Number(event.target.value))} className="inspector-range" />
      </div>
      <div className="easing-preview"><span style={{ background: "#7c3aed" }} /><span style={{ background: "#2577ff" }} /><span style={{ background: "#27c281" }} /></div>
      <button className="inspector-apply" onClick={() => onToast(`${easing} · ${duration}ms applied to 3 layers (demo)`)}>
        Apply motion
      </button>
    </div>
  );
}
