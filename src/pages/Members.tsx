import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { Dog, Cat, PawPrint, AlertCircle, TrendingUp, Mail, Phone } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EngagementRing } from '@/components/shared/EngagementRing';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { MEMBERS, PETS, MEMBER_SEGMENTS, LOCATIONS, KPI_SUMMARY } from '@/data/mock-data';
import { formatNumber } from '@/lib/utils';

function getPetIcon(species: string) {
  switch (species) {
    case 'dog':
      return <Dog className="w-4 h-4 text-amber-600" />;
    case 'cat':
      return <Cat className="w-4 h-4 text-zinc-600" />;
    default:
      return <PawPrint className="w-4 h-4 text-zinc-400" />;
  }
}

function getMemberPets(memberId: string) {
  return PETS.filter((pet) => pet.memberId === memberId);
}

function getLocationName(locationId: string) {
  return LOCATIONS.find((loc) => loc.id === locationId)?.name || 'Unknown';
}

function getEngagementLabel(score: number) {
  if (score >= 70) return { label: 'Highly Engaged', variant: 'success' as const };
  if (score >= 40) return { label: 'Active', variant: 'info' as const };
  if (score >= 20) return { label: 'At Risk', variant: 'warning' as const };
  return { label: 'Churned', variant: 'danger' as const };
}

export function Members() {
  const atRiskMembers = MEMBERS.filter((m) => m.churnRisk > 0.5);

  return (
    <div className="p-8 space-y-8 max-w-[1400px]">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900 tracking-tight">
          Member Health Dashboard
        </h1>
        <p className="text-sm text-zinc-500 mt-1">
          Engagement scoring, retention analytics, and churn prediction
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-zinc-200 p-6"
        >
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Total Members</p>
          <p className="text-3xl font-bold text-zinc-900 tabular-nums mt-1">{formatNumber(KPI_SUMMARY.activeMembers)}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl border border-zinc-200 p-6"
        >
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Avg Engagement</p>
          <p className="text-3xl font-bold text-juno-green tabular-nums mt-1">68</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl border border-zinc-200 p-6"
        >
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Churn Risk (30d)</p>
          <p className="text-3xl font-bold text-amber-600 tabular-nums mt-1">127</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl border border-zinc-200 p-6"
        >
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Virtual Care Adoption</p>
          <p className="text-3xl font-bold text-zinc-900 tabular-nums mt-1">54%</p>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Member Segments Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Member Segments</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={MEMBER_SEGMENTS} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#F4F4F5" horizontal={false} />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#A1A1AA' }} tickFormatter={(v) => `${v}%`} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717A' }} width={100} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#18181B',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '8px 12px',
                  }}
                  formatter={(value, _name, props) => [
                    `${value}% (${formatNumber((props.payload as any).count)} members)`,
                    'Distribution'
                  ]}
                />
                <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={24}>
                  {MEMBER_SEGMENTS.map((segment, index) => (
                    <Cell key={`cell-${index}`} fill={segment.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-6 mt-4">
              {MEMBER_SEGMENTS.map((segment) => (
                <div key={segment.name} className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: segment.color }} />
                  <span className="text-xs text-zinc-500">{segment.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Churn Risk Panel */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-500" />
              Churn Prediction
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-zinc-600">
              Members likely to churn in the next 30 days based on engagement patterns.
            </p>
            {atRiskMembers.slice(0, 3).map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-3 bg-amber-50 rounded-xl border border-amber-200"
              >
                <div>
                  <p className="text-sm font-medium text-zinc-900">{member.name}</p>
                  <p className="text-xs text-zinc-500">Last visit: {member.lastVisit}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Mail className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Phone className="w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            ))}
            <Button variant="outline" className="w-full mt-2">
              View All At-Risk Members
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Member Table */}
      <Card>
        <CardHeader>
          <CardTitle>Member Directory</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-100">
                  <th className="text-left py-3 px-4 text-xs font-medium text-zinc-500 uppercase tracking-wider">Member</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-zinc-500 uppercase tracking-wider">Pet(s)</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-zinc-500 uppercase tracking-wider">Location</th>
                  <th className="text-center py-3 px-4 text-xs font-medium text-zinc-500 uppercase tracking-wider">Last Visit</th>
                  <th className="text-center py-3 px-4 text-xs font-medium text-zinc-500 uppercase tracking-wider">Visits (12mo)</th>
                  <th className="text-center py-3 px-4 text-xs font-medium text-zinc-500 uppercase tracking-wider">Virtual Care</th>
                  <th className="text-center py-3 px-4 text-xs font-medium text-zinc-500 uppercase tracking-wider">Preventive</th>
                  <th className="text-center py-3 px-4 text-xs font-medium text-zinc-500 uppercase tracking-wider">Engagement</th>
                </tr>
              </thead>
              <tbody>
                {MEMBERS.map((member, index) => {
                  const pets = getMemberPets(member.id);
                  const engagement = getEngagementLabel(member.engagementScore);
                  return (
                    <motion.tr
                      key={member.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-zinc-50 hover:bg-zinc-50/50 cursor-pointer transition-colors"
                    >
                      <td className="py-4 px-4">
                        <div>
                          <p className="font-medium text-zinc-900">{member.name}</p>
                          <p className="text-xs text-zinc-500">Joined {member.joinDate}</p>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex flex-col gap-1">
                          {pets.map((pet) => (
                            <div key={pet.id} className="flex items-center gap-2">
                              {getPetIcon(pet.species)}
                              <span className="text-zinc-700">{pet.name}</span>
                              <span className="text-xs text-zinc-400">({pet.breed})</span>
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-zinc-700">
                        {getLocationName(member.primaryLocationId)}
                      </td>
                      <td className="py-4 px-4 text-center text-zinc-700">
                        {member.lastVisit}
                      </td>
                      <td className="py-4 px-4 text-center tabular-nums text-zinc-700">
                        {member.visitsLast12Months}
                      </td>
                      <td className="py-4 px-4 text-center">
                        {member.virtualCareUsed ? (
                          <span className="text-juno-green font-medium">Yes ({member.virtualCareSessions}x)</span>
                        ) : (
                          <span className="text-zinc-400">No</span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-center">
                        {pets.length > 0 && (
                          <StatusBadge status={pets[0].preventiveStatus} />
                        )}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center justify-center gap-3">
                          <EngagementRing score={member.engagementScore} size="sm" />
                          <Badge variant={engagement.variant}>{engagement.label}</Badge>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Engagement Score Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Engagement Score Formula</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-5 gap-4">
            {[
              { label: 'Visit Frequency', weight: 30, description: 'Regular wellness & sick visits' },
              { label: 'Virtual Care', weight: 20, description: 'Adoption of 24/7 telemedicine' },
              { label: 'Preventive Care', weight: 25, description: 'Vaccines & checkups on schedule' },
              { label: 'App Engagement', weight: 15, description: 'Bookings, records access' },
              { label: 'Referrals', weight: 10, description: 'New member referrals' },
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
