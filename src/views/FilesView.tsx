import { useMemo, useState } from 'react';
import { mockProject } from '../data/mockData';
import {
  ChevronRight,
  Folder,
  FileText,
  FileCode,
  Image,
  FileSpreadsheet,
  Database,
  Search,
  HardDrive,
  Clock,
  Star,
  ArrowLeft,
  Plus,
} from 'lucide-react';

interface FileNode {
  id: string;
  name: string;
  type: 'folder' | 'file';
  kind?: string;
  size?: string;
  modified?: string;
  owner?: string;
  children?: FileNode[];
}

const projectNode: FileNode = {
  id: `project-${mockProject.id}`,
  name: mockProject.name,
  type: 'folder',
  children: [
    {
      id: 'project-folder',
      name: 'project',
      type: 'folder',
      children: [
        {
          id: 'src',
          name: 'src',
          type: 'folder',
          children: [
            {
              id: 'components',
              name: 'components',
              type: 'folder',
              children: [
                {
                  id: 'component-1',
                  name: 'AgentCard.tsx',
                  type: 'file',
                  kind: 'TypeScript React',
                  size: '5 KB',
                  modified: 'Jan 29, 2026',
                  owner: 'Codex',
                },
                {
                  id: 'component-2',
                  name: 'TaskList.tsx',
                  type: 'file',
                  kind: 'TypeScript React',
                  size: '7 KB',
                  modified: 'Jan 29, 2026',
                  owner: 'Claude',
                },
              ],
            },
            {
              id: 'hooks',
              name: 'hooks',
              type: 'folder',
              children: [
                {
                  id: 'hook-1',
                  name: 'useAgents.ts',
                  type: 'file',
                  kind: 'TypeScript',
                  size: '3 KB',
                  modified: 'Jan 28, 2026',
                  owner: 'Gemini',
                },
              ],
            },
            {
              id: 'styles',
              name: 'styles',
              type: 'folder',
              children: [
                {
                  id: 'style-1',
                  name: 'tokens.css',
                  type: 'file',
                  kind: 'CSS',
                  size: '9 KB',
                  modified: 'Jan 27, 2026',
                  owner: 'Fuyu',
                },
              ],
            },
          ],
        },
        {
          id: 'design',
          name: 'design',
          type: 'folder',
          children: [
            {
              id: 'design-1',
              name: 'Dashboard.png',
              type: 'file',
              kind: 'PNG Image',
              size: '2.2 MB',
              modified: 'Jan 26, 2026',
              owner: 'Mika',
            },
            {
              id: 'design-2',
              name: 'Color Tokens.csv',
              type: 'file',
              kind: 'Spreadsheet',
              size: '48 KB',
              modified: 'Jan 24, 2026',
              owner: 'Ava',
            },
          ],
        },
        {
          id: 'database',
          name: 'database',
          type: 'folder',
          children: [
            {
              id: 'db-1',
              name: 'schema.sql',
              type: 'file',
              kind: 'SQL',
              size: '14 KB',
              modified: 'Jan 23, 2026',
              owner: 'Codex',
            },
          ],
        },
        {
          id: 'readme',
          name: 'README.md',
          type: 'file',
          kind: 'Markdown Document',
          size: '6 KB',
          modified: 'Jan 28, 2026',
          owner: 'Fuyu',
        },
      ],
    },
    {
      id: 'project-docs',
      name: 'docs',
      type: 'folder',
      children: [
        {
          id: 'doc-1',
          name: 'Product Spec.md',
          type: 'file',
          kind: 'Markdown Document',
          size: '42 KB',
          modified: 'Jan 28, 2026',
          owner: 'Fuyu',
        },
        {
          id: 'doc-2',
          name: 'Auth Flows.pdf',
          type: 'file',
          kind: 'PDF Document',
          size: '1.6 MB',
          modified: 'Jan 27, 2026',
          owner: 'Ava',
        },
      ],
    },
    {
      id: 'project-knowledge',
      name: 'knowledge',
      type: 'folder',
      children: [
        {
          id: 'knowledge-1',
          name: 'session-brief.md',
          type: 'file',
          kind: 'Markdown Document',
          size: '4 KB',
          modified: 'Jan 29, 2026',
          owner: 'Fuyu',
        },
      ],
    },
    {
      id: 'project-agents',
      name: 'agents',
      type: 'folder',
      children: [
        {
          id: 'agent-1',
          name: 'claude-opus',
          type: 'folder',
          children: [
            {
              id: 'agent-1-profile',
              name: 'agent.md',
              type: 'file',
              kind: 'Markdown Document',
              size: '2 KB',
              modified: 'Jan 28, 2026',
              owner: 'Fuyu',
            },
          ],
        },
      ],
    },
    {
      id: 'project-outputs',
      name: 'outputs',
      type: 'folder',
      children: [
        {
          id: 'output-1',
          name: 'release-summary.md',
          type: 'file',
          kind: 'Markdown Document',
          size: '12 KB',
          modified: 'Jan 28, 2026',
          owner: 'Claude',
        },
      ],
    },
  ],
};

