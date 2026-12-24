import { ChevronDown, Headphones, Plus, Search, Settings } from "lucide-react";
import { agents } from "../data";
import AgentGlyph from "./AgentGlyph";

function MiniGalleryIcon() {
  return (
    <svg viewBox="0 0 14 14" width="9" height="9" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <rect x="1.6" y="1.6" width="10.8" height="10.8" rx="2.4" />
      <path d="M3.8 8.9 5.9 6.7l1.6 1.5 1.5-2 1.8 2.7M4.4 4.5h.01" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MiniArrowUp() {
  return (
    <svg viewBox="0 0 12 12" width="7.5" height="7.5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9.6V2.8M3 5.7 6 2.6l3 3.1" />
    </svg>
  );
}

function MiniDots() {
  return (
    <svg viewBox="0 0 12 12" width="7.5" height="7.5" fill="currentColor" aria-hidden="true">
      <circle cx="1.7" cy="6" r="0.95" />
      <circle cx="6" cy="6" r="0.95" />
      <circle cx="10.3" cy="6" r="0.95" />
    </svg>
  );
}

function BoardGlyph() {
  return (
    <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">
      <circle cx="10" cy="10" r="9.6" fill="#1b74f5" />
      <path d="M6.7 5.2h3.6c1.9 0 3.2 1.2 3.2 3 0 1.2-.6 2.1-1.7 2.5 1.6.4 2.5 1.5 2.5 3 0 .2 0 .5-.1.8h-2.5c.1-.2.1-.4.1-.6 0-1-.6-1.6-1.8-1.6H9.1v2.5H6.7V5.2Zm2.4 2v2.3h1.6c.6 0 1-.45 1-1.15 0-.7-.4-1.15-1-1.15H9.1Z" fill="#fff" />
      <circle cx="13.2" cy="15.2" r="1.05" fill="#fff" />
    </svg>
  );
}

/** Six-lobed flower face used in the empty-state mascot cluster. */
function ClusterFlower({
  cx,
  cy,
  color,
  hi,
  rotate = 0,
}: {
  cx: number;
  cy: number;
  color: string;
  hi: string;
  rotate?: number;
}) {
  const petals = [0, 60, 120, 180, 240, 300];
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rotate})`}>
      {petals.map((angle) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <circle
            key={angle}
            cx={Math.cos(rad) * 5.1}
            cy={Math.sin(rad) * 5.1}
            r="4.5"
            fill={angle < 180 ? color : hi}
          />
        );
      })}
      <circle cx="0" cy="0" r="5.6" fill={color} />
      <circle cx="0" cy="0" r="5.6" fill={hi} opacity=".45" />
      <rect x="-3.7" y="-1.9" width="1.7" height="3.9" rx=".85" fill="#1c2140" opacity=".88" />
      <rect x="0.9" y="-1.9" width="1.7" height="3.9" rx=".85" fill="#1c2140" opacity=".88" />
    </g>
  );
}

/** Empty-state mascot cluster (drawn as real vector shapes). */
function ClusterArt() {
  return (
    <svg className="dp-cluster-art" viewBox="0 0 75 54" aria-hidden="true">
      {/* cursor */}
      <g transform="translate(10.2 30.4)">
        <path d="M0 0 12.4 4.9 7.3 6.7 4.6 12Z" fill="#0b74ff" stroke="#f1f4ff" strokeWidth="1.8" strokeLinejoin="round" />
      </g>

      {/* purple flower (top) */}
      <ClusterFlower cx={37} cy={13.6} color="#6b6eab" hi="#7b7ebc" rotate={0} />

      {/* pink flower (left) */}
      <ClusterFlower cx={20} cy={27.6} color="#84567f" hi="#96648f" rotate={18} />

      {/* teal shield (right) */}
      <g transform="translate(55 27.4)">
        <path
          d="M0 -8.8C3 -8.8 7.3 -7.6 8.5 -5.6 8.7 -1.2 7.2 3.6 0 9.8 -7.2 3.6 -8.7 -1.2 -8.5 -5.6 -7.3 -7.6 -3 -8.8 0 -8.8Z"
          fill="#5d8c94"
        />
        <path
          d="M0 -8.8C3 -8.8 7.3 -7.6 8.5 -5.6 8.7 -1.2 7.2 3.6 0 9.8 -7.2 3.6 -8.7 -1.2 -8.5 -5.6 -7.3 -7.6 -3 -8.8 0 -8.8Z"
          fill="#6fa0a6"
          opacity=".35"
        />
        <rect x="-3.7" y="-1.8" width="1.8" height="4" rx=".9" fill="#142437" opacity=".9" />
        <rect x="0.8" y="-1.8" width="1.8" height="4" rx=".9" fill="#142437" opacity=".9" />
      </g>

      {/* blue rounded diamond (bottom center) */}
      <g transform="translate(37.4 38.6)">
        <rect x="-6.1" y="-6.1" width="12.2" height="12.2" rx="4" transform="rotate(45)" fill="#506da9" />
        <rect x="-6.1" y="-6.1" width="12.2" height="12.2" rx="4" transform="rotate(45)" fill="#6483c0" opacity=".28" />
        <rect x="-3.5" y="-1.7" width="1.7" height="3.8" rx=".85" fill="#131d31" opacity=".9" />
        <rect x="0.6" y="-1.7" width="1.7" height="3.8" rx=".85" fill="#131d31" opacity=".9" />
      </g>
    </svg>
  );
}

/** Green blob + party-popper totem that spill out over the title box. */
function ClusterOverlay() {
  return (
    <svg className="dp-empty-overlay" viewBox="0 0 75 74" aria-hidden="true">
      <defs>
        <linearGradient id="dpBlobFill" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#5cab94" />
          <stop offset="0.55" stopColor="#4a9882" />
          <stop offset="1" stopColor="#3c8471" />
        </linearGradient>
      </defs>
      <path
        d="M35.4 45.2C40.6 45.2 43.2 49.3 43.2 55L43.2 63C43.2 68.2 40.2 71 35.4 71C30.6 71 27.4 68.2 27.4 63L27.4 55C27.4 49.3 30.2 45.2 35.4 45.2Z"
        fill="url(#dpBlobFill)"
      />
      <g transform="translate(25.6 53.4) rotate(9)">
        {/* popper tip */}
        <rect x="-1.1" y="-9.6" width="2.2" height="2.4" rx=".8" fill="#3a3346" />
        {/* yellow cone with dark stripes */}
        <path d="M-1.7 -8.4 1.9 -8.4 3.3 -1.9 -3.3 -1.9Z" fill="#e9b33c" />
        <path d="M-2.3 -6 2.5 -6" stroke="#43334f" strokeWidth="1" />
        <path d="M-2.9 -3.6 3 -3.6" stroke="#43334f" strokeWidth="1" />
        {/* aqua band */}
        <rect x="-3.7" y="-1.9" width="7.4" height="4.4" rx="1.2" fill="#86c9bd" />
        <rect x="-3.5" y="-1.6" width="2.3" height="3.8" rx="1" fill="#c2ebe3" />
        {/* yellow band */}
        <rect x="-3.5" y="2.5" width="7" height="3.2" rx="1.3" fill="#e6b74b" />
        {/* red tip */}
        <rect x="-3.1" y="5.7" width="6.2" height="5.4" rx="2.6" fill="#e0535f" />
        <rect x="-2.4" y="6.5" width="2" height="3.4" rx="1" fill="#f4a3a6" opacity=".85" />
      </g>
    </svg>
  );
}

export default function DashboardPreview() {
  return (
    <div className="dashboard-preview" aria-label="Multi-agent dashboard design preview">
      <aside className="dp-sidebar">
        <div className="dp-sidebar-top">
          <button className="dp-circle-button dp-search-button" tabIndex={-1} aria-label="Search">
            <Search strokeWidth={1.8} />
          </button>
          <button className="dp-circle-button dp-gallery-button" tabIndex={-1} aria-label="Browse">
            <MiniGalleryIcon />
          </button>
          <button className="dp-circle-button dp-plus-button" tabIndex={-1} aria-label="New conversation">
            <Plus strokeWidth={2.2} />
          </button>
        </div>

        <div className="dp-agent-list">
          {agents.map((agent, index) => (
            <div key={agent.id} className={`dp-agent-row ${index === 0 ? "active" : ""}`}>
              <span className="dp-agent-glyph">
                <AgentGlyph kind={agent.kind} colors={agent.colors} size={19} />
              </span>
              <span className="dp-agent-copy">
                <span className="dp-agent-name">{agent.name}</span>
                <span className="dp-agent-subtitle">{agent.subtitle}</span>
              </span>
            </div>
          ))}
        </div>

        <div className="dp-sidebar-footer">
          <div className="dp-footer-link">
            <Headphones strokeWidth={1.7} />
            <span>Support</span>
          </div>
          <div className="dp-footer-link">
            <Settings strokeWidth={1.7} />
            <span>Settings</span>
          </div>
          <div className="dp-board-card">
            <span className="dp-board-avatar">
              <BoardGlyph />
            </span>
            <span className="dp-board-copy">
              <strong>Board team</strong>
              <small>higboardui.com</small>
            </span>
            <ChevronDown strokeWidth={2} />
          </div>
        </div>
      </aside>

      <div className="dp-conversation">
        <div className="dp-conv-header">
          <div className="dp-thread-chip">
            <span className="dp-chip-glyph">
              <AgentGlyph kind="flower" colors={["#9d8be6", "#de96d4", "#7fa9f0"]} size={11} />
            </span>
            <span>SEO + Security + Product +1</span>
          </div>
          <div className="dp-header-actions">
            <button className="dp-square-button" tabIndex={-1} aria-label="Share thread">
              <MiniArrowUp />
            </button>
            <button className="dp-square-button" tabIndex={-1} aria-label="More thread options">
              <MiniDots />
            </button>
          </div>
        </div>

        <div className="dp-empty-state">
          <div className="dp-mascot-cluster">
            <ClusterArt />
            <ClusterOverlay />
          </div>
          <h3 className="dp-empty-title">A few minds, one conversation.</h3>
          <p className="dp-empty-copy">
            seo bot, customer success agent, Product planner, Support
            <br />
            guide are here. Send a message to get everyone&apos;s perspective.
          </p>
        </div>
      </div>
    </div>
  );
}
