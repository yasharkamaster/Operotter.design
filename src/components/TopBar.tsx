import {
  ChevronDown,
  Folder,
  GitBranch,
  House,
  Plus,
  Share2,
  X,
} from "lucide-react";

type TopBarProps = {
  activeWorkspace: string;
  onWorkspace: (workspace: string) => void;
  onShare: () => void;
  onCreatePr: () => void;
};

function CrystalMark() {
  return (
    <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
      <g fill="none" stroke="#1fc6f5" strokeWidth="1.75">
        <ellipse cx="12" cy="12" rx="10.4" ry="4.3" />
        <ellipse cx="12" cy="12" rx="10.4" ry="4.3" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10.4" ry="4.3" transform="rotate(120 12 12)" />
      </g>
      <circle cx="12" cy="12" r="2" fill="#1fc6f5" />
    </svg>
  );
}

function FirstviewMark() {
  return (
    <svg viewBox="0 0 18 18" width="14" height="14" aria-hidden="true">
      <path
        d="M3.4 3.2 9 12.2l5.6-9"
        fill="none"
        stroke="#8a8a8a"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9 15.2v.01" stroke="#8a8a8a" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

function ViblMark() {
  return (
    <svg viewBox="0 0 18 18" width="14" height="14" aria-hidden="true">
      <circle cx="9" cy="9" r="7.4" fill="#4a4a4a" />
      <path
        d="M5.9 12.1 8.7 5.6h.7l2.8 6.5M6.9 10.1h4.3"
        fill="none"
        stroke="#181818"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const tabs = [
  { id: "crystal-ui", label: "crystal-ui", mark: <CrystalMark /> },
  { id: "firstview-ai", label: "firstview-ai", mark: <FirstviewMark /> },
  { id: "vibl.me", label: "vibl.me", mark: <ViblMark /> },
];

export default function TopBar({
  activeWorkspace,
  onWorkspace,
  onShare,
  onCreatePr,
}: TopBarProps) {
  return (
    <header className="topbar" data-tauri-drag-region>
      <div className="topbar-left">
        <button className="icon-button home-button" title="Home" aria-label="Home">
          <House size={15} strokeWidth={1.6} />
        </button>
        <button className="icon-button layout-button" title="Workspace layout" aria-label="Workspace layout">
          <svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="2.2" y="2.2" width="13.6" height="13.6" rx="2.4" />
            <path d="M7 2.5v13M7.2 6.2h8.2" />
            <path d="M9.3 4.2h.01M9.3 8h.01M9.3 11.7h.01" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>

        <nav className="workspace-tabs" aria-label="Open projects">
          {tabs.map((tab) => {
            const active = activeWorkspace === tab.id;
            return (
              <button
                key={tab.id}
                className={`workspace-tab ${active ? "active" : ""}`}
                onClick={() => onWorkspace(tab.id)}
                title={tab.label}
              >
                <span className="workspace-mark">{tab.mark}</span>
                <span className="workspace-label">{tab.label}</span>
                {active && (
                  <span className="workspace-close" aria-label="Close tab">
                    <X size={11} strokeWidth={2.2} />
                  </span>
                )}
              </button>
            );
          })}
          <button className="workspace-add" aria-label="New project">
            <Plus size={15} strokeWidth={1.8} />
          </button>
        </nav>
      </div>

      <div className="topbar-right">
        <div className="collaborators" aria-label="Collaborators">
          <img src="/avatars/avatar-1.png" alt="Alex" className="avatar avatar-one" />
          <img src="/avatars/avatar-2.png" alt="Mira" className="avatar avatar-two" />
        </div>
        <button className="share-button" onClick={onShare}>
          <Share2 size={12} strokeWidth={1.9} className="share-glyph" />
          Share
        </button>
        <div className="repo-switcher">
          <button className="repo-segment" title="Repository">
            <Folder size={13} strokeWidth={1.6} />
            <span>crystal-ui</span>
          </button>
          <button className="repo-segment branch-segment" title="Branch">
            <GitBranch size={13} strokeWidth={1.6} />
            <span>v2-agent</span>
            <ChevronDown size={11} strokeWidth={2} className="branch-chevron" />
          </button>
        </div>
        <button className="create-pr" onClick={onCreatePr}>
          Create PR
        </button>
      </div>
    </header>
  );
}
