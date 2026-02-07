import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

export function LineChartCard({ data, dataKeyX, dataKeyY }) {
    return <>
        <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={dataKeyX} />
            <YAxis />
            <Tooltip />
            <Line
                type="monotone"
                dataKey={dataKeyY}
                stroke="#2563eb"
                strokeWidth={3}
                dot={{ r: 5 }}
            />
        </LineChart>
    </>
}