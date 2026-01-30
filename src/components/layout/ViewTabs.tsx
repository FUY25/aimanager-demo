import { Link, useLocation } from 'react-router-dom';
import { LayoutGrid, Table2, Sliders } from 'lucide-react';

export default function ViewTabs() {
  const location = useLocation();

  const tabs = [
    { path: '/agents/kanban', label: 'Kanban', icon: LayoutGrid },
    { path: '/agents/table', label: 'Table', icon: Table2 },
    { path: '/agents/customize', label: 'Customize', icon: Sliders },
  ];

  return (
    <div className="border-b border-border bg-bg-elevated">
      <div className="flex gap-2 px-6">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = location.pathname === tab.path;

          return (
            <Link
              key={tab.path}
              to={tab.path}
              className={`
                flex items-center gap-2 px-3 py-2 text-xs font-medium transition-all cursor-pointer
                ${isActive
                  ? 'text-text-primary border-b-2 border-text-primary'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-tertiary rounded-md'
                }
              `}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
