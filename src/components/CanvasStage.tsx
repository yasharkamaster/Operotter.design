import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Check,
  ChevronDown,
  PenTool,
  Plus,
  Type,
} from "lucide-react";
import DashboardPreview from "./DashboardPreview";

export type Tool = "cursor" | "frame" | "shape" | "pen" | "text" | "code";

type Props = {
  tool: Tool;
  onTool: (tool: Tool) => void;
  generating: boolean;
  pageTitle: string;
  selectedLayerName: string | null;
  onToast: (message: string) => void;
};

function CursorToolIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path
        d="M3.6 2.1 13.6 6.8 9.2 8.6 7 13.2Z"
        fill="currentColor"
        fillOpacity="0.3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SparkleMark() {
  return (
    <svg className="gen-sparkle" viewBox="0 0 12 12" width="9" height="9" aria-hidden="true">
      <path
        d="M6 0.3C6.5 3.2 8.2 4.9 11.7 5.7 8.2 6.3 6.5 7.9 6 11.7 5.5 7.9 3.8 6.3 0.3 5.7 3.8 4.9 5.5 3.2 6 0.3Z"
        fill="#6aaaf8"
      />
    </svg>
  );
}

function FrameToolIcon() {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
      <path
        d="M4.9 1.3v13.4M11.1 1.3v13.4M1.3 4.9h13.4M1.3 11.1h13.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function ShapeToolIcon() {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
      <rect
        x="2.3"
        y="1.9"
        width="12.2"
        height="12.2"
        rx="2.7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
      />
    </svg>
  );
}

function CodeToolIcon() {
  return (
    <svg viewBox="0 0 19 14" width="17.6" height="13" aria-hidden="true">
      <path
        d="M5.4 2.4 1.4 7l4 4.6M12.2 1.6 6.8 12.4M13.6 2.4l4 4.6-4 4.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const tools: { id: Tool; label: string; icon: ReactNode; shortcut: string }[] = [
  { id: "cursor", label: "Move", icon: <CursorToolIcon />, shortcut: "V" },
  { id: "frame", label: "Frame", icon: <FrameToolIcon />, shortcut: "F" },
  { id: "shape", label: "Rectangle", icon: <ShapeToolIcon />, shortcut: "R" },
  { id: "pen", label: "Pen", icon: <PenTool size={13.4} strokeWidth={2.2} />, shortcut: "P" },
  { id: "text", label: "Text", icon: <Type size={16} strokeWidth={2.1} />, shortcut: "T" },
  { id: "code", label: "Code", icon: <CodeToolIcon />, shortcut: "C" },
];

const zoomOptions = [25, 48, 75, 100];

export default function CanvasStage({
  tool,
  onTool,
  generating,
  pageTitle,
  selectedLayerName,
  onToast,
}: Props) {
  const [zoom, setZoom] = useState(48);
  const [zoomOpen, setZoomOpen] = useState(false);
  const zoomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!zoomOpen) return;
    const close = (event: MouseEvent) => {
      if (!zoomRef.current?.contains(event.target as Node)) setZoomOpen(false);
    };
    window.addEventListener("mousedown", close);
    return () => window.removeEventListener("mousedown", close);
  }, [zoomOpen]);

  const stageScale = zoom / 48;

  return (
    <section className="canvas-area" aria-label="Design canvas">
      <div className="canvas-grid-glow" aria-hidden="true" />

      <div
        className="canvas-stage"
        style={{ transform: `scale(${stageScale})` }}
      >
        <div className="stage-header">
          <span className="gen-preview-button" aria-hidden="true">
            <svg viewBox="0 0 12 12" width="13" height="13">
              <path d="M3.6 2.85 9.7 6l-6.1 3.15Z" fill="#e8e5e0" />
            </svg>
          </span>
          <SparkleMark />
          <span className="gen-label">
            {generating ? "Generating: " : "Viewing: "}
            <span>{pageTitle}</span>
          </span>
          <button
            className="stage-add-button"
            aria-label="Add screen"
            title="Add screen"
            onClick={() => onToast("New screen frame added beside the current artboard (demo)")}
          >
            <Plus size={16.2} strokeWidth={1.65} />
          </button>
        </div>

        <div className={`artboard-frame ${selectedLayerName ? "layer-selected" : ""}`}>
          <DashboardPreview />
          <span className="artboard-handle handle-tl" />
          <span className="artboard-handle handle-tr" />
          <span className="artboard-handle handle-bl" />
          <span className="artboard-handle handle-br" />
        </div>

        <div className="size-badge" aria-label="Artboard dimensions 1212 by 948">
          1212 × 948
        </div>
      </div>

      <div className="canvas-bottom">
        <div className="canvas-dock" role="toolbar" aria-label="Canvas tools">
          {tools.map((item) => (
            <button
              key={item.id}
              className={`tool-button ${tool === item.id ? "active" : ""}`}
              onClick={() => onTool(item.id)}
              title={`${item.label} (${item.shortcut})`}
              aria-label={item.label}
              aria-pressed={tool === item.id}
            >
              {item.icon}
            </button>
          ))}
          <div className="zoom-control" ref={zoomRef}>
            <button
              className="zoom-trigger"
              onClick={() => setZoomOpen((open) => !open)}
              aria-haspopup="listbox"
              aria-expanded={zoomOpen}
              title="Zoom"
            >
              <span>{zoom}%</span>
              <ChevronDown size={11} strokeWidth={1.9} />
            </button>
            {zoomOpen && (
              <div className="zoom-menu" role="listbox" aria-label="Zoom level">
                {zoomOptions.map((option) => (
                  <button
                    key={option}
                    className={`zoom-option ${zoom === option ? "active" : ""}`}
                    onClick={() => {
                      setZoom(option);
                      setZoomOpen(false);
                    }}
                    role="option"
                    aria-selected={zoom === option}
                  >
                    <span>{option}%</span>
                    {zoom === option && <Check size={12} strokeWidth={2.2} />}
                  </button>
                ))}
                <div className="zoom-hint">⌘ + scroll to zoom</div>
              </div>
            )}
          </div>
        </div>

        <div className="presence-cursor" aria-label="Your cursor">
          <svg viewBox="0 0 22 22" width="22" height="22" aria-hidden="true">
            <path
              d="M1.4 2 17.5 11.6 10.6 13.8 3.7 20.3Z"
              fill="#7c3aed"
              stroke="#f6f2ff"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
          </svg>
          <span className="presence-tag">You</span>
        </div>
      </div>

      {tool !== "cursor" && (
        <div className="tool-hint">
          {tools.find((item) => item.id === tool)?.label} tool
          <span>Drag on canvas to place · press V to return</span>
        </div>
      )}
    </section>
  );
}