const fileTree: FileNode = {
  id: 'workspace',
  name: 'Workspace',
  type: 'folder',
  children: [
    {
      id: 'projects',
      name: 'projects',
      type: 'folder',
      children: [projectNode],
    },
    {
      id: 'apprentices',
      name: 'apprentices',
      type: 'folder',
      children: [
        {
          id: 'apprentice-frontend',
          name: 'frontend-specialist',
          type: 'folder',
          children: [
            {
              id: 'apprentice-frontend-profile',
              name: 'profile.md',
              type: 'file',
              kind: 'Markdown Document',
              size: '6 KB',
              modified: 'Jan 28, 2026',
              owner: 'Fuyu',
            },
            {
              id: 'apprentice-frontend-soul',
              name: 'soul.md',
              type: 'file',
              kind: 'Markdown Document',
              size: '2 KB',
              modified: 'Jan 27, 2026',
              owner: 'Fuyu',
            },
          ],
        },
      ],
    },
    {
      id: 'skills',
      name: 'skills',
      type: 'folder',
      children: [
        {
          id: 'skills-index',
          name: 'skills.json',
          type: 'file',
          kind: 'JSON',
          size: '4 KB',
          modified: 'Jan 29, 2026',
          owner: 'Fuyu',
        },
      ],
    },
    {
      id: 'mcps',
      name: 'mcps',
      type: 'folder',
      children: [
        {
          id: 'mcps-index',
          name: 'mcps.json',
          type: 'file',
          kind: 'JSON',
          size: '3 KB',
          modified: 'Jan 29, 2026',
          owner: 'Fuyu',
        },
      ],
    },
    {
      id: 'docs',
      name: 'docs',
      type: 'folder',
      children: [
        {
          id: 'doc-standards',
          name: 'standards.md',
          type: 'file',
          kind: 'Markdown Document',
          size: '5 KB',
          modified: 'Jan 26, 2026',
          owner: 'Fuyu',
        },
      ],
    },
    {
      id: 'system',
      name: 'system',
      type: 'folder',
      children: [
        {
          id: 'system-policy',
          name: 'policies.md',
          type: 'file',
          kind: 'Markdown Document',
          size: '5 KB',
          modified: 'Jan 25, 2026',
          owner: 'Fuyu',
        },
      ],
    },
  ],
};

const findPathToId = (node: FileNode, targetId: string, path: FileNode[] = []): FileNode[] | null => {
  const nextPath = [...path, node];
  if (node.id === targetId) return nextPath;
  if (!node.children) return null;
  for (const child of node.children) {
    const result = findPathToId(child, targetId, nextPath);
    if (result) return result;
  }
  return null;
};

const getIconForItem = (item: FileNode) => {
  if (item.type === 'folder') return Folder;

  const name = item.name.toLowerCase();
  if (name.endsWith('.png') || name.endsWith('.jpg') || name.endsWith('.jpeg')) return Image;
  if (name.endsWith('.csv') || name.endsWith('.xls')) return FileSpreadsheet;
  if (name.endsWith('.sql')) return Database;
  if (name.endsWith('.ts') || name.endsWith('.tsx') || name.endsWith('.js')) return FileCode;
  return FileText;
};

