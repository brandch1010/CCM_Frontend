import { Users, UserCheck, UserX, Shield, AlertCircle } from 'lucide-react';
import type { EmployeeStats } from '../../../../features/employees/types/employee.types';

interface StatsCardProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}

const StatsCard = ({ label, value, icon, color }: StatsCardProps) => (
  <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="text-2xl font-bold text-slate-900">{(value ?? 0).toLocaleString()}</p>
      </div>
    </div>
  </div>
);

interface EmployeeStatsSectionProps {
  stats: EmployeeStats | null;
}

export const EmployeeStatsSection = ({ stats }: EmployeeStatsSectionProps) => {
  if (!stats) return null;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      <StatsCard
        label="Total"
        value={stats.total}
        icon={<Users size={20} className="text-slate-600" />}
        color="bg-slate-100"
      />
      <StatsCard
        label="Técnicos"
        value={stats.technicians}
        icon={<Users size={20} className="text-sky-600" />}
        color="bg-sky-100"
      />
      <StatsCard
        label="Supervisores"
        value={stats.supervisors}
        icon={<Shield size={20} className="text-violet-600" />}
        color="bg-violet-100"
      />
      <StatsCard
        label="Con Acceso"
        value={stats.with_access}
        icon={<UserCheck size={20} className="text-emerald-600" />}
        color="bg-emerald-100"
      />
      <StatsCard
        label="Sin Acceso"
        value={stats.without_access}
        icon={<UserX size={20} className="text-amber-600" />}
        color="bg-amber-100"
      />
      <StatsCard
        label="Sin Expediente"
        value={stats.without_expediente}
        icon={<AlertCircle size={20} className="text-rose-600" />}
        color="bg-rose-100"
      />
    </div>
  );
};
