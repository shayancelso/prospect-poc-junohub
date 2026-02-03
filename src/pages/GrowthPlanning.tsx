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
import {
  MapPin,
  TrendingUp,
  Users,
  Building2,
  DollarSign,
  Target,
  ArrowRight,
  Check,
  X,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { EXPANSION_CANDIDATES, LOCATIONS } from '@/data/mock-data';
import { formatNumber, cn } from '@/lib/utils';

// Capacity forecast data
const capacityForecast = [
  { month: 'Feb', summerhill: 75, kingWest: 92, leaside: 78 },
  { month: 'Mar', summerhill: 78, kingWest: 95, leaside: 80 },
  { month: 'Apr', summerhill: 82, kingWest: 98, leaside: 82 },
  { month: 'May', summerhill: 85, kingWest: 102, leaside: 85 },
  { month: 'Jun', summerhill: 88, kingWest: 105, leaside: 88 },
  { month: 'Jul', summerhill: 90, kingWest: 110, leaside: 90 },
];

// Member growth projection
const memberProjection = [
  { quarter: 'Q1 2025', members: 8500, projected: 8500 },
  { quarter: 'Q2 2025', members: null, projected: 9200 },
  { quarter: 'Q3 2025', members: null, projected: 10100 },
  { quarter: 'Q4 2025', members: null, projected: 11200 },
  { quarter: 'Q1 2026', members: null, projected: 12500 },
];

export function GrowthPlanning() {
  const sortedCandidates = [...EXPANSION_CANDIDATES].sort(
    (a, b) => b.overallScore - a.overallScore
  );
  const topCandidate = sortedCandidates[0];

  return (
    <div className="p-8 space-y-8 max-w-[1400px]">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900 tracking-tight">
          Growth & Expansion Planning
        </h1>
        <p className="text-sm text-zinc-500 mt-1">
          Data-driven insights for network expansion and capacity planning
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-zinc-200 p-6"
        >
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
            Current Locations
          </p>
          <p className="text-3xl font-bold text-zinc-900 tabular-nums mt-1">11</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl border border-zinc-200 p-6"
        >
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
            Total Members
          </p>
          <p className="text-3xl font-bold text-zinc-900 tabular-nums mt-1">
            {formatNumber(8500)}
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl border border-zinc-200 p-6"
        >
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
            Avg Capacity
          </p>
          <p className="text-3xl font-bold text-amber-600 tabular-nums mt-1">82%</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl border border-zinc-200 p-6"
        >
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
            Underserved Areas
          </p>
          <p className="text-3xl font-bold text-juno-green tabular-nums mt-1">6</p>
        </motion.div>
      </div>

      {/* Top Expansion Recommendation */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-juno-green to-teal-600 rounded-2xl p-6 text-white"
      >
        <div className="flex items-start justify-between">
          <div>
            <Badge className="bg-white/20 text-white border-0 mb-3">
              Top Recommendation
            </Badge>
            <h2 className="text-2xl font-bold">{topCandidate.neighborhood}, {topCandidate.city}</h2>
            <p className="text-white/80 mt-1">
              {topCandidate.membersIn3km} members within 3km • {topCandidate.competitors} competitors • {topCandidate.realEstateCost} real estate
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-white/60">Expansion Score</p>
            <p className="text-4xl font-bold">{topCandidate.overallScore}</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/20">
          <div>
            <p className="text-sm text-white/60">Member Demand</p>
            <p className="text-lg font-semibold">{topCandidate.memberDemandScore}/100</p>
          </div>
          <div>
            <p className="text-sm text-white/60">Competition</p>
            <p className="text-lg font-semibold">{topCandidate.competitionScore}/100</p>
          </div>
          <div>
            <p className="text-sm text-white/60">Real Estate</p>
            <p className="text-lg font-semibold">{topCandidate.realEstateScore}/100</p>
          </div>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Expansion Scorecard */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-4 h-4 text-juno-green" />
              Expansion Candidates
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-100">
                    <th className="text-left py-3 px-2 text-xs font-medium text-zinc-500 uppercase">
                      Location
                    </th>
                    <th className="text-center py-3 px-2 text-xs font-medium text-zinc-500 uppercase">
                      Members
                    </th>
                    <th className="text-center py-3 px-2 text-xs font-medium text-zinc-500 uppercase">
                      Competition
                    </th>
                    <th className="text-center py-3 px-2 text-xs font-medium text-zinc-500 uppercase">
                      RE Cost
                    </th>
                    <th className="text-center py-3 px-2 text-xs font-medium text-zinc-500 uppercase">
                      Score
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sortedCandidates.map((candidate, index) => (
                    <motion.tr
                      key={candidate.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-zinc-50 hover:bg-zinc-50/50"
                    >
                      <td className="py-3 px-2">
                        <div>
                          <p className="font-medium text-zinc-900">{candidate.neighborhood}</p>
                          <p className="text-xs text-zinc-500">{candidate.city}</p>
                        </div>
                      </td>
                      <td className="py-3 px-2 text-center tabular-nums">
                        {candidate.membersIn3km}
                      </td>
                      <td className="py-3 px-2 text-center">
                        {candidate.competitors === 0 ? (
                          <Badge variant="success">None</Badge>
                        ) : (
                          <span className="tabular-nums">{candidate.competitors}</span>
                        )}
                      </td>
                      <td className="py-3 px-2 text-center">{candidate.realEstateCost}</td>
                      <td className="py-3 px-2 text-center">
                        <span
                          className={cn(
                            'font-bold tabular-nums',
                            candidate.overallScore >= 85
                              ? 'text-juno-green'
                              : candidate.overallScore >= 70
                              ? 'text-amber-600'
                              : 'text-zinc-600'
                          )}
                        >
                          {candidate.overallScore}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Member Growth Projection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-juno-green" />
              Member Growth Projection
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={memberProjection}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F4F4F5" vertical={false} />
                <XAxis
                  dataKey="quarter"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#A1A1AA' }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#A1A1AA' }}
                  tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#18181B',
                    border: 'none',
                    borderRadius: '8px',
                  }}
                  formatter={(value) => formatNumber(value as number)}
                />
                <Line
                  type="monotone"
                  dataKey="members"
                  stroke="#205036"
                  strokeWidth={3}
                  dot={{ fill: '#205036', strokeWidth: 2 }}
                  name="Actual"
                />
                <Line
                  type="monotone"
                  dataKey="projected"
                  stroke="#205036"
                  strokeWidth={2}
                  strokeDasharray="6 6"
                  dot={false}
                  name="Projected"
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <span className="w-8 h-0.5 bg-juno-green" />
                <span className="text-xs text-zinc-500">Actual</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-8 h-0.5 bg-juno-green" style={{ backgroundImage: 'repeating-linear-gradient(90deg, #205036 0, #205036 6px, transparent 6px, transparent 12px)' }} />
                <span className="text-xs text-zinc-500">Projected</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Capacity Forecast */}
      <Card>
        <CardHeader>
          <CardTitle>Capacity Forecast by Location</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={capacityForecast}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F4F4F5" vertical={false} />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#A1A1AA' }}
              />
              <YAxis
                domain={[60, 120]}
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#A1A1AA' }}
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#18181B',
                  border: 'none',
                  borderRadius: '8px',
                }}
                formatter={(value) => `${value}%`}
              />
              {/* 100% capacity line */}
              <Line
                type="monotone"
                dataKey={() => 100}
                stroke="#EF4444"
                strokeWidth={1}
                strokeDasharray="4 4"
                dot={false}
                name="Capacity Limit"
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
            </LineChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center gap-6 mt-4">
            {[
              { name: 'King West', color: '#EF4444' },
              { name: 'Summerhill', color: '#205036' },
              { name: 'Leaside', color: '#FFBE83' },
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
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl">
            <div className="flex items-start gap-3">
              <Building2 className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-800">
                  King West exceeds capacity by May 2025
                </p>
                <p className="text-sm text-red-700 mt-1">
                  Consider expanding to Liberty Village or adding staff/hours at King West to handle projected demand.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Expansion Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Recommended Expansion Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                quarter: 'Q2 2025',
                action: 'Open Commercial Drive, Vancouver',
                reason: 'Highest score (91), zero competition, strong member demand',
                status: 'recommended',
              },
              {
                quarter: 'Q3 2025',
                action: 'Open Danforth, Toronto',
                reason: 'Second highest score (88), relieves pressure from Leslieville',
                status: 'recommended',
              },
              {
                quarter: 'Q4 2025',
                action: 'Expand King West capacity',
                reason: 'Add 2 vets, extend hours to handle overflow',
                status: 'recommended',
              },
              {
                quarter: 'Q1 2026',
                action: 'Evaluate North Vancouver',
                reason: 'Growing member base, revisit after Commercial Drive opens',
                status: 'evaluate',
              },
            ].map((item, index) => (
              <motion.div
                key={item.quarter}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 p-4 bg-zinc-50 rounded-xl"
              >
                <div
                  className={cn(
                    'w-10 h-10 rounded-xl flex items-center justify-center shrink-0',
                    item.status === 'recommended'
                      ? 'bg-juno-green-light'
                      : 'bg-amber-100'
                  )}
                >
                  {item.status === 'recommended' ? (
                    <Check className="w-5 h-5 text-juno-green" />
                  ) : (
                    <Target className="w-5 h-5 text-amber-600" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Badge variant={item.status === 'recommended' ? 'juno' : 'warning'}>
                      {item.quarter}
                    </Badge>
                    <p className="font-medium text-zinc-900">{item.action}</p>
                  </div>
                  <p className="text-sm text-zinc-600 mt-1">{item.reason}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-zinc-400" />
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
