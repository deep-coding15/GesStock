import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

export function BarChartCard({ data }) {
    return <>
        <BarChart data={data} layout="vertical"
            margin={{ top: 10, right: 20, left: 40, bottom: 10 }}
        >
            <CartesianGrid strokeDasharray="3 3"
                horizontal={false} />
            <XAxis type="number" />
            <YAxis dataKey="name"
                type="category"
                width={160} />
            <Tooltip />

            <Bar
                dataKey="value"
                fill="#2563eb"
                radius={[0, 6, 6, 0]}
                barSize={28}
            />
        </BarChart>
    </>
}