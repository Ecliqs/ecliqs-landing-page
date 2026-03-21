"use client"

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { month: "Jan", leads: 45, pipeline: 120 },
  { month: "Feb", leads: 52, pipeline: 145 },
  { month: "Mar", leads: 85, pipeline: 210 },
  { month: "Apr", leads: 110, pipeline: 280 },
  { month: "May", leads: 140, pipeline: 390 },
  { month: "Jun", leads: 195, pipeline: 520 },
  { month: "Jul", leads: 240, pipeline: 680 },
]

export function LeadGrowthChart() {
  return (
    <div className="h-[300px] w-full">
      <ChartContainer
        config={{
          leads: {
            label: "Monthly Leads",
            color: "hsl(var(--accent))",
          },
          pipeline: {
            label: "Pipeline Value ($k)",
            color: "hsl(var(--primary))",
          },
        }}
      >
        <AreaChart
          data={data}
          margin={{
            top: 10,
            right: 10,
            left: 0,
            bottom: 0,
          }}
        >
          <defs>
            <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorPipeline" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis 
            dataKey="month" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#94a3b8', fontSize: 12 }}
            dy={10}
          />
          <YAxis hide />
          <Tooltip content={<ChartTooltipContent />} />
          <Area
            type="monotone"
            dataKey="pipeline"
            stroke="hsl(var(--primary))"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorPipeline)"
          />
          <Area
            type="monotone"
            dataKey="leads"
            stroke="hsl(var(--accent))"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorLeads)"
          />
        </AreaChart>
      </ChartContainer>
    </div>
  )
}
