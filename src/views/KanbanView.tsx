import { useState } from 'react';
import { mockTasks, mockAgents } from '../data/mockData';
import { Task, TaskStatus } from '../types';
import TaskCard from '../components/TaskCard';
import { Plus, X } from 'lucide-react';

export default function KanbanView() {
  const [tasks] = useState<Task[]>(mockTasks);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const columns: { status: TaskStatus; label: string; color: string }[] = [
    { status: 'todo', label: 'To Do', color: 'bg-primary-100 text-text-secondary' },
    { status: 'in_progress', label: 'In Progress', color: 'bg-accent-100 text-accent-700' },
    { status: 'done', label: 'Done', color: 'bg-primary-100 text-success' },
    { status: 'blocked', label: 'Blocked', color: 'bg-primary-100 text-error' },
  ];

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter(task => task.status === status);
  };

  const getAgentById = (agentId: string | null) => {
    if (!agentId) return undefined;
    return mockAgents.find(agent => agent.id === agentId);
  };

  return (
    <div className="flex-1 overflow-hidden">
      <div className="px-4 sm:px-6 lg:px-8 pt-4 flex items-center gap-2 text-xs">
        <button className="px-3 py-1 rounded-full border border-border bg-bg-tertiary text-text-primary">
          All
        </button>
        <button className="px-3 py-1 rounded-full border border-border text-text-tertiary hover:text-text-primary">
          Assigned
        </button>
        <button className="px-3 py-1 rounded-full border border-border text-text-tertiary hover:text-text-primary">
          Blocked
        </button>
        <div className="ml-auto text-text-tertiary">12 tasks</div>
      </div>

      <div className="h-full flex gap-4 p-4 sm:p-6 lg:p-8 overflow-x-auto">
        {columns.map((column) => {
          const columnTasks = getTasksByStatus(column.status);

          return (
            <div
              key={column.status}
              className="flex-shrink-0 w-80 bg-bg-tertiary border border-border rounded-xl p-4"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <h3 className="text-[11px] font-semibold text-text-primary uppercase tracking-wide">
                    {column.label}
                  </h3>
                  <span className={`text-[11px] font-semibold ${column.color} px-2.5 py-1 rounded-full border border-border`}>
                    {columnTasks.length}
                  </span>
                </div>
              </div>

              <div className="space-y-3 max-h-[calc(100vh-280px)] overflow-y-auto pr-2">
                {columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    agent={getAgentById(task.assignedTo)}
                    onClick={() => setSelectedTask(task)}
                  />
                ))}

                {columnTasks.length === 0 && (
                  <div className="text-center py-12 text-text-tertiary text-sm">
                    No tasks
                  </div>
                )}
              </div>

              {column.status === 'todo' && (
                <button className="w-full mt-4 flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-bg-elevated rounded-lg transition-all cursor-pointer border border-dashed border-border">
                  <Plus size={18} />
                  <span>Add Task</span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {selectedTask && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedTask(null)}
        >
          <div
          className="bg-bg-elevated rounded-2xl p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-strong border border-border"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-mono font-semibold text-text-tertiary">
                  #{selectedTask.id.split('-')[1]}
                </span>
                <span className="text-[11px] px-3 py-1 bg-bg-tertiary text-text-secondary rounded-full font-medium uppercase tracking-wide">
                  {selectedTask.status.replace('_', ' ')}
                </span>
                <span className={`text-[11px] px-3 py-1 rounded-full font-medium uppercase tracking-wide ${
                  selectedTask.priority === 'high' ? 'bg-primary-200 text-text-primary' :
                  selectedTask.priority === 'medium' ? 'bg-accent-100 text-accent-700' :
                  'bg-primary-100 text-text-secondary'
                }`}>
                  {selectedTask.priority}
                </span>
              </div>
              <h2 className="text-xl font-semibold text-text-primary leading-tight">
                {selectedTask.title}
              </h2>
            </div>
            <button
              onClick={() => setSelectedTask(null)}
              className="p-2 text-text-tertiary hover:text-text-primary hover:bg-bg-tertiary rounded-lg transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xs font-semibold text-text-primary mb-2 uppercase tracking-wide">Description</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{selectedTask.description}</p>
              </div>

              {selectedTask.assignedTo && (
                <div>
                  <h3 className="text-xs font-semibold text-text-primary mb-3 uppercase tracking-wide">Assigned To</h3>
                  <div className="flex items-center gap-3 p-3 bg-bg-tertiary border border-border rounded-lg">
                    <span className="text-2xl">{getAgentById(selectedTask.assignedTo)?.avatar}</span>
                    <div>
                      <div className="text-sm font-semibold text-text-primary">
                        {getAgentById(selectedTask.assignedTo)?.name}
                      </div>
                      <div className="text-xs text-text-tertiary">
                        {getAgentById(selectedTask.assignedTo)?.type}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {selectedTask.dependencies.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-text-primary mb-3 uppercase tracking-wide">Dependencies</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedTask.dependencies.map((depId) => {
                      const depTask = tasks.find(t => t.id === depId);
                      return (
                        <span
                          key={depId}
                          className="text-xs px-3 py-1.5 bg-bg-tertiary text-text-secondary rounded-lg font-medium cursor-pointer hover:bg-primary-100 transition-colors border border-border"
                        >
                          #{depId.split('-')[1]} {depTask?.title}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              {selectedTask.blocks.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-text-primary mb-3 uppercase tracking-wide">Blocks</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedTask.blocks.map((blockId) => {
                      const blockTask = tasks.find(t => t.id === blockId);
                      return (
                        <span
                          key={blockId}
                          className="text-xs px-3 py-1.5 bg-primary-100 text-text-secondary rounded-lg font-medium cursor-pointer hover:bg-primary-200 transition-colors border border-border"
                        >
                          #{blockId.split('-')[1]} {blockTask?.title}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              {selectedTask.status === 'in_progress' && (
                <div>
                  <h3 className="text-xs font-semibold text-text-primary mb-3 uppercase tracking-wide">Progress</h3>
                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-2.5 bg-primary-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-brand transition-all duration-300"
                        style={{ width: `${selectedTask.progress}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-text-primary min-w-[3rem] text-right">{selectedTask.progress}%</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
