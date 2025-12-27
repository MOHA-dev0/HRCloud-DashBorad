import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { monthlyHiringData } from '@/lib/mock-data';

export function HiringTrendChart() {
  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={monthlyHiringData}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorHires" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(172, 66%, 50%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(172, 66%, 50%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorDepartures" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(0, 84%, 60%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(0, 84%, 60%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
            axisLine={{ stroke: 'hsl(var(--border))' }}
          />
          <YAxis
            tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
            axisLine={{ stroke: 'hsl(var(--border))' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            }}
            labelStyle={{ color: 'hsl(var(--foreground))', fontWeight: 600 }}
          />
          <Legend
            wrapperStyle={{ paddingTop: '20px' }}
            formatter={(value) => (
              <span style={{ color: 'hsl(var(--muted-foreground))' }}>{value}</span>
            )}
          />
          <Area
            type="monotone"
            dataKey="hires"
            name="New Hires"
            stroke="hsl(172, 66%, 50%)"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorHires)"
          />
          <Area
            type="monotone"
            dataKey="departures"
            name="Departures"
            stroke="hsl(0, 84%, 60%)"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorDepartures)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
