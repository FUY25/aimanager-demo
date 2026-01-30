import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Inbox,
  Settings,
  Database,
  Folder,
  LayoutDashboard,
  LayoutGrid,
  Palette,
  MessageSquare,
  Files,
  ChevronDown,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';

const baseItem =
  'flex items-center gap-3 rounded-md text-xs font-medium transition-colors';

const getItemClass = (isActive: boolean, collapsed: boolean) =>
  [
    baseItem,
    collapsed ? 'justify-center px-2 py-2' : 'px-3 py-2',
    isActive
      ? 'bg-bg-tertiary text-text-primary'
      : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary',
  ].join(' ');

export default function LeftSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [projectExpanded, setProjectExpanded] = useState(true);
  const location = useLocation();
  const isAgentsRoute = location.pathname.startsWith('/agents');

  return (
    <aside
      className={[
        'h-screen sticky top-0 border-r border-border bg-bg-elevated flex flex-col',
        collapsed ? 'w-16' : 'w-64',
      ].join(' ')}
    >
      <div className="px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md border border-border bg-bg-tertiary flex items-center justify-center text-xs font-semibold text-text-primary">
            AI
          </div>
          {!collapsed && (
            <span className="text-sm font-semibold text-text-primary">AI Agent Manager</span>
          )}
        </div>
        {!collapsed ? (
          <button
            onClick={() => setCollapsed(true)}
            className="p-1.5 rounded-md text-text-tertiary hover:text-text-primary hover:bg-bg-tertiary"
            aria-label="Collapse sidebar"
          >
            <PanelLeftClose size={16} />
          </button>
        ) : (
          <button
            onClick={() => setCollapsed(false)}
            className="p-1.5 rounded-md text-text-tertiary hover:text-text-primary hover:bg-bg-tertiary"
            aria-label="Expand sidebar"
          >
            <PanelLeftOpen size={16} />
          </button>
        )}
      </div>

      <nav className="px-3 space-y-4">
        <div className="space-y-1">
          <NavLink to="/inbox" className={({ isActive }) => getItemClass(isActive, collapsed)}>
            <Inbox size={16} />
            {!collapsed && <span>Inbox</span>}
          </NavLink>
          <NavLink to="/chat" className={({ isActive }) => getItemClass(isActive, collapsed)}>
            <MessageSquare size={16} />
            {!collapsed && <span>Chat</span>}
          </NavLink>
        </div>

        <div className="space-y-2">
          {!collapsed && (
            <div className="px-3 text-[11px] uppercase tracking-wide text-text-tertiary">
              Workspace
            </div>
          )}

          {!collapsed && (
            <div className="px-3 text-[11px] uppercase tracking-wide text-text-tertiary">
              Projects
            </div>
          )}
          <div className={collapsed ? '' : 'px-1'}>
            <button
              type="button"
              onClick={() => setProjectExpanded((prev) => !prev)}
              className={`${getItemClass(false, collapsed)} w-full`}
              aria-expanded={projectExpanded}
            >
              <Folder size={16} />
              {!collapsed && (
                <div className="flex items-center gap-2">
                  <span className="truncate">E-commerce Platform Rebuild</span>
                  <ChevronDown
                    size={14}
                    className={`text-text-tertiary ${projectExpanded ? '' : '-rotate-90'}`}
                  />
                </div>
              )}
            </button>
            {!collapsed && projectExpanded && (
              <div className="ml-6 mt-1 space-y-1">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) => getItemClass(isActive, false)}
                >
                  <LayoutDashboard size={14} />
                  <span>Dashboard</span>
                </NavLink>
                <NavLink
                  to="/agents/kanban"
                  className={({ isActive }) => getItemClass(isActive || isAgentsRoute, false)}
                >
                  <LayoutGrid size={14} />
                  <span>Agent views</span>
                </NavLink>
                <NavLink
                  to="/workflow"
                  className={({ isActive }) => getItemClass(isActive, false)}
                >
                  <Palette size={14} />
                  <span>Workflow</span>
                </NavLink>
                <NavLink
                  to="/files"
                  className={({ isActive }) => getItemClass(isActive, false)}
                >
                  <Files size={14} />
                  <span>Files</span>
                </NavLink>
              </div>
            )}
          </div>

        </div>

        <div className="space-y-1">
          <NavLink to="/api" className={({ isActive }) => getItemClass(isActive, collapsed)}>
            <Database size={16} />
            {!collapsed && <span>API usage</span>}
          </NavLink>
          <button className={getItemClass(false, collapsed)} title="Settings">
            <Settings size={16} />
            {!collapsed && <span>Settings</span>}
          </button>
        </div>
      </nav>

      <div className="mt-auto px-3 py-4">
        {collapsed ? (
          <button
            onClick={() => setCollapsed(false)}
            className="w-full flex items-center justify-center p-2 rounded-md text-text-tertiary hover:text-text-primary hover:bg-bg-tertiary"
            aria-label="Expand sidebar"
          >
            <PanelLeftOpen size={16} />
          </button>
        ) : (
          <button
            onClick={() => setCollapsed(true)}
            className="w-full flex items-center justify-center gap-2 p-2 rounded-md text-text-tertiary hover:text-text-primary hover:bg-bg-tertiary text-xs"
          >
            <PanelLeftClose size={14} />
            Collapse
          </button>
        )}
      </div>
    </aside>
  );
}
