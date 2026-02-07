import { BlockRight } from "../../components/BlockRight";
import { ArrowUpward, ArrowDownward, TrendingUpOutlined } from '@mui/icons-material'; // Exemple d'icônes
import { InfoCard } from "../../../shared/components/InfoCard";
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { BarChartCard } from "../../components/BarChartCard";
import { LineChartCard } from "../../components/LineChartCard";
import { Card } from "../../components/Card";

export function AdminDashboard({ active }) {
    const item = {
        title: "Tableau de board",
        description: "Vue d'ensemble de vos activités",
    };
    return (
        <BlockRight
            title={item.title}
            description={item.description}
            valueCard={<DashboardCard />}
            active={active} />
    );
}

function DashboardCard() {
    return (
        <>
            <div className="justify-center w-full">
                <div style={{ display: "flex", gap: "20px" }} className="justify-center">
                    <InfoCard title="Total des ventes" value="8 249,81 €" icon={TrendingUpOutlined} trend="up" />
                    <InfoCard title="Total des ventes" value="8 249,81 €" icon={TrendingUpOutlined} trend="up" />
                    <InfoCard title="Total des ventes" value="8 249,81 €" icon={TrendingUpOutlined} trend="up" />
                    <InfoCard title="Total des ventes" value="8 249,81 €" icon={TrendingUpOutlined} trend="up" />
                </div>
                <div style={{ display: "flex", gap: "20px", width: "100%" }}>
                    <SalesChartCardLine title="Évolution des ventes (7 derniers jours)" />
                    <TopProductsChart title="Produits les plfus vendus" />
                </div>
                <QuickActions />
            </div>
        </>
    );
}

function SalesChartCardLine({ title }) {
    const data = [
        { day: "28 Jan", sales: 1300 },
        { day: "29 Jan", sales: 900 },
        { day: "30 Jan", sales: 1400 },
        { day: "31 Jan", sales: 400 },
        { day: "01 Fév", sales: 1600 },
        { day: "02 Fév", sales: 1800 },
        { day: "03 Fév", sales: 5000 },
    ];
    return (
        <Card title={title}>
            <LineChartCard data={data} dataKeyX={"day"} dataKeyY={"sales"} />
        </Card>
    );
}

function TopProductsChart({ title }) {
    const products = [
        { name: "Ordinateur Dell XPS 15", value: 3 },
        { name: "Écran LG UltraWide 34\"", value: 3 },
        { name: "Casque Sony WH-1000XM5", value: 3 },
        { name: "Souris Logitech MX Master", value: 2 },
        { name: "Hub USB-C Anker", value: 1 },
    ];

    const sortedProducts = [...products].sort(
        (a, b) => b.value - a.value
    );

    return <>
        <Card title={title}>
            <BarChartCard data={sortedProducts} />
        </Card>

    </>

}

function ButtonCard({ title, description, children }) {
    return (
        <button
            type="button"
            className="flex items-center gap-4 border bg-white rounded-xl p-4 cursor-pointer transition-all duration-200 hover:border-gray-300 hover:shadow-md hover:-translate-y-0.5 text-left">
            {children}
            <div>
                <p className="font-semibold text-gray-900">{title}</p>
                <p className="text-sm text-gray-500">{description}</p>
            </div>
        </button>
    );
}
function QuickActions() {
    return (
        <div className="flex justify-center w-full">
            <div className="w-full m-2.5 bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Actions rapides</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <ButtonCard title={"Créer une vente"} description={"Nouvelle transaction"}>
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-100 text-blue-600 text-xl">🛒</div>
                    </ButtonCard>
                    <ButtonCard title={"Gérer le stock"} description={"Inventaire produits"}>
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-green-100 text-green-600 text-xl">📦</div>
                    </ButtonCard>
                    <ButtonCard title={"Alertes stock"} description={"Produits à réapprovisionner"}>
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-yellow-100 text-yellow-600 text-xl">⚠️</div>
                    </ButtonCard>
                    {/* <div className="flex items-center gap-4 border border-gray-200 rounded-xl p-4 cursor-pointer transition hover:shadow-md hover:-translate-y-0.5">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-100 text-blue-600 text-xl">🛒</div>
                        <div>
                            <p className="font-semibold text-gray-900">Créer une vente</p>
                            <p className="text-sm text-gray-500">Nouvelle transaction</p>
                        </div>
                    </div> */}

                    {/* <div className="flex items-center gap-4 border border-gray-200 rounded-xl p-4 cursor-pointer transition hover:shadow-md hover:-translate-y-0.5">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-green-100 text-green-600 text-xl">📦</div>
                        <div>
                            <p className="font-semibold text-gray-900">Gérer le stock</p>
                            <p className="text-sm text-gray-500">Inventaire produits</p>
                        </div>
                    </div> */}

                    {/* <div className="flex items-center gap-4 border border-gray-200 rounded-xl p-4 cursor-pointer transition hover:shadow-md hover:-translate-y-0.5">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-yellow-100 text-yellow-600 text-xl">⚠️</div>
                        <div>
                            <p className="font-semibold text-gray-900">Alertes stock</p>
                            <p className="text-sm text-gray-500">Produits à réapprovisionner</p>
                        </div>
                    </div> */}
                </div>
            </div>
        </div>
    );
}
