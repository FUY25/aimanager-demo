import { useState } from 'react';
import { mockProject, mockDocs, mockUpdates, mockAgents } from '../data/mockData';
import { FileText, UploadCloud, Activity, FileDiff } from 'lucide-react';

const getAgentName = (agentId: string) => {
  return mockAgents.find(agent => agent.id === agentId)?.name || 'Unknown agent';
};

export default function DashboardView() {
  const [knowledgeDraft, setKnowledgeDraft] = useState('');
  const [knowledgeAgentId, setKnowledgeAgentId] = useState(mockAgents[0]?.id || '');
  const [knowledgeEntries, setKnowledgeEntries] = useState<
    { id: string; agentId: string; note: string; timestamp: string }[]
  >([]);

  const handleKnowledgeSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = knowledgeDraft.trim();
    if (!trimmed || !knowledgeAgentId) return;

    setKnowledgeEntries(prev => [
      {
        id: `knowledge-${Date.now()}`,
        agentId: knowledgeAgentId,
        note: trimmed,
        timestamp: new Date().toLocaleString('en-US', {
          month: 'short',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
      ...prev,
    ]);
    setKnowledgeDraft('');
  };

  return (
    <div className="flex-1 overflow-auto p-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-bg-elevated border border-border rounded-lg p-5">
          <h3 className="text-xs font-semibold text-text-primary uppercase tracking-wide mb-3">
            Project Overview
          </h3>
          <p className="text-sm text-text-secondary leading-relaxed">
            {mockProject.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-text-tertiary">
            <span className="px-2 py-1 bg-bg-tertiary border border-border rounded-full">
              Active sprint: Auth Foundations
            </span>
            <span className="px-2 py-1 bg-bg-tertiary border border-border rounded-full">
              SLA: 24h response
            </span>
            <span className="px-2 py-1 bg-bg-tertiary border border-border rounded-full">
              Priority: High
            </span>
          </div>
        </div>

        <div className="bg-bg-elevated border border-border rounded-lg p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-semibold text-text-primary uppercase tracking-wide">
              Important Docs
            </h3>
            <button className="text-xs px-2.5 py-1 bg-bg-tertiary border border-border rounded-md text-text-secondary hover:text-text-primary">
              Upload
            </button>
          </div>
          <div className="space-y-3">
            {mockDocs.map(doc => (
              <div
                key={doc.id}
                className="flex items-center justify-between text-xs bg-bg-tertiary border border-border rounded-md px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <FileText size={14} className="text-text-tertiary" />
                  <span className="text-text-primary">{doc.name}</span>
                </div>
                <span className="text-text-tertiary">{doc.updatedAtLabel}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 text-[11px] text-text-tertiary flex items-center gap-2">
            <UploadCloud size={12} />
            Upload to share with all agents.
          </div>
        </div>
      </div>

      <div className="bg-bg-elevated border border-border rounded-lg p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-semibold text-text-primary uppercase tracking-wide">
            Recent Updates
          </h3>
          <div className="text-[11px] text-text-tertiary">Last 7 days</div>
        </div>
        <div className="space-y-3">
          {mockUpdates.map(update => (
            <div
              key={update.id}
              className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 bg-bg-tertiary border border-border rounded-md px-3 py-3 text-xs"
            >
              <div className="flex items-center gap-3">
                <Activity size={14} className="text-text-tertiary" />
                <div>
                  <div className="text-text-primary">
                    {update.summary}
                  </div>
                  <div className="text-text-tertiary">
                    {getAgentName(update.agentId)} · {update.time}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-text-tertiary">
                <FileDiff size={14} />
                <span>{update.filesChanged.length} files</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-bg-elevated border border-border rounded-lg p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xs font-semibold text-text-primary uppercase tracking-wide">
              Project Knowledge
            </h3>
            <div className="text-[11px] text-text-tertiary mt-1">
              Manual entries that become agent learnings per session.
            </div>
          </div>
          <div className="text-[11px] text-text-tertiary">
            {knowledgeEntries.length} entries
          </div>
        </div>

        <form onSubmit={handleKnowledgeSubmit} className="grid grid-cols-1 lg:grid-cols-[180px_1fr_auto] gap-3">
          <div className="bg-bg-tertiary border border-border rounded-md px-3 py-2">
            <select
              value={knowledgeAgentId}
              onChange={(event) => setKnowledgeAgentId(event.target.value)}
              className="w-full bg-transparent text-xs text-text-primary focus:outline-none"
            >
              {mockAgents.map(agent => (
                <option key={agent.id} value={agent.id}>
                  {agent.name}
                </option>
              ))}
            </select>
          </div>
          <div className="bg-bg-tertiary border border-border rounded-md px-3 py-2">
            <input
              value={knowledgeDraft}
              onChange={(event) => setKnowledgeDraft(event.target.value)}
              className="w-full bg-transparent text-xs text-text-primary placeholder:text-text-tertiary focus:outline-none"
              placeholder="Add a learning, decision, or discovery..."
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 text-xs bg-brand hover:bg-brand/90 text-white rounded transition-colors disabled:opacity-60"
            disabled={!knowledgeDraft.trim()}
          >
            Log entry
          </button>
        </form>

        <div className="mt-4 space-y-3">
          {knowledgeEntries.length === 0 && (
            <div className="text-xs text-text-tertiary bg-bg-tertiary border border-dashed border-border rounded-md px-4 py-3">
              No knowledge entries yet. Capture learnings after each session.
            </div>
          )}
          {knowledgeEntries.map(entry => {
            const agent = mockAgents.find(a => a.id === entry.agentId);
            return (
              <div
                key={entry.id}
                className="flex items-start justify-between gap-4 bg-bg-tertiary border border-border rounded-md px-4 py-3 text-xs"
              >
                <div className="flex items-start gap-3">
                  <span className="text-lg">{agent?.avatar || '🤖'}</span>
                  <div>
                    <div className="text-text-primary font-medium">{entry.note}</div>
                    <div className="text-text-tertiary mt-1">
                      {agent?.name || 'Unknown agent'} · {entry.timestamp}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
