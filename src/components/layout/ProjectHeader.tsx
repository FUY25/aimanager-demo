import { mockProject } from '../../data/mockData';
import { Activity, AlertCircle, Folder } from 'lucide-react';

export default function ProjectHeader() {
  const { name, status, tasks, agents } = mockProject;

  const statusColors = {
    active: 'bg-success',
    paused: 'bg-primary-400',
    completed: 'bg-primary-300',
  };

  const totalTasks = tasks.length;
  const blockedTasks = tasks.filter(t => t.status === 'blocked').length;
  const activeAgents = agents.filter(a => a.status === 'active' || a.status === 'busy').length;

  return (
    <div className="mb-3">
      <div className="flex flex-wrap items-center gap-4 text-xs">
        <div className="flex items-center gap-2">
          <Folder className="text-text-tertiary" size={18} />
          <h2 className="text-sm font-semibold text-text-primary">{name}</h2>
        </div>
        <div className="flex items-center gap-2 text-text-tertiary">
          <div className={`w-2 h-2 rounded-full ${statusColors[status]}`} />
          <span className="capitalize text-text-secondary">{status}</span>
        </div>
        <div className="flex items-center gap-2 text-text-tertiary">
          <Activity size={14} />
          <span className="text-text-secondary">{totalTasks} tasks</span>
        </div>
        <div className="flex items-center gap-2 text-text-tertiary">
          <span className="text-sm">🤖</span>
          <span className="text-text-secondary">{activeAgents} agents</span>
        </div>
        {blockedTasks > 0 && (
          <div className="flex items-center gap-2 text-error">
            <AlertCircle size={14} />
            <span>{blockedTasks} blocked</span>
          </div>
        )}
      </div>
    </div>
  );
}
