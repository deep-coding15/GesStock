import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

export function Card({ title, children }) {
    return <>
        <div className="chart-wrapper" style={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            padding: "30px",
        }}>
            <div className="chart-card" style={{
                background: "white",
                borderRadius: "16px",
                boxShadow: "0 10px 25px rgba(0, 0, 0, 0.08)",
                padding: "20px 24px",
                width: "100%",

            }}>
                <h2 style={{
                    fontSize: "20px",
                    fontWeight: "600",
                    marginBottom: "16px",
                    color: "#111827"
                }}>{title}</h2>

                <div style={{ width: "100%", height: "300px" }}>
                    <ResponsiveContainer width="100%" height="100%">
                        {children}
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    </>
}