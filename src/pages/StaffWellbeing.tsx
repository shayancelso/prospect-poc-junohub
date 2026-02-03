import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import { Heart, Clock, AlertTriangle, Users, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { STAFF, STAFF_WELLBEING, LOCATIONS, ALERTS } from '@/data/mock-data';
import { cn } from '@/lib/utils';

function getStaffInfo(staffId: string) {
  return STAFF.find((s) => s.id === staffId);
}

function getLocationName(locationId: string) {
  return LOCATIONS.find((loc) => loc.id === locationId)?.name || 'Unknown';
}

function getRoleLabel(role: string) {
  const labels: Record<string, string> = {
    veterinarian: 'Veterinarian',
    vet_tech: 'Vet Tech',
    admin: 'Admin',
    manager: 'Manager',
  };
  return labels[role] || role;
}

// Mock overtime trend data
const overtimeTrendData = [
  { week: 'W1', summerhill: 12, kingWest: 28, leaside: 8, vancouver: 15 },
  { week: 'W2', summerhill: 10, kingWest: 32, leaside: 12, vancouver: 14 },
  { week: 'W3', summerhill: 8, kingWest: 35, leaside: 10, vancouver: 18 },
  { week: 'W4', summerhill: 14, kingWest: 38, leaside: 6, vancouver: 12 },
  { week: 'W5', summerhill: 11, kingWest: 42, leaside: 14, vancouver: 20 },
  { week: 'W6', summerhill: 9, kingWest: 45, leaside: 8, vancouver: 16 },
  { week: 'W7', summerhill: 12, kingWest: 40, leaside: 10, vancouver: 14 },
  { week: 'W8', summerhill: 10, kingWest: 38, leaside: 12, vancouver: 18 },
];

// Mock job love trend data
const jobLoveTrendData = [
  { month: 'Aug', score: 78 },
  { month: 'Sep', score: 76 },
  { month: 'Oct', score: 74 },
  { month: 'Nov', score: 72 },
  { month: 'Dec', score: 70 },
  { month: 'Jan', score: 72 },
];

export function StaffWellbeing() {
  const staffAlerts = ALERTS.filter((a) => a.type === 'staff');

  // Calculate KPIs
  const avgApptsPerVet = Math.round(
    STAFF_WELLBEING.filter((w) => {
      const staff = getStaffInfo(w.staffId);
      return staff?.role === 'veterinarian';
    }).reduce((sum, w) => sum + w.appointmentsCount, 0) /
      STAFF_WELLBEING.filter((w) => {
        const staff = getStaffInfo(w.staffId);
        return staff?.role === 'veterinarian';
      }).length
  );

  const avgOvertimeHours = (
    STAFF_WELLBEING.reduce((sum, w) => sum + w.overtimeHours, 0) /
    STAFF_WELLBEING.length
  ).toFixed(1);

  const avgJobLove = Math.round(
    STAFF_WELLBEING.reduce((sum, w) => sum + w.jobLoveScore, 0) /
      STAFF_WELLBEING.length
  );

  const burnoutRiskCount = STAFF_WELLBEING.filter(
    (w) => w.burnoutRisk === 'high'
  ).length;

  return (
    <div className="p-8 space-y-8 max-w-[1400px]">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900 tracking-tight">
          Staff Wellbeing & Workload
        </h1>
        <p className="text-sm text-zinc-500 mt-1">
          "Care for the carers" — tracking workload, overtime, and job satisfaction
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-zinc-200 p-6"
        >
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
            Avg Daily Appts/Vet
          </p>
          <p className="text-3xl font-bold text-zinc-900 tabular-nums mt-1">
            {Math.round(avgApptsPerVet / 7)}
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl border border-zinc-200 p-6"
        >
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
            Avg Overtime (Weekly)
          </p>
          <p className="text-3xl font-bold text-amber-600 tabular-nums mt-1">
            {avgOvertimeHours}h
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl border border-zinc-200 p-6"
        >
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
            Job Love Score
          </p>
          <p className="text-3xl font-bold text-juno-green tabular-nums mt-1">
            {avgJobLove}
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl border border-zinc-200 p-6"
        >
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
            Burnout Risk
          </p>
          <p className="text-3xl font-bold text-red-600 tabular-nums mt-1">
            {burnoutRiskCount}
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl border border-zinc-200 p-6"
        >
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
            Open Shifts
          </p>
          <p className="text-3xl font-bold text-zinc-900 tabular-nums mt-1">3</p>
        </motion.div>
      </div>

      {/* Alerts */}
      {staffAlerts.length > 0 && (
        <div className="grid md:grid-cols-2 gap-4">
          {staffAlerts.map((alert, index) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-start gap-3 p-4 rounded-xl border ${
                alert.severity === 'high'
                  ? 'bg-red-50 border-red-200'
                  : 'bg-amber-50 border-amber-200'
              }`}
            >
              <AlertTriangle
                className={`w-5 h-5 shrink-0 ${
                  alert.severity === 'high' ? 'text-red-500' : 'text-amber-500'
                }`}
              />
              <div>
                <p className="text-sm text-zinc-800">{alert.message}</p>
                <p className="text-xs text-zinc-500 mt-1">{alert.timestamp}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Staff Table */}
      <Card>
        <CardHeader>
          <CardTitle>Team Workload Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-100">
                  <th className="text-left py-3 px-4 text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Team Member
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="text-center py-3 px-4 text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Appts (7d)
                  </th>
                  <th className="text-center py-3 px-4 text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Hours
                  </th>
                  <th className="text-center py-3 px-4 text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Overtime
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Job Love Score
                  </th>
                  <th className="text-center py-3 px-4 text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {STAFF_WELLBEING.map((wellbeing, index) => {
                  const staff = getStaffInfo(wellbeing.staffId);
                  if (!staff) return null;

                  return (
                    <motion.tr
                      key={wellbeing.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-zinc-50 hover:bg-zinc-50/50 transition-colors"
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-juno-green to-teal-500 flex items-center justify-center text-white text-sm font-medium">
                            {staff.name
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </div>
                          <p className="font-medium text-zinc-900">{staff.name}</p>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-zinc-700">
                        {getRoleLabel(staff.role)}
                      </td>
                      <td className="py-4 px-4 text-zinc-700">
                        {getLocationName(staff.primaryLocationId)}
                      </td>
                      <td className="py-4 px-4 text-center tabular-nums text-zinc-700">
                        {wellbeing.appointmentsCount}
                      </td>
                      <td className="py-4 px-4 text-center tabular-nums text-zinc-700">
                        {wellbeing.hoursWorked}h
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span
                          className={cn(
                            'tabular-nums font-medium',
                            wellbeing.overtimeHours > 8
                              ? 'text-red-600'
                              : wellbeing.overtimeHours > 4
                              ? 'text-amber-600'
                              : 'text-zinc-700'
                          )}
                        >
                          {wellbeing.overtimeHours}h
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <Progress
                            value={wellbeing.jobLoveScore}
                            className="w-24 h-2"
                            indicatorClassName={cn(
                              wellbeing.jobLoveScore >= 70
                                ? 'bg-emerald-500'
                                : wellbeing.jobLoveScore >= 50
                                ? 'bg-amber-500'
                                : 'bg-red-500'
                            )}
                          />
                          <span className="text-sm font-medium tabular-nums w-8">
                            {wellbeing.jobLoveScore}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <StatusBadge status={wellbeing.burnoutRisk} />
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Overtime Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Overtime by Location</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={overtimeTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F4F4F5" vertical={false} />
                <XAxis
                  dataKey="week"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#A1A1AA' }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#A1A1AA' }}
                  tickFormatter={(v) => `${v}h`}
                />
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
                <Line
                  type="monotone"
                  dataKey="kingWest"
                  stroke="#EF4444"
                  strokeWidth={2}
                  dot={false}
                  name="King West"
                />
                <Line
                  type="monotone"
                  dataKey="summerhill"
                  stroke="#205036"
                  strokeWidth={2}
                  dot={false}
                  name="Summerhill"
                />
                <Line
                  type="monotone"
                  dataKey="leaside"
                  stroke="#FFBE83"
                  strokeWidth={2}
                  dot={false}
                  name="Leaside"
                />
                <Line
                  type="monotone"
                  dataKey="vancouver"
                  stroke="#8B5CF6"
                  strokeWidth={2}
                  dot={false}
                  name="Vancouver"
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-6 mt-4">
              {[
                { name: 'King West', color: '#EF4444' },
                { name: 'Summerhill', color: '#205036' },
                { name: 'Leaside', color: '#FFBE83' },
                { name: 'Vancouver', color: '#8B5CF6' },
              ].map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-xs text-zinc-500">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Job Love Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-juno-peach" />
              Job Love Score Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={jobLoveTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F4F4F5" vertical={false} />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#A1A1AA' }}
                />
                <YAxis
                  domain={[0, 100]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#A1A1AA' }}
                />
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
                <Bar dataKey="score" fill="#205036" radius={[6, 6, 0, 0]} barSize={40} name="Score" />
              </BarChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-between mt-4 px-4 py-3 bg-zinc-50 rounded-xl">
              <div className="flex items-center gap-2">
                <TrendingDown className="w-4 h-4 text-amber-500" />
                <span className="text-sm text-zinc-600">
                  6-point decline since August
                </span>
              </div>
              <Badge variant="warning">Needs Attention</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Job Love Score Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Job Love Score Formula</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              {
                label: 'Workload Balance',
                weight: 40,
                description: 'Appointments vs. capacity ratio',
              },
              {
                label: 'Overtime Frequency',
                weight: 25,
                description: 'Weekly overtime hours tracked',
              },
              {
                label: 'Patient Outcomes',
                weight: 20,
                description: 'Positive treatment results',
              },
              {
                label: 'Peer Feedback',
                weight: 15,
                description: 'Team collaboration scores',
              },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-zinc-50 rounded-xl p-4 text-center"
              >
                <p className="text-2xl font-bold text-juno-green">{item.weight}%</p>
                <p className="text-sm font-medium text-zinc-900 mt-1">{item.label}</p>
                <p className="text-xs text-zinc-500 mt-1">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
