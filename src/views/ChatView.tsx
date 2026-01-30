import { useMemo, useState } from 'react';
import { mockAgents } from '../data/mockData';
import { Search, Plus, Send, Sparkles } from 'lucide-react';

interface ChatAgent {
  id: string;
  name: string;
  avatar: string;
  status: 'active' | 'busy' | 'idle' | 'blocked';
}

interface ChatMessage {
  id: string;
  author: 'user' | 'agent';
  body: string;
  time: string;
}

const responseTemplates = [
  'Got it. I can take that on and share progress shortly.',
  'Thanks for the context. Want me to outline a plan before I start?',
  'Copy that. I will spin this up and keep you posted.',
  'I can handle this. Any constraints I should keep in mind?',
];

const formatTime = (date: Date) =>
  date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

const seedMessages = (agent: ChatAgent): ChatMessage[] => [
  {
    id: `${agent.id}-intro`,
    author: 'agent',
    body: `Hey, I'm ${agent.name}. What should I focus on next?`,
    time: '09:12',
  },
  {
    id: `${agent.id}-reply`,
    author: 'user',
    body: 'Review today\'s priority list and flag blockers.',
    time: '09:13',
  },
];

export default function ChatView() {
  const [agents, setAgents] = useState<ChatAgent[]>(
    mockAgents.map(agent => ({
      id: agent.id,
      name: agent.name,
      avatar: agent.avatar,
      status: agent.status,
    }))
  );
  const [activeAgentId, setActiveAgentId] = useState<string>(mockAgents[0].id);
  const [messagesByAgent, setMessagesByAgent] = useState<Record<string, ChatMessage[]>>(() => {
    return mockAgents.reduce((acc, agent) => {
      acc[agent.id] = seedMessages({
        id: agent.id,
        name: agent.name,
        avatar: agent.avatar,
        status: agent.status,
      });
      return acc;
    }, {} as Record<string, ChatMessage[]>);
  });
  const [draft, setDraft] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [typingAgentId, setTypingAgentId] = useState<string | null>(null);

  const activeAgent = agents.find(agent => agent.id === activeAgentId) || agents[0];
  const activeMessages = messagesByAgent[activeAgentId] ?? [];

  const filteredAgents = useMemo(() => {
    if (!searchTerm.trim()) return agents;
    return agents.filter(agent =>
      agent.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [agents, searchTerm]);

  const handleSend = () => {
    const trimmed = draft.trim();
    if (!trimmed || !activeAgent) return;

    const userMessage: ChatMessage = {
      id: `${activeAgent.id}-${Date.now()}-user`,
      author: 'user',
      body: trimmed,
      time: formatTime(new Date()),
    };

    setMessagesByAgent(prev => ({
      ...prev,
      [activeAgent.id]: [...(prev[activeAgent.id] || []), userMessage],
    }));
    setDraft('');
    setTypingAgentId(activeAgent.id);

    window.setTimeout(() => {
      const reply: ChatMessage = {
        id: `${activeAgent.id}-${Date.now()}-agent`,
        author: 'agent',
        body: responseTemplates[Math.floor(Math.random() * responseTemplates.length)],
        time: formatTime(new Date()),
      };

      setMessagesByAgent(prev => ({
        ...prev,
        [activeAgent.id]: [...(prev[activeAgent.id] || []), reply],
      }));
      setTypingAgentId(null);
    }, 700);
  };

  const handleNewAgent = () => {
    const nextIndex = agents.length + 1;
    const newAgent: ChatAgent = {
      id: `agent-${Date.now()}`,
      name: `New Agent ${nextIndex}`,
      avatar: 'AI',
      status: 'idle',
    };

    setAgents(prev => [newAgent, ...prev]);
    setMessagesByAgent(prev => ({
      ...prev,
      [newAgent.id]: [
        {
          id: `${newAgent.id}-intro`,
          author: 'agent',
          body: 'Hi! I am ready to join the workspace. What should I help with?',
          time: formatTime(new Date()),
        },
      ],
    }));
    setActiveAgentId(newAgent.id);
  };

  return (
    <div className="flex-1 flex overflow-hidden">
      <aside className="w-72 border-r border-border bg-bg-tertiary flex flex-col">
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-xs uppercase tracking-wide text-text-tertiary">Workspace Chat</div>
              <div className="text-sm font-semibold text-text-primary">Agents</div>
            </div>
            <button
              onClick={handleNewAgent}
              className="p-2 rounded-md bg-bg-elevated border border-border text-text-secondary hover:text-text-primary"
              aria-label="Open a new agent"
            >
              <Plus size={14} />
            </button>
          </div>
          <div className="flex items-center gap-2 bg-bg-elevated border border-border rounded-md px-3 py-2">
            <Search size={14} className="text-text-tertiary" />
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="w-full bg-transparent text-xs text-text-primary placeholder:text-text-tertiary focus:outline-none"
              placeholder="Search agents"
            />
          </div>
        </div>

        <div className="flex-1 overflow-auto px-3 py-3 space-y-1">
          {filteredAgents.map(agent => {
            const agentMessages = messagesByAgent[agent.id] || [];
            const lastMessage = agentMessages[agentMessages.length - 1];
            const isActive = agent.id === activeAgentId;
            const statusColor =
              agent.status === 'active'
                ? 'bg-success'
                : agent.status === 'busy'
                  ? 'bg-primary-400'
                  : agent.status === 'blocked'
                    ? 'bg-error'
                    : 'bg-primary-300';

            return (
              <button
                key={agent.id}
                onClick={() => setActiveAgentId(agent.id)}
                className={[
                  'w-full text-left px-3 py-2 rounded-md border transition-colors',
                  isActive
                    ? 'bg-bg-elevated border-border shadow-soft'
                    : 'border-transparent hover:bg-bg-elevated/70',
                ].join(' ')}
              >
                <div className="flex items-center gap-2">
                  <span className="text-base">{agent.avatar}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-text-primary truncate">
                        {agent.name}
                      </span>
                      <span className={`w-2 h-2 rounded-full ${statusColor}`} />
                    </div>
                    <div className="text-[11px] text-text-tertiary truncate">
                      {lastMessage?.body || 'No messages yet'}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      <div className="flex-1 flex flex-col bg-bg-secondary">
        <div className="border-b border-border bg-bg-elevated px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-lg">{activeAgent?.avatar}</span>
            <div>
              <div className="text-sm font-semibold text-text-primary">{activeAgent?.name}</div>
              <div className="text-xs text-text-tertiary">Direct session - Live</div>
            </div>
          </div>
          <button className="flex items-center gap-2 text-xs px-3 py-2 bg-bg-tertiary border border-border rounded-md text-text-secondary hover:text-text-primary">
            <Sparkles size={14} />
            Auto-brief
          </button>
        </div>

        <div className="flex-1 overflow-auto px-6 py-5 space-y-4">
          {activeMessages.map(message => {
            const isUser = message.author === 'user';
            return (
              <div
                key={message.id}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={[
                    'max-w-[70%] rounded-lg px-4 py-3 text-xs shadow-soft',
                    isUser
                      ? 'bg-brand text-white'
                      : 'bg-bg-elevated border border-border text-text-primary',
                  ].join(' ')}
                >
                  <div className="leading-relaxed">{message.body}</div>
                  <div
                    className={`mt-2 text-[10px] ${isUser ? 'text-white/70' : 'text-text-tertiary'}`}
                  >
                    {message.time}
                  </div>
                </div>
              </div>
            );
          })}

          {typingAgentId === activeAgentId && (
            <div className="flex items-center gap-2 text-xs text-text-tertiary">
              <span className="w-2 h-2 rounded-full bg-text-tertiary animate-pulse" />
              {activeAgent?.name} is typing...
            </div>
          )}
        </div>

        <div className="border-t border-border bg-bg-elevated px-6 py-4">
          <form
            className="flex items-center gap-3"
            onSubmit={(event) => {
              event.preventDefault();
              handleSend();
            }}
          >
            <div className="flex-1 bg-bg-tertiary border border-border rounded-md px-3 py-2">
              <textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Message your agent..."
                rows={1}
                className="w-full bg-transparent text-xs text-text-primary placeholder:text-text-tertiary focus:outline-none resize-none"
              />
            </div>
            <button
              type="submit"
              className="px-3 py-2 bg-brand text-white text-xs rounded-md flex items-center gap-2 disabled:opacity-50"
              disabled={!draft.trim()}
            >
              <Send size={14} />
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
