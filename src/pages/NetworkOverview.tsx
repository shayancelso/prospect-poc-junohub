import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import {
  Users,
  UserPlus,
  TrendingDown,
  Activity,
  Video,
  Clock,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { KPICard } from '@/components/shared/KPICard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Badge } from '@/components/ui/badge';
import {
  LOCATIONS,
  KPI_SUMMARY,
  MONTHLY_MEMBER_DATA,
  DEMAND_HEATMAP,
  VIRTUAL_CARE_HOURLY,
  ALERTS,
} from '@/data/mock-data';
import { formatNumber } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

export function NetworkOverview() {
  const navigate = useNavigate();

  return (
    <div className="p-8 space-y-8 max-w-[1400px]">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900 tracking-tight">
          Network Overview
        </h1>
        <p className="text-sm text-zinc-500 mt-1">
          Real-time status across all 11 Juno locations
        </p>
      </div>

      {/* KPI Cards */}
      <div data-tour="kpi-cards" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <KPICard
          title="Active Members"
          value={formatNumber(KPI_SUMMARY.activeMembers)}
          trend={{ value: 12.5, label: 'vs last month' }}
          icon={<Users className="w-4 h-4" />}
          delay={0}
        />
        <KPICard
          title="New Members (30d)"
          value={formatNumber(KPI_SUMMARY.newMembers30d)}
          trend={{ value: 8.2, label: 'vs prior 30d' }}
          icon={<UserPlus className="w-4 h-4" />}
          delay={0.1}
        />
        <KPICard
          title="Churn Rate"
          value={`${KPI_SUMMARY.memberChurnRate}%`}
          trend={{ value: -2.1, label: 'vs last month' }}
          icon={<TrendingDown className="w-4 h-4" />}
          delay={0.2}
        />
        <KPICard
          title="Avg Visits/Member"
          value={KPI_SUMMARY.avgVisitsPerMember.toFixed(1)}
          trend={{ value: 5.3, label: 'vs last quarter' }}
          icon={<Activity className="w-4 h-4" />}
          delay={0.3}
        />
        <KPICard
          title="Virtual Care (30d)"
          value={formatNumber(KPI_SUMMARY.virtualCareSessions30d)}
          trend={{ value: 18.4, label: 'vs prior 30d' }}
          icon={<Video className="w-4 h-4" />}
          delay={0.4}
        />
        <KPICard
          title="Staff Utilization"
          value={`${KPI_SUMMARY.staffUtilization}%`}
          trend={{ value: 3.2, label: 'vs last week' }}
          icon={<Clock className="w-4 h-4" />}
          delay={0.5}
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Location Grid */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle data-tour="location-grid">Real-Time Location Status</CardTitle>
            <button
              onClick={() => navigate('/locations')}
              className="text-sm text-juno-green hover:underline flex items-center gap-1"
            >
              View All <ArrowRight className="w-3 h-3" />
            </button>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-100">
                    <th className="text-left py-3 px-2 text-xs font-medium text-zinc-500 uppercase tracking-wider">Location</th>
                    <th className="text-left py-3 px-2 text-xs font-medium text-zinc-500 uppercase tracking-wider">Status</th>
                    <th className="text-center py-3 px-2 text-xs font-medium text-zinc-500 uppercase tracking-wider">Wait</th>
                    <th className="text-center py-3 px-2 text-xs font-medium text-zinc-500 uppercase tracking-wider">Appts</th>
                    <th className="text-center py-3 px-2 text-xs font-medium text-zinc-500 uppercase tracking-wider">Walk-ins</th>
                    <th className="text-center py-3 px-2 text-xs font-medium text-zinc-500 uppercase tracking-wider">Capacity</th>
                    <th className="text-center py-3 px-2 text-xs font-medium text-zinc-500 uppercase tracking-wider">Staff</th>
                  </tr>
                </thead>
                <tbody>
                  {LOCATIONS.map((location, index) => {
                    const capacityPct = Math.round((location.appointmentsToday / location.capacityDaily) * 100);
                    return (
                      <motion.tr
                        key={location.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-b border-zinc-50 hover:bg-zinc-50/50 cursor-pointer transition-colors"
                        onClick={() => navigate(`/locations?id=${location.id}`)}
                      >
                        <td className="py-3 px-2">
                          <div>
                            <p className="font-medium text-zinc-900">{location.name}</p>
                            <p className="text-xs text-zinc-500">{location.city}</p>
                          </div>
                        </td>
                        <td className="py-3 px-2">
                          <StatusBadge status={location.status} />
                        </td>
                        <td className="py-3 px-2 text-center tabular-nums">{location.currentWaitTime} min</td>
                        <td className="py-3 px-2 text-center tabular-nums">
                          {location.appointmentsToday}/{location.capacityDaily}
                        </td>
                        <td className="py-3 px-2 text-center tabular-nums">{location.walkIns}</td>
                        <td className="py-3 px-2 text-center">
                          <span className={`tabular-nums font-medium ${
                            capacityPct > 100 ? 'text-red-600' : capacityPct > 85 ? 'text-amber-600' : 'text-zinc-700'
                          }`}>
                            {capacityPct}%
                          </span>
                        </td>
                        <td className="py-3 px-2 text-center tabular-nums">{location.staffOn}</td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Alerts Panel */}
        <Card data-tour="alerts">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              Active Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {ALERTS.map((alert, index) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-3 rounded-xl border ${
                  alert.severity === 'high'
                    ? 'bg-red-50 border-red-200'
                    : 'bg-amber-50 border-amber-200'
                }`}
              >
                <p className="text-sm text-zinc-800 leading-relaxed">{alert.message}</p>
                <p className="text-xs text-zinc-500 mt-1">{alert.timestamp}</p>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Member Growth Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Member Growth Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={MONTHLY_MEMBER_DATA}>
                <defs>
                  <linearGradient id="newMembersGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#205036" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#205036" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="churnedGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F4F4F5" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#A1A1AA' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#A1A1AA' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#18181B',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '8px 12px',
                  }}
                  labelStyle={{ color: '#A1A1AA', fontSize: 11 }}
                  itemStyle={{ color: '#FAFAFA', fontSize: 13 }}
                />
                <Area
                  type="monotone"
                  dataKey="newMembers"
                  stroke="#205036"
                  strokeWidth={2}
                  fill="url(#newMembersGradient)"
                  name="New Members"
                />
                <Area
                  type="monotone"
                  dataKey="churnedMembers"
                  stroke="#EF4444"
                  strokeWidth={2}
                  fill="url(#churnedGradient)"
                  name="Churned"
                />
              </AreaChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-juno-green" />
                <span className="text-xs text-zinc-500">New Members</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="text-xs text-zinc-500">Churned</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Virtual Care Load Chart */}
        <Card>
          <CardHeader>
            <CardTitle>24/7 Virtual Care Load</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={VIRTUAL_CARE_HOURLY}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F4F4F5" vertical={false} />
                <XAxis
                  dataKey="hour"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#A1A1AA' }}
                  tickFormatter={(h) => `${h}:00`}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#A1A1AA' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#18181B',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '8px 12px',
                  }}
                  labelStyle={{ color: '#A1A1AA', fontSize: 11 }}
                  labelFormatter={(h) => `${h}:00`}
                  itemStyle={{ color: '#FAFAFA', fontSize: 13 }}
                />
                <Line
                  type="monotone"
                  dataKey="sessions"
                  stroke="#FFBE83"
                  strokeWidth={2}
                  dot={false}
                  name="Sessions"
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-between mt-4 px-4 py-3 bg-zinc-50 rounded-xl">
              <div className="text-center">
                <p className="text-xs text-zinc-500">Peak Hour</p>
                <p className="text-sm font-semibold text-zinc-900">7:00 PM</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-zinc-500">Avg Response</p>
                <p className="text-sm font-semibold text-zinc-900">2.3 min</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-zinc-500">Resolution Rate</p>
                <p className="text-sm font-semibold text-juno-green">62%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Demand Heatmap */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Demand Heatmap</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <div className="min-w-[600px]">
              {/* Hour labels */}
              <div className="flex gap-1 mb-2 pl-12">
                {Array.from({ length: 24 }, (_, i) => (
                  <div key={i} className="w-6 text-center text-xs text-zinc-400">
                    {i % 4 === 0 ? `${i}` : ''}
                  </div>
                ))}
              </div>
              {/* Heatmap rows */}
              {DEMAND_HEATMAP.map((day, dayIndex) => (
                <div key={day.day} className="flex items-center gap-1 mb-1">
                  <div className="w-10 text-xs text-zinc-500 font-medium">{day.day}</div>
                  {day.hours.map((intensity, hourIndex) => {
                    const colors = [
                      'bg-zinc-100',
                      'bg-emerald-100',
                      'bg-emerald-200',
                      'bg-amber-200',
                      'bg-amber-300',
                      'bg-red-300',
                    ];
                    return (
                      <motion.div
                        key={hourIndex}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: (dayIndex * 24 + hourIndex) * 0.002 }}
                        className={`w-6 h-6 rounded ${colors[Math.min(intensity, 5)]}`}
                        title={`${day.day} ${hourIndex}:00 - Level ${intensity}`}
                      />
                    );
                  })}
                </div>
              ))}
              {/* Legend */}
              <div className="flex items-center gap-4 mt-4 pl-12">
                <span className="text-xs text-zinc-500">Low</span>
                <div className="flex gap-1">
                  {['bg-zinc-100', 'bg-emerald-100', 'bg-emerald-200', 'bg-amber-200', 'bg-amber-300', 'bg-red-300'].map((color, i) => (
                    <div key={i} className={`w-5 h-5 rounded ${color}`} />
                  ))}
                </div>
                <span className="text-xs text-zinc-500">High</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
