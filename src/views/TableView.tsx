import { Fragment, useState } from 'react';
import { mockTasks, mockAgents } from '../data/mockData';
import { Task, Agent, RiskFlag } from '../types';
import { ChevronDown, ChevronRight, FileDiff, ExternalLink } from 'lucide-react';

export default function TableView() {
  const [expandedAgents, setExpandedAgents] = useState<Set<string>>(
    new Set(mockAgents.map(a => a.id))
  );
  const [selectedTasks, setSelectedTasks] = useState<Set<string>>(
    new Set(mockTasks.slice(0, 3).map(task => task.id))
  );

  const toggleAgent = (agentId: string) => {
    const newExpanded = new Set(expandedAgents);
    if (newExpanded.has(agentId)) {
      newExpanded.delete(agentId);
    } else {
      newExpanded.add(agentId);
    }
    setExpandedAgents(newExpanded);
  };

  const toggleTaskSelection = (taskId: string) => {
    const newSelected = new Set(selectedTasks);
    if (newSelected.has(taskId)) {
      newSelected.delete(taskId);
    } else {
      newSelected.add(taskId);
    }
    setSelectedTasks(newSelected);
  };

  const getTasksByAgent = (agentId: string | null) => {
    return mockTasks.filter(task => task.assignedTo === agentId);
  };

  const getTaskNote = (task: Task) => {
    if (task.status === 'blocked') {
      if (task.dependencies.length > 0) {
        return `Blocked until ${task.dependencies.length} dependency${task.dependencies.length > 1 ? 'ies' : ''} are resolved.`;
      }
      return 'Blocked pending clarification from stakeholders.';
    }
    if (task.riskFlags.includes('failing')) {
      return 'Repeated failures detected. Needs investigation.';
    }
    if (task.riskFlags.includes('needs_review')) {
      return 'Needs review before moving forward.';
    }
    return '';
  };

  const getBotName = (agent: Agent | null, agentTasks: Task[]) => {
    if (!agent) return 'Unassigned';
    const capabilityText = agent.capabilities.join(' ').toLowerCase();
    const taskText = agentTasks.map(task => task.title).join(' ').toLowerCase();

    if (capabilityText.includes('ui') || capabilityText.includes('frontend') || taskText.includes('design')) {
      return 'Design Agent';
    }
    if (capabilityText.includes('api') || capabilityText.includes('backend') || taskText.includes('api')) {
      return 'API Agent';
    }
    if (capabilityText.includes('testing') || taskText.includes('test')) {
      return 'QA Agent';
    }
    if (capabilityText.includes('database') || taskText.includes('schema')) {
      return 'Data Architect';
    }
    if (capabilityText.includes('devops') || taskText.includes('deploy')) {
      return 'Infra Agent';
    }
    return 'Generalist Agent';
  };

  const getAgentWorkingState = (flags: RiskFlag[]) => {
    if (flags.includes('failing')) {
      return {
        label: 'Stuck in debug',
        style: 'bg-primary-200 text-error',
      };
    }
    if (flags.includes('stuck') || flags.includes('needs_review')) {
      return {
        label: 'Needs attention',
        style: 'bg-accent-100 text-accent-700',
      };
    }
    return {
      label: 'Working fine!',
      style: 'bg-primary-100 text-success',
    };
  };

  const renderFiles = (files: string[]) => {
    if (files.length === 0) {
      return <span className="text-xs text-text-tertiary">—</span>;
    }
    const display = files.slice(0, 2);
    const remaining = files.length - display.length;
    return (
      <div className="flex flex-wrap gap-1">
        {display.map(file => (
          <span
            key={file}
            className="text-[11px] px-2 py-0.5 bg-bg-tertiary border border-border rounded-full text-text-secondary"
          >
            {file.split('/').slice(-1)[0]}
          </span>
        ))}
        {remaining > 0 && (
          <span className="text-[11px] px-2 py-0.5 bg-bg-tertiary border border-border rounded-full text-text-tertiary">
            +{remaining}
          </span>
        )}
      </div>
    );
  };

  const renderAgentSection = (agent: Agent | null) => {
    const agentId = agent?.id || 'unassigned';
    const agentTasks = getTasksByAgent(agent?.id || null);
    const isExpanded = expandedAgents.has(agentId);
    const agentDisplayName = getBotName(agent, agentTasks);
    const agentRisks = Array.from(new Set(agentTasks.flatMap(task => task.riskFlags || [])));
    const todoCount = agentTasks.filter(task => task.status === 'todo').length;
    const todoPercent = agentTasks.length === 0 ? 0 : Math.round((todoCount / agentTasks.length) * 100);
    const workingState = getAgentWorkingState(agentRisks);

    return (
      <div key={agentId} className="mb-6">
        <div className="flex items-center justify-between bg-bg-tertiary px-4 py-3 rounded-t-lg border border-border">
          <button
            onClick={() => toggleAgent(agentId)}
            className="flex items-center gap-3 flex-1 text-left"
          >
            {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            <span className="text-xl">{agent?.avatar || '🤖'}</span>
            <div>
              <div className="text-sm font-semibold text-text-primary">{agentDisplayName}</div>
              <div className="text-xs text-text-tertiary">
                {agent ? `Focus: ${agent.capabilities.slice(0, 3).join(', ')}` : 'Unassigned'}
                {' · '}
                {agentTasks.length} tasks
                {' · '}
                Todo {todoPercent}%
              </div>
            </div>
          </button>
          <div className="flex items-center gap-3">
            {agent && (
              <div className="hidden md:flex items-center gap-2 text-xs text-text-tertiary">
                <span>Context</span>
                <div className="w-20 h-1.5 bg-primary-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand"
                    style={{ width: `${agent.health}%` }}
                  />
                </div>
                <span className="text-text-secondary">{agent.health}%</span>
              </div>
            )}
            <div className="hidden md:flex items-center gap-2">
              <span
                className={`text-[11px] px-2 py-0.5 rounded-full border border-border ${workingState.style}`}
              >
                {workingState.label}
              </span>
            </div>
            <button className="text-xs px-3 py-1 bg-brand hover:bg-brand/90 text-white rounded transition-colors">
              Assign
            </button>
          </div>
        </div>

        {isExpanded && (
          <div className="border border-t-0 border-border rounded-b-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-bg-tertiary">
                <tr className="text-left text-[11px] text-text-tertiary uppercase tracking-wide">
                  <th className="w-20 px-4 py-2">Status</th>
                  <th className="px-4 py-2">Task</th>
                  <th className="px-4 py-2 w-52">Files changed</th>
                  <th className="px-4 py-2 w-36">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-bg-elevated">
                {agentTasks.map((task, index) => (
                  <Fragment key={task.id}>
                    <tr
                      className={`
                        border-t border-border hover:bg-bg-secondary transition-colors
                        ${task.status === 'blocked' ? 'border-l-4 border-error bg-bg-tertiary' : ''}
                        ${index === agentTasks.length - 1 ? '' : ''}
                      `}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={selectedTasks.has(task.id)}
                            onChange={() => toggleTaskSelection(task.id)}
                            className={`rounded ${task.status === 'blocked' ? 'ring-1 ring-error' : ''}`}
                          />
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-start gap-2">
                          <span className="text-xs font-mono text-text-tertiary">
                            #{task.id.split('-')[1]}
                          </span>
                          <div>
                            <div className="text-sm font-medium text-text-primary">
                              {task.title}
                            </div>
                            <div className="text-xs text-text-low line-clamp-1 mt-0.5">
                              {task.description}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        {renderFiles(task.changedFiles)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button className="text-xs px-2.5 py-1 border border-border rounded-md text-text-secondary hover:text-text-primary hover:bg-bg-tertiary flex items-center gap-1">
                            <FileDiff size={12} />
                            Open diff
                          </button>
                          <button className="text-xs px-2.5 py-1 border border-border rounded-md text-text-secondary hover:text-text-primary hover:bg-bg-tertiary flex items-center gap-1">
                            <ExternalLink size={12} />
                            Editor
                          </button>
                        </div>
                      </td>
                    </tr>
                    {getTaskNote(task) && (
                      <tr className="bg-bg-elevated">
                        <td colSpan={4} className="px-4 pb-3">
                          <div className="flex items-center gap-2 text-[11px] text-text-tertiary bg-bg-tertiary border border-border rounded-md px-3 py-2">
                            <span className="text-text-secondary font-medium">Note</span>
                            <span>{getTaskNote(task)}</span>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex-1 overflow-auto p-6">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <select className="px-3 py-2 text-xs border border-border rounded bg-bg-elevated text-text-secondary">
            <option>Status: All</option>
            <option>Status: TODO</option>
            <option>Status: In Progress</option>
            <option>Status: Done</option>
            <option>Status: Blocked</option>
          </select>
          <select className="px-3 py-2 text-xs border border-border rounded bg-bg-elevated text-text-secondary">
            <option>Sort: Created Date</option>
            <option>Sort: Status</option>
          </select>
        </div>
        <button className="px-4 py-2 text-xs bg-brand hover:bg-brand/90 text-white rounded transition-colors">
          + Add Task
        </button>
      </div>

      <div className="space-y-6">
        {mockAgents.map(agent => renderAgentSection(agent))}
        {renderAgentSection(null)}
      </div>

      {selectedTasks.size > 0 && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-text-primary text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-4">
          <span className="text-sm">{selectedTasks.size} tasks selected</span>
          <button className="text-sm px-3 py-1 bg-white text-text-primary rounded hover:bg-bg-secondary transition-colors">
            Reassign
          </button>
          <button className="text-sm px-3 py-1 bg-white text-text-primary rounded hover:bg-bg-secondary transition-colors">
            Change Status
          </button>
          <button className="text-sm px-3 py-1 bg-error text-white rounded hover:bg-error/90 transition-colors">
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
