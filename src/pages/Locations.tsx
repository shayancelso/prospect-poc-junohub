import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  MapPin,
  Clock,
  Users,
  Calendar,
  TrendingUp,
  Syringe,
  ChevronRight,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Progress } from '@/components/ui/progress';
import { LOCATIONS, STAFF, STAFF_WELLBEING } from '@/data/mock-data';
import { formatNumber, cn } from '@/lib/utils';

// Mock hourly data for selected location
const hourlyData = [
  { hour: '8am', booked: 3, capacity: 4 },
  { hour: '9am', booked: 4, capacity: 4 },
  { hour: '10am', booked: 4, capacity: 4 },
  { hour: '11am', booked: 3, capacity: 4 },
  { hour: '12pm', booked: 2, capacity: 4 },
  { hour: '1pm', booked: 3, capacity: 4 },
  { hour: '2pm', booked: 4, capacity: 4 },
  { hour: '3pm', booked: 4, capacity: 4 },
  { hour: '4pm', booked: 3, capacity: 4 },
  { hour: '5pm', booked: 4, capacity: 4 },
  { hour: '6pm', booked: 3, capacity: 4 },
  { hour: '7pm', booked: 2, capacity: 4 },
];

const servicesMix = [
  { name: 'Wellness Exams', value: 35, color: '#205036' },
  { name: 'Sick Visits', value: 28, color: '#14B8A6' },
  { name: 'Vaccines', value: 18, color: '#FFBE83' },
  { name: 'Dental', value: 12, color: '#8B5CF6' },
  { name: 'Surgery', value: 7, color: '#64748B' },
];

