'use client';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart";

const chartData = [
    { day: "Mon", dry: 4000, wet: 2400, hazardous: 240 },
    { day: "Tue", dry: 3000, wet: 1398, hazardous: 221 },
    { day: "Wed", dry: 2000, wet: 9800, hazardous: 229 },
    { day: "Thu", dry: 2780, wet: 3908, hazardous: 200 },
    { day: "Fri", dry: 1890, wet: 4800, hazardous: 218 },
    { day: "Sat", dry: 2390, wet: 3800, hazardous: 250 },
    { day: "Sun", dry: 3490, wet: 4300, hazardous: 210 },
]

const chartConfig = {
    dry: { label: "Dry Waste", color: "hsl(var(--chart-2))" },
    wet: { label: "Wet Waste", color: "hsl(var(--chart-1))" },
    hazardous: { label: "Hazardous", color: "hsl(var(--chart-5))" },
}

export default function AnalyticsPage() {
    return (
      <div className="grid gap-6">
        <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
        <Card>
          <CardHeader>
            <CardTitle>Weekly Waste Collection</CardTitle>
            <CardDescription>Total waste collected by type (in kg) over the last week.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="min-h-[400px] w-full">
              <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="day"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <YAxis />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent />}
                />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="wet" fill="var(--color-wet)" radius={4} />
                <Bar dataKey="dry" fill="var(--color-dry)" radius={4} />
                <Bar dataKey="hazardous" fill="var(--color-hazardous)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    )
}
