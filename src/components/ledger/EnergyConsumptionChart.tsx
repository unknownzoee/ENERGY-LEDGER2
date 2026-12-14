
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card } from "@/components/ui/card";
import { EmptyState } from "./common";

type Point = {
  label?: string;
  period?: string;
  kwh: number;
};

const tooltipStyle = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: 8,
  fontSize: 12,
};

export function EnergyConsumptionChart({
  data,
  title,
  type = "line",
}: {
  data: Point[];
  title: string;
  type?: "line" | "bar";
}) {
  const chartData = data.map((point) => ({
    ...point,
    label: point.label ?? point.period ?? "",
  }));

  return (
    <Card className="p-5">
      <p className="mb-4 text-sm font-medium">{title}</p>

      {chartData.length === 0 ? (
        <EmptyState title="Belum ada data grafik" />
      ) : (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {type === "line" ? (
              <AreaChart
                data={chartData}
                margin={{ left: -16, right: 8, top: 4 }}
              >
                <defs>
                  <linearGradient
                    id="kwhFill"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="var(--chart-1)"
                      stopOpacity={0.35}
                    />
                    <stop
                      offset="100%"
                      stopColor="var(--chart-1)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  stroke="var(--border)"
                  vertical={false}
                />

                <XAxis
                  dataKey="label"
                  tick={{
                    fontSize: 11,
                    fill: "var(--muted-foreground)",
                  }}
                  tickLine={false}
                  axisLine={false}
                  interval="preserveStartEnd"
                />

                <YAxis
                  tick={{
                    fontSize: 11,
                    fill: "var(--muted-foreground)",
                  }}
                  tickLine={false}
                  axisLine={false}
                />

                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value: number) => [
                    `${value} kWh`,
                    "Konsumsi",
                  ]}
                />

                <Area
                  type="monotone"
                  dataKey="kwh"
                  stroke="var(--chart-1)"
                  strokeWidth={2}
                  fill="url(#kwhFill)"
                />
              </AreaChart>
            ) : (
              <BarChart
                data={chartData}
                margin={{ left: -16, right: 8, top: 4 }}
              >
                <CartesianGrid
                  stroke="var(--border)"
                  vertical={false}
                />

                <XAxis
                  dataKey="label"
                  tick={{
                    fontSize: 11,
                    fill: "var(--muted-foreground)",
                  }}
                  tickLine={false}
                  axisLine={false}
                  interval="preserveStartEnd"
                />

                <YAxis
                  tick={{
                    fontSize: 11,
                    fill: "var(--muted-foreground)",
                  }}
                  tickLine={false}
                  axisLine={false}
                />

                <Tooltip
                  contentStyle={tooltipStyle}
                  cursor={{ fill: "var(--muted)" }}
                  formatter={(value: number) => [
                    `${value} kWh`,
                    "Konsumsi",
                  ]}
                />

                <Bar
                  dataKey="kwh"
                  fill="var(--chart-2)"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}
