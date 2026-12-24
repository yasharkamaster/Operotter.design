import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Columns2,
  File,
  Plus,
  Search,
} from "lucide-react";
import { layerTree, pages, type LayerNode, type Page } from "../data";
import { BranchIcon } from "./Logo";

export type SidebarTab = "pages" | "library" | "assets";

type Props = {
  tab: SidebarTab;
  onTab: (tab: SidebarTab) => void;
  activePage: string;
  onPage: (page: Page) => void;
  selectedLayer: string | null;
  onSelectLayer: (id: string | null) => void;
  onToast: (message: string) => void;
};

const libraryItems = [
  { name: "Agent avatar", meta: "Component" },
  { name: "Chat bubble", meta: "Component" },
  { name: "Segmented tabs", meta: "Component" },
  { name: "Command bar", meta: "Component" },
  { name: "Prompt composer", meta: "Component" },
];

const assetItems = [
  { name: "brand-mark.svg", meta: "SVG" },
  { name: "avatar-team-01.png", meta: "PNG" },
  { name: "avatar-team-02.png", meta: "PNG" },
  { name: "grid-noise.png", meta: "PNG" },
  { name: "Inter-Variable.woff2", meta: "FONT" },
];

function PlayButton() {
  return (
    <button className="run-button" aria-label="Preview project" title="Preview">
      <svg viewBox="0 0 14 14" width="13" height="13" aria-hidden="true">
        <path d="M4.3 2.5 11 7l-6.7 4.5Z" fill="currentColor" />
      </svg>
    </button>
  );
}

function ProjectGlyph() {
  return (
    <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">
      <rect x="4.5" y="2.5" width="11" height="15" rx="2.4" fill="#d5d5d5" />
      <rect x="2.6" y="8" width="5.5" height="7.2" rx="2.4" fill="#f1f1f1" />
      <circle cx="5.2" cy="11.7" r="1" fill="#4a4a4a" />
      <path d="M10.7 6.2h2.8M10.7 8.6h2.8" stroke="#777" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M8.2 3.4 9.6 2.2l1.8 1.2" stroke="#d5d5d5" strokeWidth="1.4" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function FrameIcon() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true">
      <path d="M5.4 2.2v11.6M10.6 2.2v11.6M2.2 5.4h11.6M2.2 10.6h11.6" />
    </svg>
  );
}

function StackIcon() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.45" aria-hidden="true">
      <rect x="2.1" y="3.1" width="11.8" height="4" rx="2" />
      <rect x="2.1" y="8.9" width="11.8" height="4" rx="2" />
    </svg>
  );
}

function LayerIcon({ type }: { type: LayerNode["type"] }) {
  if (type === "frame") return <FrameIcon />;
  if (type === "component") {
    return (
      <span className="layer-diamond" aria-hidden="true">
        <svg viewBox="0 0 12 12" width="11" height="11">
          <rect x="2.7" y="2.7" width="6.6" height="6.6" rx="1" transform="rotate(45 6 6)" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </span>
    );
  }
  return <StackIcon />;
}

function LayerBranch({
  node,
  depth,
  expanded,
  onToggle,
  selectedLayer,
  onSelectLayer,
}: {
  node: LayerNode;
  depth: number;
  expanded: Record<string, boolean>;
  onToggle: (id: string) => void;
  selectedLayer: string | null;
  onSelectLayer: (id: string) => void;
}) {
  const hasChildren = Boolean(node.children?.length);
  const showChevron = node.type !== "component";
  const isOpen = expanded[node.id] ?? true;
  const selected = selectedLayer === node.id;
  const isTopRow = node.id === "top-row" || node.id === "header";

  return (
    <>
      <div
        className={`layer-row ${selected ? "selected" : ""} ${node.type === "frame" ? "layer-root" : ""}`}
        style={{ paddingLeft: 9 + depth * 18.5 }}
        onClick={() => onSelectLayer(node.id)}
        role="treeitem"
        aria-expanded={showChevron ? isOpen : undefined}
        aria-selected={selected}
      >
        <button
          className={`layer-chevron ${showChevron ? "" : "hidden"}`}
          onClick={(event) => {
            event.stopPropagation();
            onToggle(node.id);
          }}
          tabIndex={-1}
          aria-label={isOpen ? "Collapse layer" : "Expand layer"}
        >
          {isOpen ? <ChevronDown size={10} strokeWidth={2} /> : <ChevronRight size={10} strokeWidth={2} />}
        </button>
        <span className={`layer-icon ${node.type === "component" ? "component" : ""}`}>
          {isTopRow ? <Columns2 size={11} strokeWidth={1.5} /> : <LayerIcon type={node.type} />}
        </span>
        <span className="layer-name">{node.name}</span>
      </div>
      {hasChildren &&
        isOpen &&
        node.children!.map((child) => (
          <LayerBranch
            key={child.id}
            node={child}
            depth={depth + 1}
            expanded={expanded}
            onToggle={onToggle}
            selectedLayer={selectedLayer}
            onSelectLayer={onSelectLayer}
          />
        ))}
    </>
  );
}

