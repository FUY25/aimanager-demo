import { Task, Agent } from '../types';
import { Link2, AlertCircle, User } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  agent?: Agent;
  onClick?: () => void;
}

export default function TaskCard({ task, agent, onClick }: TaskCardProps) {
  const priorityColors = {
    low: 'border-primary-200',
    medium: 'border-primary-300',
    high: 'border-primary-500',
  };

  return (
    <div
      onClick={onClick}
      className={`
        bg-bg-elevated border-l-4 ${priorityColors[task.priority]}
        rounded-xl p-4 mb-3 cursor-pointer
        hover:shadow-soft transition-all duration-200
        border border-border
      `}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-medium text-text-tertiary">
            #{task.id.split('-')[1]}
          </span>
        </div>
      </div>

      <h3 className="text-sm font-semibold text-text-primary mb-2 line-clamp-2 leading-snug">
        {task.title}
      </h3>

      <p className="text-xs text-text-tertiary mb-3 line-clamp-2 leading-relaxed">
        {task.description}
      </p>

      {agent && (
        <div className="flex items-center gap-2 mb-3 px-2 py-1.5 bg-bg-tertiary border border-border rounded-lg">
          <span className="text-base">{agent.avatar}</span>
          <span className="text-xs font-medium text-text-secondary">Assigned agent</span>
        </div>
      )}

      {task.assignedTo === null && (
        <div className="flex items-center gap-2 mb-3 px-2 py-1.5 bg-bg-tertiary border border-border rounded-lg">
          <User size={14} className="text-text-tertiary" />
          <span className="text-xs text-text-tertiary">Unassigned</span>
        </div>
      )}

      <div className="flex items-center justify-between pt-2 border-t border-border">
        <div className="flex items-center gap-3">
          {task.dependencies.length > 0 && (
            <div className="flex items-center gap-1 text-xs text-text-tertiary">
              <AlertCircle size={14} />
              <span>{task.dependencies.length} dep{task.dependencies.length > 1 ? 's' : ''}</span>
            </div>
          )}
          {task.blocks.length > 0 && (
            <div className="flex items-center gap-1 text-xs text-text-secondary">
              <Link2 size={14} />
              <span>→#{task.blocks[0].split('-')[1]}</span>
            </div>
          )}
        </div>

        {task.status === 'in_progress' && (
          <div className="flex items-center gap-2">
            <div className="w-20 h-2 bg-primary-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-brand transition-all duration-300"
                style={{ width: `${task.progress}%` }}
              />
            </div>
            <span className="text-xs font-medium text-text-secondary">{task.progress}%</span>
          </div>
        )}

        {task.status === 'done' && (
          <span className="text-xs text-success font-semibold">✓ Complete</span>
        )}

        {task.status === 'blocked' && (
          <span className="text-xs text-error font-semibold">⚠ Blocked</span>
        )}
      </div>
    </div>
  );
}
