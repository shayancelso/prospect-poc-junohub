import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  Video,
  Clock,
  CheckCircle,
  AlertCircle,
  Ambulance,
  Calendar,
  TrendingUp,
  Moon,
  Sun,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  VIRTUAL_CARE_HOURLY,
  VIRTUAL_CARE_REASONS,
  VIRTUAL_CARE_OUTCOMES,
  STAFF,
} from '@/data/mock-data';
import { formatNumber, cn } from '@/lib/utils';

// Vets covering virtual care tonight
const overnightVets = [
  { name: 'Dr. Jessica Wong', shift: '10pm - 6am', location: 'Vancouver' },
  { name: 'Dr. Emily Park', shift: '10pm - 2am', location: 'Toronto' },
];

// Weekly trend data
const weeklyTrend = [
  { day: 'Mon', sessions: 180, resolved: 112 },
  { day: 'Tue', sessions: 195, resolved: 125 },
  { day: 'Wed', sessions: 210, resolved: 138 },
  { day: 'Thu', sessions: 188, resolved: 118 },
  { day: 'Fri', sessions: 205, resolved: 128 },
  { day: 'Sat', sessions: 240, resolved: 145 },
  { day: 'Sun', sessions: 220, resolved: 140 },
];

export function VirtualCare() {
  // Calculate KPIs
  const totalSessions = VIRTUAL_CARE_HOURLY.reduce((sum, h) => sum + h.sessions, 0);
  const peakHour = VIRTUAL_CARE_HOURLY.reduce((max, h) =>
    h.sessions > max.sessions ? h : max
  );

  return (
    <div className="p-8 space-y-8 max-w-[1400px]">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900 tracking-tight">
          Virtual Care Analytics
        </h1>
        <p className="text-sm text-zinc-500 mt-1">
          24/7 telemedicine performance and coverage metrics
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
            Sessions (30d)
          </p>
          <p className="text-3xl font-bold text-zinc-900 tabular-nums mt-1">1,240</p>
          <p className="text-xs text-emerald-600 mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            +18.4%
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl border border-zinc-200 p-6"
        >
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
            Avg Duration
          </p>
          <p className="text-3xl font-bold text-zinc-900 tabular-nums mt-1">14 min</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl border border-zinc-200 p-6"
        >
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
            Resolution Rate
          </p>
          <p className="text-3xl font-bold text-juno-green tabular-nums mt-1">62%</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl border border-zinc-200 p-6"
        >
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
            Member Adoption
          </p>
          <p className="text-3xl font-bold text-zinc-900 tabular-nums mt-1">54%</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl border border-zinc-200 p-6"
        >
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
            Peak Hour
          </p>
          <p className="text-3xl font-bold text-zinc-900 tabular-nums mt-1">
            {peakHour.hour}:00
          </p>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* 24-Hour Distribution */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-juno-peach" />
              24-Hour Session Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={VIRTUAL_CARE_HOURLY}>
                <defs>
                  <linearGradient id="sessionsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FFBE83" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#FFBE83" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F4F4F5" vertical={false} />
                <XAxis
                  dataKey="hour"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#A1A1AA' }}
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
                  labelFormatter={(h) => `${h}:00`}
                />
                <Area
                  type="monotone"
                  dataKey="sessions"
                  stroke="#FFBE83"
                  strokeWidth={2}
                  fill="url(#sessionsGradient)"
                  name="Sessions"
                />
              </AreaChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-6 mt-4">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-full">
                <Moon className="w-4 h-4 text-blue-600" />
                <span className="text-xs text-blue-700">Overnight: 48 avg/night</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-50 rounded-full">
                <Sun className="w-4 h-4 text-amber-600" />
                <span className="text-xs text-amber-700">Daytime: 165 avg/day</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Coverage Panel */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Video className="w-4 h-4 text-juno-green" />
              Tonight's Coverage
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {overnightVets.map((vet, index) => (
              <motion.div
                key={vet.name}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3 p-3 bg-zinc-50 rounded-xl"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-juno-green to-teal-500 flex items-center justify-center text-white text-sm font-medium">
                  {vet.name
                    .split(' ')
                    .slice(1)
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-zinc-900">{vet.name}</p>
                  <p className="text-xs text-zinc-500">{vet.location}</p>
                </div>
                <Badge variant="juno">{vet.shift}</Badge>
              </motion.div>
            ))}
            <div className="pt-4 border-t border-zinc-100">
              <p className="text-sm text-zinc-600 mb-2">Response Time SLA</p>
              <div className="flex items-center gap-3">
                <Progress value={92} className="flex-1 h-2" />
                <span className="text-sm font-medium text-juno-green">92%</span>
              </div>
              <p className="text-xs text-zinc-500 mt-1">Under 3 min target</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Reason Categories */}
        <Card>
          <CardHeader>
            <CardTitle>Reason for Call</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width={200} height={200}>
                <PieChart>
                  <Pie
                    data={VIRTUAL_CARE_REASONS}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {VIRTUAL_CARE_REASONS.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-4">
              {VIRTUAL_CARE_REASONS.map((reason) => (
                <div key={reason.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: reason.color }}
                    />
                    <span className="text-sm text-zinc-700">{reason.name}</span>
                  </div>
                  <span className="text-sm font-medium tabular-nums">{reason.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Outcome Funnel */}
        <Card>
          <CardHeader>
            <CardTitle>Session Outcomes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {VIRTUAL_CARE_OUTCOMES.map((outcome, index) => {
              const Icon =
                index === 0 ? CheckCircle : index === 1 ? Calendar : Ambulance;
              return (
                <motion.div
                  key={outcome.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={cn(
                    'p-4 rounded-xl border',
                    index === 0
                      ? 'bg-emerald-50 border-emerald-200'
                      : index === 1
                      ? 'bg-amber-50 border-amber-200'
                      : 'bg-red-50 border-red-200'
                  )}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Icon
                        className={cn(
                          'w-5 h-5',
                          index === 0
                            ? 'text-emerald-600'
                            : index === 1
                            ? 'text-amber-600'
                            : 'text-red-600'
                        )}
                      />
                      <span className="text-sm font-medium text-zinc-900">
                        {outcome.name}
                      </span>
                    </div>
                    <span className="text-lg font-bold tabular-nums">{outcome.value}%</span>
                  </div>
                  <Progress
                    value={outcome.value}
                    className="h-2"
                    indicatorClassName={cn(
                      index === 0
                        ? 'bg-emerald-500'
                        : index === 1
                        ? 'bg-amber-500'
                        : 'bg-red-500'
                    )}
                  />
                </motion.div>
              );
            })}
          </CardContent>
        </Card>

        {/* Weekly Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={weeklyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F4F4F5" vertical={false} />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#A1A1AA' }}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#A1A1AA' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#18181B',
                    border: 'none',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="sessions"
                  stroke="#205036"
                  strokeWidth={2}
                  dot={false}
                  name="Total Sessions"
                />
                <Line
                  type="monotone"
                  dataKey="resolved"
                  stroke="#FFBE83"
                  strokeWidth={2}
                  dot={false}
                  name="Resolved"
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-juno-green" />
                <span className="text-xs text-zinc-500">Total Sessions</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-juno-peach" />
                <span className="text-xs text-zinc-500">Resolved</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Impact Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Virtual Care Impact</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: CheckCircle,
                label: 'Visits Avoided',
                value: '768',
                description: 'In-clinic visits prevented by virtual resolution',
                color: 'text-emerald-600',
                bg: 'bg-emerald-50',
              },
              {
                icon: Clock,
                label: 'Hours Saved',
                value: '1,540',
                description: 'Member travel + wait time saved',
                color: 'text-blue-600',
                bg: 'bg-blue-50',
              },
              {
                icon: AlertCircle,
                label: 'Early Detections',
                value: '23',
                description: 'Serious conditions caught early',
                color: 'text-amber-600',
                bg: 'bg-amber-50',
              },
              {
                icon: TrendingUp,
                label: 'Member Satisfaction',
                value: '4.8/5',
                description: 'Average virtual care rating',
                color: 'text-juno-green',
                bg: 'bg-juno-green-light',
              },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div
                  className={cn(
                    'w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3',
                    stat.bg
                  )}
                >
                  <stat.icon className={cn('w-6 h-6', stat.color)} />
                </div>
                <p className="text-2xl font-bold text-zinc-900">{stat.value}</p>
                <p className="text-sm font-medium text-zinc-700 mt-1">{stat.label}</p>
                <p className="text-xs text-zinc-500 mt-1">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
