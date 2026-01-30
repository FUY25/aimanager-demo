import { mockApiUsage, mockUsageTimeline } from '../data/mockData';
import { TrendingUp, AlertCircle } from 'lucide-react';

export default function ApiView() {
  const totalCost = mockApiUsage.reduce((sum, usage) => sum + usage.cost, 0);
  const budget = 500;
  const budgetUsed = (totalCost / budget) * 100;

  const maxRequests = Math.max(...mockUsageTimeline.map(d =>
    Math.max(d.claude, d.gemini, d.codex)
  ));

  return (
    <div className="flex-1 overflow-auto p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text-primary">API Usage & Performance Dashboard</h2>
          <div className="flex items-center gap-3">
            <select className="px-3 py-2 text-xs border border-border rounded bg-bg-elevated text-text-secondary">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
            </select>
            <button className="px-4 py-2 text-xs bg-bg-tertiary hover:bg-bg-secondary text-text-primary rounded transition-colors border border-border">
              Export Report
            </button>
            <button className="px-4 py-2 text-xs bg-brand hover:bg-brand/90 text-white rounded transition-colors">
              Set Alerts
            </button>
          </div>
        </div>
      </div>

      {/* Cost Overview */}
      <div className="bg-bg-tertiary border border-border rounded-lg p-6 mb-6">
        <h3 className="text-xs font-semibold text-text-primary mb-4 uppercase tracking-wide">Cost Overview</h3>
        <div className="flex items-center gap-8 mb-4">
          <div>
            <div className="text-xs text-text-low mb-1">Total Spend</div>
            <div className="text-2xl font-semibold text-text-primary">${totalCost.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-xs text-text-low mb-1">Budget</div>
            <div className="text-2xl font-semibold text-text-primary">${budget}/month</div>
          </div>
          <div>
            <div className="text-xs text-text-low mb-1">Remaining</div>
            <div className="text-2xl font-semibold text-success">{(100 - budgetUsed).toFixed(0)}%</div>
          </div>
        </div>
        <div className="w-full h-2.5 bg-primary-200 rounded-full overflow-hidden mb-2">
          <div
            className="h-full bg-brand transition-all"
            style={{ width: `${budgetUsed}%` }}
          />
        </div>
        <div className="flex items-center gap-2 text-sm text-text-normal">
          <TrendingUp size={14} className="text-success" />
          <span>Trend: +15% vs last week</span>
        </div>
      </div>

      {/* Model Breakdown */}
      <div className="bg-bg-tertiary border border-border rounded-lg p-6 mb-6">
        <h3 className="text-xs font-semibold text-text-primary mb-4 uppercase tracking-wide">Model Breakdown</h3>
        <div className="space-y-4">
          {mockApiUsage.map((usage) => {
            const costPercentage = (usage.cost / totalCost) * 100;
            const isActive = usage.requests > 0;

            return (
              <div key={usage.modelId} className="bg-bg-elevated border border-border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg">🤖</span>
                  <span className="text-sm font-semibold text-text-primary">{usage.modelName}</span>
                </div>

                {isActive ? (
                  <>
                    <div className="grid grid-cols-4 gap-4 mb-3">
                      <div>
                        <div className="text-xs text-text-low mb-1">Requests</div>
                        <div className="text-lg font-semibold text-text-primary">
                          {usage.requests.toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-text-low mb-1">Tokens</div>
                        <div className="text-lg font-semibold text-text-primary">
                          {(usage.totalTokens / 1000000).toFixed(1)}M
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-text-low mb-1">Cost</div>
                        <div className="text-lg font-semibold text-text-primary">
                          ${usage.cost.toFixed(2)}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-text-low mb-1">Avg Latency</div>
                        <div className="text-lg font-semibold text-text-primary">
                          {usage.avgLatency.toFixed(1)}s
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div>
                        <div className="text-xs text-text-low mb-1">Success Rate</div>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-primary-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-success transition-all"
                              style={{ width: `${usage.successRate}%` }}
                            />
                          </div>
                          <span className="text-xs text-text-normal">{usage.successRate}%</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-text-low mb-1">Token Distribution</div>
                        <div className="text-xs text-text-normal">
                          Input: {(usage.inputTokens / 1000).toFixed(0)}K | Output: {(usage.outputTokens / 1000).toFixed(0)}K
                        </div>
                      </div>
                    </div>

                    <div className="w-full h-2 bg-primary-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-brand transition-all"
                        style={{ width: `${costPercentage}%` }}
                      />
                    </div>
                  </>
                ) : (
                  <div className="flex items-center gap-2 text-sm text-text-low">
                    <span className="w-2 h-2 rounded-full bg-primary-400" />
                    <span>Not Used</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Usage Timeline */}
      <div className="bg-bg-tertiary border border-border rounded-lg p-6 mb-6">
        <h3 className="text-xs font-semibold text-text-primary mb-4 uppercase tracking-wide">Usage Timeline (Last 7 Days)</h3>
        <div className="relative h-64 flex items-end gap-4 px-4">
          {/* Y-axis labels */}
          <div className="absolute left-0 top-0 bottom-8 flex flex-col justify-between text-xs text-text-low">
            <span>{maxRequests}</span>
            <span>{Math.round(maxRequests * 0.75)}</span>
            <span>{Math.round(maxRequests * 0.5)}</span>
            <span>{Math.round(maxRequests * 0.25)}</span>
            <span>0</span>
          </div>

          {/* Chart bars */}
          <div className="flex-1 flex items-end justify-around gap-2 ml-12">
            {mockUsageTimeline.map((data, index) => {
              const claudeHeight = (data.claude / maxRequests) * 100;
              const geminiHeight = (data.gemini / maxRequests) * 100;
              const codexHeight = (data.codex / maxRequests) * 100;

              return (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div className="w-full flex items-end justify-center gap-1 mb-2" style={{ height: '200px' }}>
                    <div
                      className="w-full bg-text-primary rounded-t transition-all hover:bg-primary-800"
                      style={{ height: `${claudeHeight}%` }}
                      title={`Claude: ${data.claude} requests`}
                    />
                    <div
                      className="w-full bg-primary-500 rounded-t transition-all hover:bg-primary-600"
                      style={{ height: `${geminiHeight}%` }}
                      title={`Gemini: ${data.gemini} requests`}
                    />
                    <div
                      className="w-full bg-accent-500 rounded-t transition-all hover:bg-accent-600"
                      style={{ height: `${codexHeight}%` }}
                      title={`Codex: ${data.codex} requests`}
                    />
                  </div>
                  <span className="text-xs text-text-low">{data.date}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-center gap-6 mt-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-text-primary rounded" />
            <span className="text-text-normal">Claude</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary-500 rounded" />
            <span className="text-text-normal">Gemini</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-accent-500 rounded" />
            <span className="text-text-normal">Codex</span>
          </div>
        </div>
      </div>

      {/* Error Log */}
      <div className="bg-bg-tertiary border border-border rounded-lg p-6 mb-6">
        <h3 className="text-xs font-semibold text-text-primary mb-4 uppercase tracking-wide">Error Log (Last 24 Hours)</h3>
        <div className="space-y-3">
          {mockApiUsage.flatMap(usage => usage.errors).map((error, index) => {
            const hoursAgo = Math.floor((Date.now() - error.timestamp.getTime()) / (1000 * 60 * 60));
            const errorColors = {
              'Rate Limit': 'text-error',
              'Timeout': 'text-text-secondary',
              'Authentication': 'text-error',
            };

            return (
              <div key={index} className="flex items-center gap-4 text-sm bg-bg-elevated border border-border rounded p-3">
                <span className={`${errorColors[error.errorType as keyof typeof errorColors]} font-medium`}>
                  {error.errorType === 'Rate Limit' || error.errorType === 'Authentication' ? '🔴' : '🟡'}
                </span>
                <span className="text-text-low">{hoursAgo} hours ago</span>
                <span className="text-text-normal">
                  {mockApiUsage.find(u => u.modelId === error.modelId)?.modelName}
                </span>
                <span className="text-text-primary">{error.message}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Alerts & Recommendations */}
      <div className="bg-primary-100 border border-border rounded-lg p-6">
        <h3 className="text-xs font-semibold text-text-primary mb-4 flex items-center gap-2 uppercase tracking-wide">
          <AlertCircle size={16} className="text-text-secondary" />
          Alerts & Recommendations
        </h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 text-sm">
            <span className="text-text-secondary">⚠️</span>
            <span className="text-text-primary">
              Claude Opus 4.5 approaching rate limit (85% of quota)
            </span>
          </div>
          <div className="flex items-start gap-3 text-sm">
            <span className="text-text-secondary">💡</span>
            <span className="text-text-primary">
              Consider switching some tasks to Gemini Pro (lower cost)
            </span>
          </div>
          <div className="flex items-start gap-3 text-sm">
            <span className="text-text-secondary">📊</span>
            <span className="text-text-primary">
              Peak usage: 2-4 PM daily - consider load balancing
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