export function Locations() {
  const [selectedLocation, setSelectedLocation] = useState(LOCATIONS[0]);

  const locationStaff = STAFF.filter(
    (s) => s.primaryLocationId === selectedLocation.id
  );

  const locationWellbeing = STAFF_WELLBEING.filter((w) =>
    locationStaff.some((s) => s.id === w.staffId)
  );

  return (
    <div className="p-8 space-y-8 max-w-[1400px]">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900 tracking-tight">
          Location Analytics
        </h1>
        <p className="text-sm text-zinc-500 mt-1">
          Deep dive into per-clinic performance and operations
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Location List */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-base">All Locations</CardTitle>
          </CardHeader>
          <CardContent className="p-2">
            <div className="space-y-1">
              {LOCATIONS.map((location) => (
                <button
                  key={location.id}
                  onClick={() => setSelectedLocation(location)}
                  className={cn(
                    'w-full flex items-center justify-between p-3 rounded-xl text-left transition-all',
                    selectedLocation.id === location.id
                      ? 'bg-juno-green-light border border-juno-green/20'
                      : 'hover:bg-zinc-50'
                  )}
                >
                  <div>
                    <p
                      className={cn(
                        'font-medium text-sm',
                        selectedLocation.id === location.id
                          ? 'text-juno-green'
                          : 'text-zinc-900'
                      )}
                    >
                      {location.name}
                    </p>
                    <p className="text-xs text-zinc-500">{location.city}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={location.status} />
                    <ChevronRight
                      className={cn(
                        'w-4 h-4',
                        selectedLocation.id === location.id
                          ? 'text-juno-green'
                          : 'text-zinc-400'
                      )}
                    />
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Location Detail */}
        <div className="lg:col-span-3 space-y-6">
          {/* Location Header */}
          <motion.div
            key={selectedLocation.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-zinc-200 p-6"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="text-xl font-semibold text-zinc-900">
                    {selectedLocation.name}
                  </h2>
                  <StatusBadge status={selectedLocation.status} />
                </div>
                <div className="flex items-center gap-2 mt-2 text-sm text-zinc-500">
                  <MapPin className="w-4 h-4" />
                  <span>{selectedLocation.address}, {selectedLocation.city}</span>
                </div>
                <div className="flex items-center gap-4 mt-2 text-sm text-zinc-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {selectedLocation.operatingHours}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {selectedLocation.staffCount} staff
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-zinc-500 uppercase tracking-wider">Members</p>
                <p className="text-2xl font-bold text-zinc-900 tabular-nums">
                  {formatNumber(selectedLocation.memberCount)}
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-zinc-100">
              <div className="text-center">
                <p className="text-xs text-zinc-500">Current Wait</p>
                <p className="text-lg font-semibold text-zinc-900">
                  {selectedLocation.currentWaitTime} min
                </p>
              </div>
              <div className="text-center">
                <p className="text-xs text-zinc-500">Today's Appts</p>
                <p className="text-lg font-semibold text-zinc-900">
                  {selectedLocation.appointmentsToday}/{selectedLocation.capacityDaily}
                </p>
              </div>
              <div className="text-center">
                <p className="text-xs text-zinc-500">Walk-ins</p>
                <p className="text-lg font-semibold text-zinc-900">
                  {selectedLocation.walkIns}
                </p>
              </div>
              <div className="text-center">
                <p className="text-xs text-zinc-500">Capacity</p>
                <p
                  className={cn(
                    'text-lg font-semibold',
                    selectedLocation.appointmentsToday / selectedLocation.capacityDaily > 1
                      ? 'text-red-600'
                      : selectedLocation.appointmentsToday / selectedLocation.capacityDaily > 0.85
                      ? 'text-amber-600'
                      : 'text-juno-green'
                  )}
                >
                  {Math.round(
                    (selectedLocation.appointmentsToday / selectedLocation.capacityDaily) *
                      100
                  )}
                  %
                </p>
              </div>
            </div>
          </motion.div>

          <Tabs defaultValue="capacity">
            <TabsList>
              <TabsTrigger value="capacity">Capacity & Flow</TabsTrigger>
              <TabsTrigger value="members">Member Engagement</TabsTrigger>
              <TabsTrigger value="team">Team</TabsTrigger>
              <TabsTrigger value="financials">Financials</TabsTrigger>
            </TabsList>

            <TabsContent value="capacity">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Hourly Appointments */}
                <Card>
                  <CardHeader>
                    <CardTitle>Today's Appointment Flow</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={hourlyData}>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="#F4F4F5"
                          vertical={false}
                        />
                        <XAxis
                          dataKey="hour"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 11, fill: '#A1A1AA' }}
                        />
                        <YAxis
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12, fill: '#A1A1AA' }}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#18181B',
                            border: 'none',
                            borderRadius: '8px',
                          }}
                        />
                        <Bar
                          dataKey="booked"
                          fill="#205036"
                          radius={[4, 4, 0, 0]}
                          name="Booked"
                        />
                      </BarChart>
                    </ResponsiveContainer>
                    <div className="flex items-center justify-between mt-4 px-4 py-3 bg-zinc-50 rounded-xl">
                      <div>
                        <p className="text-xs text-zinc-500">Walk-in Ratio</p>
                        <p className="text-sm font-semibold">
                          {Math.round(
                            (selectedLocation.walkIns /
                              selectedLocation.appointmentsToday) *
                              100
                          )}
                          %
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-zinc-500">Peak Hours</p>
                        <p className="text-sm font-semibold">9-11am, 2-4pm</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Services Mix */}
                <Card>
                  <CardHeader>
                    <CardTitle>Services Mix</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-6">
                      <ResponsiveContainer width={160} height={160}>
                        <PieChart>
                          <Pie
                            data={servicesMix}
                            cx="50%"
                            cy="50%"
                            innerRadius={50}
                            outerRadius={75}
                            paddingAngle={3}
                            dataKey="value"
                          >
                            {servicesMix.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="flex-1 space-y-2">
                        {servicesMix.map((service) => (
                          <div
                            key={service.name}
                            className="flex items-center justify-between"
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: service.color }}
                              />
                              <span className="text-sm text-zinc-700">
                                {service.name}
                              </span>
                            </div>
                            <span className="text-sm font-medium tabular-nums">
                              {service.value}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="members">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Member Engagement Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { label: 'Highly Engaged', pct: 45, color: 'bg-juno-green' },
                        { label: 'Active', pct: 32, color: 'bg-teal-500' },
                        { label: 'At Risk', pct: 15, color: 'bg-amber-500' },
                        { label: 'Churned', pct: 8, color: 'bg-red-500' },
                      ].map((segment) => (
                        <div key={segment.label}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm text-zinc-700">{segment.label}</span>
                            <span className="text-sm font-medium tabular-nums">
                              {segment.pct}%
                            </span>
                          </div>
                          <Progress
                            value={segment.pct}
                            className="h-2"
                            indicatorClassName={segment.color}
                          />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Syringe className="w-4 h-4 text-amber-500" />
                      Preventive Care Gaps
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { issue: 'Overdue vaccines', count: 42, severity: 'high' },
                        { issue: 'Missed wellness exam', count: 28, severity: 'medium' },
                        { issue: 'Dental cleaning due', count: 35, severity: 'low' },
                      ].map((gap) => (
                        <div
                          key={gap.issue}
                          className={cn(
                            'flex items-center justify-between p-3 rounded-xl border',
                            gap.severity === 'high'
                              ? 'bg-red-50 border-red-200'
                              : gap.severity === 'medium'
                              ? 'bg-amber-50 border-amber-200'
                              : 'bg-zinc-50 border-zinc-200'
                          )}
                        >
                          <span className="text-sm text-zinc-800">{gap.issue}</span>
                          <Badge
                            variant={
                              gap.severity === 'high'
                                ? 'danger'
                                : gap.severity === 'medium'
                                ? 'warning'
                                : 'default'
                            }
                          >
                            {gap.count} pets
                          </Badge>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full mt-4">
                      View All Gaps
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="team">
              <Card>
                <CardHeader>
                  <CardTitle>Team at {selectedLocation.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-zinc-100">
                          <th className="text-left py-3 px-4 text-xs font-medium text-zinc-500 uppercase">
                            Name
                          </th>
                          <th className="text-left py-3 px-4 text-xs font-medium text-zinc-500 uppercase">
                            Role
                          </th>
                          <th className="text-center py-3 px-4 text-xs font-medium text-zinc-500 uppercase">
                            Appts (7d)
                          </th>
                          <th className="text-center py-3 px-4 text-xs font-medium text-zinc-500 uppercase">
                            Job Love
                          </th>
                          <th className="text-center py-3 px-4 text-xs font-medium text-zinc-500 uppercase">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {locationStaff.map((staff) => {
                          const wellbeing = locationWellbeing.find(
                            (w) => w.staffId === staff.id
                          );
                          return (
                            <tr
                              key={staff.id}
                              className="border-b border-zinc-50 hover:bg-zinc-50/50"
                            >
                              <td className="py-3 px-4 font-medium text-zinc-900">
                                {staff.name}
                              </td>
                              <td className="py-3 px-4 text-zinc-700 capitalize">
                                {staff.role.replace('_', ' ')}
                              </td>
                              <td className="py-3 px-4 text-center tabular-nums">
                                {wellbeing?.appointmentsCount || '-'}
                              </td>
                              <td className="py-3 px-4 text-center tabular-nums">
                                {wellbeing?.jobLoveScore || '-'}
                              </td>
                              <td className="py-3 px-4 text-center">
                                {wellbeing && (
                                  <StatusBadge status={wellbeing.burnoutRisk} />
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="financials">
              <div className="grid md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Monthly Revenue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold text-zinc-900">$142,500</p>
                    <p className="text-sm text-emerald-600 flex items-center gap-1 mt-1">
                      <TrendingUp className="w-4 h-4" />
                      +8.2% vs last month
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Avg Revenue/Member</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold text-zinc-900">$155</p>
                    <p className="text-sm text-zinc-500 mt-1">
                      Annual (incl. membership)
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Membership Revenue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold text-zinc-900">
                      ${formatNumber(selectedLocation.memberCount * 149)}
                    </p>
                    <p className="text-sm text-zinc-500 mt-1">
                      {selectedLocation.memberCount} members × $149/yr
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