export default function FilesView() {
  const initialPath =
    findPathToId(fileTree, projectNode.id) ||
    findPathToId(fileTree, 'projects') ||
    [fileTree];
  const [path, setPath] = useState<FileNode[]>(initialPath);
  const [searchTerm, setSearchTerm] = useState('');

  const currentFolder = path[path.length - 1];
  const items = currentFolder.children || [];

  const filteredItems = useMemo(() => {
    if (!searchTerm.trim()) return items;
    return items.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [items, searchTerm]);

  const openFolder = (folder: FileNode) => {
    if (folder.type !== 'folder') return;
    setPath(prev => [...prev, folder]);
  };

  const goToCrumb = (index: number) => {
    setPath(prev => prev.slice(0, index + 1));
  };

  const goUp = () => {
    if (path.length > 1) {
      setPath(prev => prev.slice(0, prev.length - 1));
    }
  };

  return (
    <div className="flex-1 flex overflow-hidden h-full min-h-0">
      <aside className="w-64 border-r border-border bg-bg-tertiary px-4 py-5 space-y-6 h-full">
        <div>
          <div className="text-xs uppercase tracking-wide text-text-tertiary mb-3">Favorites</div>
          <div className="space-y-2 text-xs">
            <button className="w-full flex items-center gap-2 px-3 py-2 rounded-md bg-bg-elevated border border-border text-text-primary">
              <Star size={14} />
              Project Files
            </button>
            <button className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-text-secondary hover:bg-bg-elevated/70">
              <Clock size={14} />
              Recent
            </button>
            <button className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-text-secondary hover:bg-bg-elevated/70">
              <HardDrive size={14} />
              Storage
            </button>
          </div>
        </div>

        <div>
          <div className="text-xs uppercase tracking-wide text-text-tertiary mb-3">Pinned</div>
          <div className="space-y-2 text-xs">
            {fileTree.children?.filter(child => child.type === 'folder').map(folder => (
              <button
                key={folder.id}
                onClick={() => openFolder(folder)}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-text-secondary hover:bg-bg-elevated/70"
              >
                <Folder size={14} />
                {folder.name}
              </button>
            ))}
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden min-h-0">
        <div className="border-b border-border bg-bg-elevated px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={goUp}
              className="p-2 rounded-md bg-bg-tertiary border border-border text-text-secondary hover:text-text-primary disabled:opacity-40"
              disabled={path.length === 1}
              aria-label="Go up"
            >
              <ArrowLeft size={14} />
            </button>
            <div className="flex items-center text-xs text-text-secondary">
              {path.map((crumb, index) => (
                <div key={crumb.id} className="flex items-center">
                  <button
                    onClick={() => goToCrumb(index)}
                    className="hover:text-text-primary"
                  >
                    {crumb.name}
                  </button>
                  {index < path.length - 1 && (
                    <ChevronRight size={14} className="mx-2 text-text-tertiary" />
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 bg-bg-tertiary border border-border rounded-md px-3 py-2">
              <Search size={14} className="text-text-tertiary" />
              <input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className="w-40 bg-transparent text-xs text-text-primary placeholder:text-text-tertiary focus:outline-none"
                placeholder="Search folder"
              />
            </div>
            <button className="flex items-center gap-2 text-xs px-3 py-2 bg-bg-tertiary border border-border rounded-md text-text-secondary hover:text-text-primary">
              <Plus size={14} />
              New folder
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-6 bg-bg-elevated">
          <div className="grid grid-cols-[minmax(0,1fr)_140px_140px_120px] text-[11px] uppercase tracking-wide text-text-tertiary pb-2 border-b border-border">
            <div>Name</div>
            <div>Kind</div>
            <div>Modified</div>
            <div>Owner</div>
          </div>
          <div className="divide-y divide-border">
            {filteredItems.map(item => {
              const Icon = getIconForItem(item);
              const isFolder = item.type === 'folder';
              return (
                <button
                  key={item.id}
                  onClick={() => openFolder(item)}
                  className="w-full grid grid-cols-[minmax(0,1fr)_140px_140px_120px] text-left text-xs text-text-primary py-3 hover:bg-bg-tertiary"
                  disabled={!isFolder}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={16} className="text-text-tertiary" />
                    <span className="truncate">{item.name}</span>
                  </div>
                  <div className="text-text-secondary">{item.kind || 'Folder'}</div>
                  <div className="text-text-secondary">{item.modified || '--'}</div>
                  <div className="text-text-secondary">{item.owner || '--'}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
