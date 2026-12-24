import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy, ExternalLink, GitPullRequest, Link2, X } from "lucide-react";
import TopBar from "./components/TopBar";
import LeftSidebar, { type SidebarTab } from "./components/LeftSidebar";
import CanvasStage, { type Tool } from "./components/CanvasStage";
import AgentPanel from "./components/AgentPanel";
import { layerTree, type LayerNode, type Page } from "./data";

type Modal = "share" | "pr" | null;

const toolShortcuts: Record<string, Tool> = {
  v: "cursor",
  f: "frame",
  r: "shape",
  p: "pen",
  t: "text",
  c: "code",
};

function findLayerName(nodes: LayerNode[], id: string | null): string | null {
  if (!id) return null;
  for (const node of nodes) {
    if (node.id === id) return node.name;
    if (node.children) {
      const match = findLayerName(node.children, id);
      if (match) return match;
    }
  }
  return null;
}

function pageLabel(page: Page) {
  if (page.id === "agentic-chat") return "multi agent screen";
  return `${page.name} screen`;
}

export default function App() {
  const [workspace, setWorkspace] = useState("crystal-ui");
  const [sidebarTab, setSidebarTab] = useState<SidebarTab>("pages");
  const [activePage, setActivePage] = useState<Page>({
    id: "agentic-chat",
    name: "agentic chat",
    ext: ".tsx",
  });
  const [selectedLayer, setSelectedLayer] = useState<string | null>(null);
  const [tool, setTool] = useState<Tool>("cursor");
  const [generating, setGenerating] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [modal, setModal] = useState<Modal>(null);
  const [copied, setCopied] = useState(false);
  const [prCreated, setPrCreated] = useState(false);
  const toastTimer = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const editing =
        target &&
        (target.tagName === "TEXTAREA" ||
          target.tagName === "INPUT" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if (event.key === "Escape") {
        setModal(null);
        if (!editing) setSelectedLayer(null);
        return;
      }
      if (editing || event.metaKey || event.ctrlKey || event.altKey) return;
      const nextTool = toolShortcuts[event.key.toLowerCase()];
      if (nextTool) {
        setTool(nextTool);
        showToast(`${nextTool[0].toUpperCase() + nextTool.slice(1)} tool selected`);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showToast]);

  const selectedLayerName = findLayerName(layerTree, selectedLayer);

  const copyShareLink = async () => {
    const link = "https://operotter.design/share/crystal-ui/v2-agent";
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      // Clipboard access can be unavailable in preview frames; the link is still shown.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="app">
      <TopBar
        activeWorkspace={workspace}
        onWorkspace={(next) => {
          setWorkspace(next);
          if (next !== "crystal-ui") showToast(`Switched to ${next} (demo workspace)`);
        }}
        onShare={() => {
          setCopied(false);
          setModal("share");
        }}
        onCreatePr={() => {
          setPrCreated(false);
          setModal("pr");
        }}
      />

      <div className="workspace">
        <LeftSidebar
          tab={sidebarTab}
          onTab={setSidebarTab}
          activePage={activePage.id}
          onPage={(page) => {
            setActivePage(page);
            setSelectedLayer(null);
            if (page.id !== "agentic-chat") showToast(`${page.name}${page.ext} opened on canvas`);
          }}
          selectedLayer={selectedLayer}
          onSelectLayer={setSelectedLayer}
          onToast={showToast}
        />

        <CanvasStage
          tool={tool}
          onTool={setTool}
          generating={generating}
          pageTitle={pageLabel(activePage)}
          selectedLayerName={selectedLayerName}
          onToast={showToast}
        />

        <AgentPanel
          running={generating}
          onRunningChange={setGenerating}
          onToast={showToast}
          title="Multi-agent dashboard"
        />
      </div>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <span className="toast-dot" />
          {toast}
        </div>
      )}

      {modal === "share" && (
        <div className="modal-backdrop" onMouseDown={() => setModal(null)}>
          <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="share-title" onMouseDown={(event) => event.stopPropagation()}>
            <div className="modal-head">
              <div>
                <span className="modal-eyebrow">Collaborate</span>
                <h2 id="share-title">Share this project</h2>
              </div>
              <button className="modal-close" onClick={() => setModal(null)} aria-label="Close share dialog">
                <X size={15} strokeWidth={2} />
              </button>
            </div>
            <p className="modal-copy">Anyone with the link can view the live canvas and leave comments. Editors can join with the invite below.</p>
            <div className="share-link">
              <Link2 size={14} strokeWidth={1.8} />
              <span>operotter.design/share/crystal-ui/v2-agent</span>
              <button onClick={copyShareLink}>
                {copied ? <Check size={13} strokeWidth={2.2} /> : <Copy size={13} strokeWidth={1.8} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <div className="share-people">
              <div className="share-person">
                <img src="/avatars/avatar-1.png" alt="" />
                <div><strong>Alex Morgan</strong><span>alex@crystal-ui.dev</span></div>
                <span className="role-pill">Owner</span>
              </div>
              <div className="share-person">
                <img src="/avatars/avatar-2.png" alt="" />
                <div><strong>Mira Chen</strong><span>mira@crystal-ui.dev</span></div>
                <span className="role-pill">Can edit</span>
              </div>
            </div>
            <div className="modal-actions">
              <button className="button-secondary" onClick={() => setModal(null)}>Done</button>
              <button className="button-primary" onClick={() => { setModal(null); showToast("Invite link copied to clipboard"); void navigator.clipboard?.writeText("https://operotter.design/share/crystal-ui/v2-agent").catch(() => undefined); }}>
                <ExternalLink size={13} strokeWidth={2} /> Copy invite link
              </button>
            </div>
          </div>
        </div>
      )}

      {modal === "pr" && (
        <div className="modal-backdrop" onMouseDown={() => setModal(null)}>
          <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="pr-title" onMouseDown={(event) => event.stopPropagation()}>
            <div className="modal-head">
              <div>
                <span className="modal-eyebrow">Pull request</span>
                <h2 id="pr-title">Ship v2-agent changes</h2>
              </div>
              <button className="modal-close" onClick={() => setModal(null)} aria-label="Close pull request dialog">
                <X size={15} strokeWidth={2} />
              </button>
            </div>
            <div className="pr-summary">
              <div className="pr-branch-row">
                <span className="pr-branch">v2-agent</span>
                <span className="pr-arrow">→</span>
                <span className="pr-branch main">main</span>
              </div>
              <div className="pr-stats">
                <span>4 files changed</span>
                <span className="additions">+244</span>
                <span className="deletions">-39</span>
              </div>
            </div>
            <label className="pr-title-field">
              <span>Title</span>
              <input defaultValue="feat: multi-agent dashboard screen" />
            </label>
            <div className="changed-files">
              {[
                ["src/pages/agentic-chat.tsx", "+186", "-21"],
                ["src/components/AgentSidebar.tsx", "+42", "-12"],
                ["src/components/EmptyThread.tsx", "+16", "-6"],
                ["src/styles/tokens.css", "+0", "-0"],
              ].map(([file, add, del]) => (
                <div key={file} className="changed-file">
                  <span>{file}</span>
                  <em className="additions">{add}</em>
                  <em className="deletions">{del}</em>
                </div>
              ))}
            </div>
            {prCreated && (
              <div className="pr-created">
                <Check size={14} strokeWidth={2.4} />
                Pull request #128 opened — ready for review.
              </div>
            )}
            <div className="modal-actions">
              <button className="button-secondary" onClick={() => setModal(null)}>Cancel</button>
              <button
                className="button-primary"
                onClick={() => {
                  setPrCreated(true);
                  showToast("Pull request #128 created (demo)");
                }}
              >
                <GitPullRequest size={14} strokeWidth={2} />
                {prCreated ? "Open on GitHub" : "Create pull request"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
