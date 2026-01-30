import { useState } from 'react';
import {
  Plus,
  FileText,
  Pencil,
  Copy,
  Check,
  X,
  UploadCloud,
  Trash2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface ManagedItem {
  id: string;
  name: string;
  description: string;
}

interface VerificationFile {
  id: string;
  fileName: string;
  learnings: string;
}

interface RoleProfile {
  id: string;
  name: string;
  description: string;
  checkpointPreference: string;
  tags: string[];
  suggestedSkills: string[];
  suggestedMcps: string[];
  verificationFiles: VerificationFile[];
  feedback: {
    id: string;
    session: string;
    task: string;
    rating: number;
    note: string;
  }[];
}

const seedProfiles: RoleProfile[] = [
  {
    id: 'role-1',
    name: 'Frontend Specialist',
    description: 'Owns UI polish, accessibility, and component refactors.',
    checkpointPreference: 'Ask before final UI polish and after first pass.',
    tags: ['React', 'UX', 'A11y'],
    suggestedSkills: ['UI Review', 'Design QA'],
    suggestedMcps: ['Docs MCP', 'File System MCP'],
    verificationFiles: [
      {
        id: 'vf-1',
        fileName: 'ideal-ui-review.md',
        learnings: 'Use this to match spacing, typography rhythm, and UI tone.',
      },
    ],
    feedback: [
      {
        id: 'fb-1',
        session: 'Session 14',
        task: 'Checkout redesign',
        rating: 4.5,
        note: 'Strong UI polish, but missed edge-case states.',
      },
      {
        id: 'fb-2',
        session: 'Session 12',
        task: 'Design QA pass',
        rating: 4.0,
        note: 'Great visual cleanup, needs tighter spacing consistency.',
      },
    ],
  },
  {
    id: 'role-2',
    name: 'API Reliability',
    description: 'Improves stability, testing, and observability for services.',
    checkpointPreference: 'Check in before proposing fixes and after tests run.',
    tags: ['Node', 'Testing', 'SRE'],
    suggestedSkills: ['Root Cause Analysis', 'Regression Testing'],
    suggestedMcps: ['Database MCP', 'Logs MCP'],
    verificationFiles: [
      {
        id: 'vf-2',
        fileName: 'reliability-playbook.pdf',
        learnings: 'Follow this structure when summarizing incident analysis.',
      },
    ],
    feedback: [
      {
        id: 'fb-3',
        session: 'Session 9',
        task: 'Login API regression',
        rating: 3.5,
        note: 'Found the issue quickly, but coverage plan was thin.',
      },
    ],
  },
  {
    id: 'role-3',
    name: 'Product Analyst',
    description: 'Tracks outcomes, experiments, and KPI dashboards.',
    checkpointPreference: 'Ask user to validate assumptions before final insights.',
    tags: ['SQL', 'Metrics', 'Research'],
    suggestedSkills: ['Insight Synthesis', 'Experiment Design'],
    suggestedMcps: ['Analytics MCP', 'Docs MCP'],
    verificationFiles: [],
    feedback: [],
  },
];

export default function RolesView() {
  const [profiles, setProfiles] = useState<RoleProfile[]>(seedProfiles);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [expandedCards, setExpandedCards] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<'profiles' | 'management'>('profiles');
  const [skills, setSkills] = useState<ManagedItem[]>([
    {
      id: 'skill-1',
      name: 'UI Review',
      description: 'Audit layout, spacing, and visual hierarchy for polish.',
    },
    {
      id: 'skill-2',
      name: 'Root Cause Analysis',
      description: 'Trace failures, isolate root causes, and propose fixes.',
    },
    {
      id: 'skill-3',
      name: 'Experiment Design',
      description: 'Define hypotheses, metrics, and evaluation plan.',
    },
  ]);
  const [mcps, setMcps] = useState<ManagedItem[]>([
    {
      id: 'mcp-1',
      name: 'Docs MCP',
      description: 'Access product specs, research docs, and reference notes.',
    },
    {
      id: 'mcp-2',
      name: 'File System MCP',
      description: 'Browse project files, diagrams, and assets.',
    },
    {
      id: 'mcp-3',
      name: 'Logs MCP',
      description: 'View runtime logs, traces, and error reports.',
    },
  ]);
  const [newSkill, setNewSkill] = useState({ name: '', description: '' });
  const [newMcp, setNewMcp] = useState({ name: '', description: '' });
  const [draft, setDraft] = useState({
    name: '',
    description: '',
    checkpointPreference: '',
    tags: '',
    verificationFiles: [] as VerificationFile[],
    suggestedSkills: '',
    suggestedMcps: '',
  });

  const isEditing = Boolean(editingId);

  const resetDraft = () => {
    setDraft({
      name: '',
      description: '',
      checkpointPreference: '',
      tags: '',
      verificationFiles: [],
      suggestedSkills: '',
      suggestedMcps: '',
    });
    setEditingId(null);
    setDrawerOpen(false);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft.name.trim()) return;

    const nextTags = draft.tags
      .split(',')
      .map(tag => tag.trim())
      .filter(Boolean);
    const nextSuggestedSkills = draft.suggestedSkills
      .split(',')
      .map(item => item.trim())
      .filter(Boolean);
    const nextSuggestedMcps = draft.suggestedMcps
      .split(',')
      .map(item => item.trim())
      .filter(Boolean);

    if (editingId) {
      setProfiles(prev =>
        prev.map(profile =>
          profile.id === editingId
            ? {
                ...profile,
                name: draft.name.trim(),
                description: draft.description.trim(),
                checkpointPreference: draft.checkpointPreference.trim(),
                tags: nextTags,
                suggestedSkills: nextSuggestedSkills,
                suggestedMcps: nextSuggestedMcps,
                feedback: profile.feedback,
                verificationFiles: draft.verificationFiles,
              }
            : profile
        )
      );
      resetDraft();
      return;
    }

    setProfiles(prev => [
      {
        id: `role-${Date.now()}`,
        name: draft.name.trim(),
        description: draft.description.trim(),
        checkpointPreference: draft.checkpointPreference.trim(),
        tags: nextTags,
        suggestedSkills: nextSuggestedSkills,
        suggestedMcps: nextSuggestedMcps,
        verificationFiles: draft.verificationFiles,
        feedback: [],
      },
      ...prev,
    ]);
    resetDraft();
  };

  const startEdit = (profile: RoleProfile) => {
    setEditingId(profile.id);
    setDraft({
      name: profile.name,
      description: profile.description,
      checkpointPreference: profile.checkpointPreference,
      tags: profile.tags.join(', '),
      verificationFiles: profile.verificationFiles,
      suggestedSkills: profile.suggestedSkills.join(', '),
      suggestedMcps: profile.suggestedMcps.join(', '),
    });
    setDrawerOpen(true);
  };

  const duplicateProfile = (profile: RoleProfile) => {
    setProfiles(prev => [
      {
        ...profile,
        id: `role-${Date.now()}`,
        name: `${profile.name} Copy`,
        verificationFiles: profile.verificationFiles.map(file => ({
          ...file,
          id: `vf-${Date.now()}-${file.id}`,
        })),
        suggestedSkills: [...profile.suggestedSkills],
        suggestedMcps: [...profile.suggestedMcps],
      },
      ...prev,
    ]);
  };

  const totalProfiles = profiles.length;

  const openNewRole = () => {
    setEditingId(null);
    setDraft({
      name: '',
      description: '',
      checkpointPreference: '',
      tags: '',
      verificationFiles: [],
      suggestedSkills: '',
      suggestedMcps: '',
    });
    setDrawerOpen(true);
  };

  const handleUploadFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;
    setDraft(prev => ({
      ...prev,
      verificationFiles: [
        ...prev.verificationFiles,
        ...files.map(file => ({
          id: `vf-${Date.now()}-${file.name}`,
          fileName: file.name,
          learnings: '',
        })),
      ],
    }));
    event.target.value = '';
  };

  const updateVerificationFile = (fileId: string, value: string) => {
    setDraft(prev => ({
      ...prev,
      verificationFiles: prev.verificationFiles.map(file =>
        file.id === fileId ? { ...file, learnings: value } : file
      ),
    }));
  };

  const removeVerificationFile = (fileId: string) => {
    setDraft(prev => ({
      ...prev,
      verificationFiles: prev.verificationFiles.filter(file => file.id !== fileId),
    }));
  };

  const toggleCard = (roleId: string) => {
    setExpandedCards(prev => {
      const next = new Set(prev);
      if (next.has(roleId)) {
        next.delete(roleId);
      } else {
        next.add(roleId);
      }
      return next;
    });
  };

  const addSkill = () => {
    if (!newSkill.name.trim()) return;
    setSkills(prev => [
      {
        id: `skill-${Date.now()}`,
        name: newSkill.name.trim(),
        description: newSkill.description.trim(),
      },
      ...prev,
    ]);
    setNewSkill({ name: '', description: '' });
  };

  const addMcp = () => {
    if (!newMcp.name.trim()) return;
    setMcps(prev => [
      {
        id: `mcp-${Date.now()}`,
        name: newMcp.name.trim(),
        description: newMcp.description.trim(),
      },
      ...prev,
    ]);
    setNewMcp({ name: '', description: '' });
  };

  return (
    <div className="flex-1 overflow-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">Apprentices</h2>
          <p className="text-xs text-text-tertiary mt-1">
            Create or edit apprentice profiles (.md). These can be applied when starting a new agent.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-xs text-text-tertiary">{totalProfiles} profiles</div>
          <button
            onClick={() => setViewMode(viewMode === 'profiles' ? 'management' : 'profiles')}
            className="text-xs px-3 py-2 bg-bg-tertiary border border-border rounded-md text-text-secondary hover:text-text-primary"
          >
            {viewMode === 'profiles' ? 'Skill & MCP management' : 'Back to apprentices'}
          </button>
          <button
            onClick={openNewRole}
            className="flex items-center gap-2 text-xs px-3 py-2 bg-brand hover:bg-brand/90 text-white rounded-md"
          >
            <Plus size={14} />
            New apprentice profile
          </button>
        </div>
      </div>

      {viewMode === 'profiles' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {profiles.map(profile => {
            const isExpanded = expandedCards.has(profile.id);
            return (
              <div
                key={profile.id}
                className="border border-border rounded-lg p-4 bg-bg-elevated flex flex-col"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <FileText size={16} className="text-text-tertiary" />
                      <div className="text-sm font-semibold text-text-primary">{profile.name}</div>
                    </div>
                    <div className="text-xs text-text-secondary mt-2 line-clamp-2">
                      {profile.description}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => startEdit(profile)}
                      className="p-2 rounded-md border border-border bg-bg-tertiary text-text-secondary hover:text-text-primary"
                      aria-label="Edit apprentice"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => duplicateProfile(profile)}
                      className="p-2 rounded-md border border-border bg-bg-tertiary text-text-secondary hover:text-text-primary"
                      aria-label="Duplicate apprentice"
                    >
                      <Copy size={14} />
                    </button>
                  </div>
                </div>

                <div className="mt-3 text-[11px] text-text-tertiary">
                  Checkpoints: {profile.checkpointPreference || 'No preference set'}
                </div>

                <div className="flex flex-wrap gap-2 mt-3">
                  {profile.suggestedSkills.map(skill => (
                    <span
                      key={skill}
                      className="text-[11px] px-2 py-0.5 rounded-full bg-bg-tertiary border border-border text-text-tertiary"
                    >
                      {skill}
                    </span>
                  ))}
                  {profile.suggestedMcps.map(mcp => (
                    <span
                      key={mcp}
                      className="text-[11px] px-2 py-0.5 rounded-full bg-bg-tertiary border border-border text-text-tertiary"
                    >
                      {mcp}
                    </span>
                  ))}
                </div>

                <div className="mt-3 text-[11px] text-text-tertiary">
                  Verification files: {profile.verificationFiles.length}
                </div>

                <button
                  onClick={() => toggleCard(profile.id)}
                  className="mt-4 flex items-center justify-between text-xs px-3 py-2 bg-bg-tertiary border border-border rounded-md text-text-secondary hover:text-text-primary"
                >
                  <span>{isExpanded ? 'Hide details' : 'View details'}</span>
                  {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>

                {isExpanded && (
                  <div className="mt-4 border-t border-border pt-3 space-y-4">
                    <div>
                      <div className="text-[11px] uppercase tracking-wide text-text-tertiary mb-2">
                        Suggested skills
                      </div>
                      {profile.suggestedSkills.length === 0 ? (
                        <div className="text-[11px] text-text-tertiary bg-bg-tertiary border border-dashed border-border rounded-md px-3 py-2">
                          No suggested skills yet.
                        </div>
                      ) : (
                        <div className="flex flex-wrap gap-2">
                          {profile.suggestedSkills.map(skill => (
                            <span
                              key={skill}
                              className="text-[11px] px-2 py-0.5 rounded-full bg-bg-tertiary border border-border text-text-tertiary"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div>
                      <div className="text-[11px] uppercase tracking-wide text-text-tertiary mb-2">
                        Suggested MCPs
                      </div>
                      {profile.suggestedMcps.length === 0 ? (
                        <div className="text-[11px] text-text-tertiary bg-bg-tertiary border border-dashed border-border rounded-md px-3 py-2">
                          No suggested MCPs yet.
                        </div>
                      ) : (
                        <div className="flex flex-wrap gap-2">
                          {profile.suggestedMcps.map(mcp => (
                            <span
                              key={mcp}
                              className="text-[11px] px-2 py-0.5 rounded-full bg-bg-tertiary border border-border text-text-tertiary"
                            >
                              {mcp}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div>
                      <div className="text-[11px] uppercase tracking-wide text-text-tertiary mb-2">
                        Verification files
                      </div>
                      {profile.verificationFiles.length === 0 ? (
                        <div className="text-[11px] text-text-tertiary bg-bg-tertiary border border-dashed border-border rounded-md px-3 py-2">
                          No reference files uploaded.
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {profile.verificationFiles.map(file => (
                            <div
                              key={file.id}
                              className="text-xs bg-bg-tertiary border border-border rounded-md px-3 py-2"
                            >
                              <div className="text-text-primary">{file.fileName}</div>
                              <div className="text-[11px] text-text-tertiary mt-1">
                                {file.learnings}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div>
                      <div className="text-[11px] uppercase tracking-wide text-text-tertiary mb-2">
                        Feedback log
                      </div>
                      {profile.feedback.length === 0 ? (
                        <div className="text-[11px] text-text-tertiary bg-bg-tertiary border border-dashed border-border rounded-md px-3 py-2">
                          No feedback captured yet.
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {profile.feedback.map(entry => (
                            <div
                              key={entry.id}
                              className="flex items-start justify-between gap-3 bg-bg-tertiary border border-border rounded-md px-3 py-2 text-xs"
                            >
                              <div>
                                <div className="text-text-primary">{entry.note}</div>
                                <div className="text-[11px] text-text-tertiary mt-1">
                                  {entry.session} · {entry.task}
                                </div>
                              </div>
                              <span
                                className={`text-[11px] px-2 py-0.5 rounded-full border border-border ${
                                  entry.rating >= 4.5
                                    ? 'bg-primary-100 text-success'
                                    : entry.rating >= 3.5
                                      ? 'bg-accent-100 text-accent-700'
                                      : 'bg-primary-200 text-error'
                                }`}
                              >
                                {entry.rating.toFixed(1)}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {profiles.length === 0 && (
            <div className="border border-dashed border-border rounded-lg p-6 text-xs text-text-tertiary flex items-center gap-2">
              <X size={14} />
              No apprentice profiles yet. Add one to get started.
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-bg-elevated border border-border rounded-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-semibold text-text-primary uppercase tracking-wide">
                Skill management
              </h3>
            </div>
            <div className="space-y-3">
              <div className="bg-bg-tertiary border border-border rounded-md p-3 space-y-2">
                <div className="text-[11px] text-text-tertiary uppercase tracking-wide">Add skill</div>
                <input
                  value={newSkill.name}
                  onChange={(event) => setNewSkill(prev => ({ ...prev, name: event.target.value }))}
                  className="w-full bg-bg-elevated border border-border rounded-md px-3 py-2 text-xs text-text-primary"
                  placeholder="Skill name"
                />
                <textarea
                  value={newSkill.description}
                  onChange={(event) => setNewSkill(prev => ({ ...prev, description: event.target.value }))}
                  className="w-full bg-bg-elevated border border-border rounded-md px-3 py-2 text-xs text-text-primary h-20 resize-none"
                  placeholder="Describe when this skill should be used."
                />
                <button
                  type="button"
                  onClick={addSkill}
                  className="w-full px-3 py-2 text-xs bg-brand hover:bg-brand/90 text-white rounded-md"
                >
                  Add skill
                </button>
              </div>

              <div className="space-y-2">
                {skills.map(skill => (
                  <div
                    key={skill.id}
                    className="border border-border rounded-md p-3 bg-bg-tertiary"
                  >
                    <div className="text-sm font-semibold text-text-primary">{skill.name}</div>
                    <div className="text-xs text-text-tertiary mt-1">{skill.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-bg-elevated border border-border rounded-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-semibold text-text-primary uppercase tracking-wide">
                MCP management
              </h3>
            </div>
            <div className="space-y-3">
              <div className="bg-bg-tertiary border border-border rounded-md p-3 space-y-2">
                <div className="text-[11px] text-text-tertiary uppercase tracking-wide">Add MCP</div>
                <input
                  value={newMcp.name}
                  onChange={(event) => setNewMcp(prev => ({ ...prev, name: event.target.value }))}
                  className="w-full bg-bg-elevated border border-border rounded-md px-3 py-2 text-xs text-text-primary"
                  placeholder="MCP name"
                />
                <textarea
                  value={newMcp.description}
                  onChange={(event) => setNewMcp(prev => ({ ...prev, description: event.target.value }))}
                  className="w-full bg-bg-elevated border border-border rounded-md px-3 py-2 text-xs text-text-primary h-20 resize-none"
                  placeholder="Describe what this MCP provides."
                />
                <button
                  type="button"
                  onClick={addMcp}
                  className="w-full px-3 py-2 text-xs bg-brand hover:bg-brand/90 text-white rounded-md"
                >
                  Add MCP
                </button>
              </div>

              <div className="space-y-2">
                {mcps.map(mcp => (
                  <div
                    key={mcp.id}
                    className="border border-border rounded-md p-3 bg-bg-tertiary"
                  >
                    <div className="text-sm font-semibold text-text-primary">{mcp.name}</div>
                    <div className="text-xs text-text-tertiary mt-1">{mcp.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="flex-1 bg-black/20"
            onClick={resetDraft}
            aria-hidden="true"
          />
          <div className="w-full max-w-xl bg-bg-elevated border-l border-border h-full overflow-auto">
            <div className="px-6 py-5 border-b border-border flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-text-primary">
                  {isEditing ? 'Edit Apprentice Profile' : 'New Apprentice Profile'}
                </h3>
                <div className="text-xs text-text-tertiary mt-1">
                  Define how the agent should operate and learn.
                </div>
              </div>
              <button
                type="button"
                onClick={resetDraft}
                className="p-2 rounded-md border border-border bg-bg-tertiary text-text-secondary hover:text-text-primary"
              >
                <X size={14} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
              <div className="space-y-1">
              <label className="text-[11px] text-text-tertiary uppercase tracking-wide">Apprentice name</label>
              <input
                value={draft.name}
                onChange={(event) => setDraft(prev => ({ ...prev, name: event.target.value }))}
                className="w-full bg-bg-tertiary border border-border rounded-md px-3 py-2 text-xs text-text-primary"
                  placeholder="e.g. QA Automation"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-text-tertiary uppercase tracking-wide">Description</label>
                <textarea
                  value={draft.description}
                  onChange={(event) => setDraft(prev => ({ ...prev, description: event.target.value }))}
                  className="w-full bg-bg-tertiary border border-border rounded-md px-3 py-2 text-xs text-text-primary h-24 resize-none"
                  placeholder="Describe responsibilities, scope, and expectations."
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-text-tertiary uppercase tracking-wide">Human checkpoint preference</label>
                <input
                  value={draft.checkpointPreference}
                  onChange={(event) => setDraft(prev => ({ ...prev, checkpointPreference: event.target.value }))}
                  className="w-full bg-bg-tertiary border border-border rounded-md px-3 py-2 text-xs text-text-primary"
                  placeholder="e.g. Ask before final output and after first draft"
                />
                <div className="text-[11px] text-text-tertiary">
                  Prompts that remind the apprentice to check in deliberately.
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-text-tertiary uppercase tracking-wide">Suggested skills</label>
                <input
                  value={draft.suggestedSkills}
                  onChange={(event) => setDraft(prev => ({ ...prev, suggestedSkills: event.target.value }))}
                  className="w-full bg-bg-tertiary border border-border rounded-md px-3 py-2 text-xs text-text-primary"
                  placeholder="Comma separated skills to use when needed"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-text-tertiary uppercase tracking-wide">Suggested MCPs</label>
                <input
                  value={draft.suggestedMcps}
                  onChange={(event) => setDraft(prev => ({ ...prev, suggestedMcps: event.target.value }))}
                  className="w-full bg-bg-tertiary border border-border rounded-md px-3 py-2 text-xs text-text-primary"
                  placeholder="Comma separated MCPs to consult when needed"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-text-tertiary uppercase tracking-wide">Tags</label>
                <input
                  value={draft.tags}
                  onChange={(event) => setDraft(prev => ({ ...prev, tags: event.target.value }))}
                  className="w-full bg-bg-tertiary border border-border rounded-md px-3 py-2 text-xs text-text-primary"
                  placeholder="Comma separated tags"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] text-text-tertiary uppercase tracking-wide">
                    Ideal output format (optional)
                  </label>
                  <label className="text-xs text-text-secondary flex items-center gap-2 cursor-pointer">
                    <UploadCloud size={14} />
                    Upload files
                    <input
                      type="file"
                      multiple
                      className="hidden"
                      onChange={handleUploadFiles}
                    />
                  </label>
                </div>
                {draft.verificationFiles.length === 0 ? (
                  <div className="text-[11px] text-text-tertiary bg-bg-tertiary border border-dashed border-border rounded-md px-3 py-3">
                    Upload reference outputs to teach the agent what good looks like.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {draft.verificationFiles.map(file => (
                      <div
                        key={file.id}
                        className="bg-bg-tertiary border border-border rounded-md p-3 space-y-2"
                      >
                        <div className="flex items-center justify-between text-xs text-text-secondary">
                          <span>{file.fileName}</span>
                          <button
                            type="button"
                            onClick={() => removeVerificationFile(file.id)}
                            className="p-1 rounded text-text-tertiary hover:text-text-primary"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <textarea
                          value={file.learnings}
                          onChange={(event) => updateVerificationFile(file.id, event.target.value)}
                          className="w-full bg-bg-elevated border border-border rounded-md px-3 py-2 text-xs text-text-primary h-20 resize-none"
                          placeholder="Describe what the agent should learn from this output."
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <button
                type="submit"
                className="w-full px-4 py-2 text-xs bg-brand hover:bg-brand/90 text-white rounded-md flex items-center justify-center gap-2"
              >
                {isEditing ? <Check size={14} /> : <Plus size={14} />}
                {isEditing ? 'Save apprentice profile' : 'Create apprentice profile'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
