import { mockTasks, mockAgents } from '../data/mockData';
import { AlertCircle, FileDiff, Clock, CheckCircle } from 'lucide-react';
import { RiskFlag } from '../types';

const riskLabel: Record<RiskFlag, string> = {
  stuck: 'Stuck',
  failing: 'Failing',
  needs_review: 'Needs review',
};

const riskStyle: Record<RiskFlag, string> = {
  stuck: 'bg-primary-200 text-text-primary',
  failing: 'bg-primary-200 text-error',
  needs_review: 'bg-primary-100 text-text-secondary',
};

const getAgent = (agentId: string | null) => {
  if (!agentId) return null;
  return mockAgents.find(agent => agent.id === agentId) || null;
};

export default function InboxView() {
  const reviewQueue = mockTasks.filter(task => task.riskFlags.includes('needs_review'));
  const blockedQueue = mockTasks.filter(task => task.status === 'blocked');

  return (
    <div className="flex-1 overflow-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">Inbox</h2>
          <p className="text-xs text-text-tertiary">Reviews that need attention</p>
        </div>
        <button className="text-xs px-3 py-1.5 border border-border rounded-md text-text-secondary hover:text-text-primary hover:bg-bg-tertiary">
          Mark all reviewed
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-bg-elevated border border-border rounded-lg p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <CheckCircle size={16} className="text-text-tertiary" />
              <h3 className="text-xs font-semibold text-text-primary uppercase tracking-wide">
                Needs Review
              </h3>
            </div>
            <span className="text-xs text-text-tertiary">{reviewQueue.length} items</span>
          </div>
          <div className="space-y-3">
            {reviewQueue.map(task => {
              const agent = getAgent(task.assignedTo);
              return (
                <div
                  key={task.id}
                  className="border border-border rounded-md p-3 bg-bg-tertiary text-xs"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-text-primary font-medium">{task.title}</div>
                      <div className="text-text-tertiary mt-1">
                        {agent ? `${agent.name} · ${agent.health}% context` : 'Unassigned'}
                      </div>
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded-full border border-border bg-primary-100 text-text-secondary">
                      {riskLabel.needs_review}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-3 text-text-tertiary">
                    <div className="flex items-center gap-1">
                      <FileDiff size={12} />
                      {task.changedFiles.length} files
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={12} />
                      Updated {task.updatedAt.toLocaleDateString()}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-bg-elevated border border-border rounded-lg p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <AlertCircle size={16} className="text-text-tertiary" />
              <h3 className="text-xs font-semibold text-text-primary uppercase tracking-wide">
                Blocked & At Risk
              </h3>
            </div>
            <span className="text-xs text-text-tertiary">{blockedQueue.length} items</span>
          </div>
          <div className="space-y-3">
            {blockedQueue.map(task => {
              const agent = getAgent(task.assignedTo);
              return (
                <div
                  key={task.id}
                  className="border border-border rounded-md p-3 bg-bg-tertiary text-xs"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-text-primary font-medium">{task.title}</div>
                      <div className="text-text-tertiary mt-1">
                        {agent ? `${agent.name} · ${agent.health}% context` : 'Unassigned'}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {task.riskFlags.map(flag => (
                        <span
                          key={flag}
                          className={`text-[11px] px-2 py-0.5 rounded-full border border-border ${riskStyle[flag]}`}
                        >
                          {riskLabel[flag]}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-3 text-text-tertiary">
                    <div className="flex items-center gap-1">
                      <FileDiff size={12} />
                      {task.changedFiles.length} files
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={12} />
                      Updated {task.updatedAt.toLocaleDateString()}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