export default function LeftSidebar({
  tab,
  onTab,
  activePage,
  onPage,
  selectedLayer,
  onSelectLayer,
  onToast,
}: Props) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    "multi-agent-screen": true,
    sidebar: true,
    "top-row": true,
    "chat-list": false,
    footer: false,
    conversation: true,
    header: false,
    "empty-state": false,
  });

  const toggleLayer = (id: string) =>
    setExpanded((current) => ({ ...current, [id]: !(current[id] ?? true) }));

  return (
    <aside className="left-sidebar">
      <div className="project-header">
        <div className="project-identity">
          <span className="project-glyph">
            <ProjectGlyph />
          </span>
          <div className="project-meta">
            <div className="project-name-row">
              <BranchIcon size={12} />
              <span className="project-name">v2-agent</span>
              <ChevronDown size={12} strokeWidth={2} className="project-chevron" />
            </div>
            <div className="change-stats">
              <span className="additions">+244</span>
              <span className="deletions">-39</span>
            </div>
          </div>
        </div>
        <PlayButton />
      </div>

      <div className="segmented left-segments" role="tablist" aria-label="Sidebar sections">
        {(["pages", "library", "assets"] as SidebarTab[]).map((item) => (
          <button
            key={item}
            className={`segment ${tab === item ? "active" : ""}`}
            onClick={() => onTab(item)}
            role="tab"
            aria-selected={tab === item}
          >
            {item[0].toUpperCase() + item.slice(1)}
          </button>
        ))}
      </div>

      {tab === "pages" && (
        <>
          <div className="section-heading pages-heading">
            <span>Pages</span>
            <div className="heading-actions">
              <button className="plain-icon-button" title="Search pages" aria-label="Search pages" onClick={() => onToast("Search pages — type to filter (demo)")}>
                <Search size={16} strokeWidth={2} />
              </button>
              <button className="plain-icon-button" title="New page" aria-label="New page" onClick={() => onToast("New page created in the current branch (demo)")}>
                <Plus size={18} strokeWidth={1.9} />
              </button>
            </div>
          </div>

          <div className="page-list" role="listbox" aria-label="Pages">
            {pages.map((page) => {
              const active = activePage === page.id;
              return (
                <button
                  key={page.id}
                  className={`page-row ${active ? "active" : ""}`}
                  onClick={() => onPage(page)}
                  role="option"
                  aria-selected={active}
                >
                  <File size={13} strokeWidth={1.6} className="page-file-icon" />
                  <span className="page-name">{page.name}</span>
                  <span className="page-ext">{page.ext}</span>
                </button>
              );
            })}
          </div>

          <div className="sidebar-divider" />

          <div className="section-heading layers-heading">
            <span>Layers</span>
          </div>

          <div className="layer-tree" role="tree" aria-label="Layers">
            {layerTree.map((node) => (
              <LayerBranch
                key={node.id}
                node={node}
                depth={0}
                expanded={expanded}
                onToggle={toggleLayer}
                selectedLayer={selectedLayer}
                onSelectLayer={(id) => onSelectLayer(selectedLayer === id ? null : id)}
              />
            ))}
          </div>
        </>
      )}

      {tab === "library" && (
        <>
          <div className="section-heading pages-heading">
            <span>Components</span>
            <div className="heading-actions">
              <button className="plain-icon-button" title="Search components" aria-label="Search components">
                <Search size={15} strokeWidth={1.7} />
              </button>
              <button className="plain-icon-button" title="New component" aria-label="New component" onClick={() => onToast("New component (demo)")}>
                <Plus size={16} strokeWidth={1.7} />
              </button>
            </div>
          </div>
          <div className="page-list">
            {libraryItems.map((item, index) => (
              <button key={item.name} className={`page-row library-row ${index === 0 ? "active" : ""}`} onClick={() => onToast(`${item.name} inserted on canvas (demo)`)}>
                <span className="library-swatch" />
                <span className="page-name">{item.name}</span>
                <span className="page-ext">{item.meta}</span>
              </button>
            ))}
          </div>
          <div className="panel-empty-note">
            Components stay in sync across every page in <strong>v2-agent</strong>.
          </div>
        </>
      )}

      {tab === "assets" && (
        <>
          <div className="section-heading pages-heading">
            <span>Assets</span>
            <div className="heading-actions">
              <button className="plain-icon-button" title="Search assets" aria-label="Search assets">
                <Search size={15} strokeWidth={1.7} />
              </button>
              <button className="plain-icon-button" title="Upload asset" aria-label="Upload asset" onClick={() => onToast("Drop files here to upload (demo)")}>
                <Plus size={16} strokeWidth={1.7} />
              </button>
            </div>
          </div>
          <div className="page-list">
            {assetItems.map((item) => (
              <button key={item.name} className="page-row asset-row" onClick={() => onToast(`${item.name} copied to canvas (demo)`)}>
                <span className="asset-thumb" />
                <span className="page-name">{item.name}</span>
                <span className="page-ext">{item.meta}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </aside>
  );
}
