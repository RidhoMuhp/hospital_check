import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

const data = [
  { name: "laki-laki", value: 55 },
  { name: "Perempuan", value: 25 },
  { name: "Anak-anak", value: 15 },
  { name: "Dewasa", value: 5 },
];

const data1 = [
  { name: "Jan", value: 400 },
  { name: "Feb", value: 300 },
  { name: "Mar", value: 500 },
  { name: "Apr", value: 200 },
  { name: "May", value: 600 },
];

const COLORS = ["#3b82f6", "#22c55e", "#f97316", "#a855f7"];


export default function Dashboard() {
    return (
        <div>
            <div className=" flex items-center bg-gray-100 p-6">
                <div className="max-w-7xl mx-auto px-4 w-full">
                    

                    <div className="p-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[1, 2, 3, 4].map((item) => (
                        <div
                        key={item}
                        className="bg-white rounded-xl shadow p-6 flex flex-col hover:shadow-lg transition"
                        >
                        <h2 className="text-lg font-semibold">
                            Card {item}
                        </h2>

                        <p className="text-gray-500 text-sm mt-2 flex-grow">
                            This is a sample card description.  
                            All cards have equal height.
                        </p>

                        <button className="mt-4 text-blue-600 font-medium hover:underline">
                            Learn More →
                        </button>
                        </div>
                    ))}
                    </div>

                </div>
            </div>

            <div className="min-h-screen bg-gray-100">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left Card */}
                    <div className="bg-white rounded-xl shadow-md p-6">
                        <h2 className="text-xl font-semibold mb-2">
                            Left Card
                        </h2>
                        <p className="text-gray-600">
                            This is the left card content.  
                            You can put text, charts, forms, or anything here.
                        </p>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data1}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Line
                                type="monotone"
                                dataKey="value"
                                stroke="#3b82f6"
                                strokeWidth={2}
                                />
                            </LineChart>
                            </ResponsiveContainer>
                        </div>

                    </div>

                    {/* Right Card */}
                    <div className="bg-white rounded-xl shadow-md p-6">
                        <h2 className="text-xl font-semibold mb-2">
                            Right Card
                        </h2>
                        <p className="text-gray-600">
                            This is the right card content.  
                            Fully responsive and aligned neatly.
                        </p>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                    data={data}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={90}
                                    label
                                    >
                                    {data.map((_, index) => (
                                        <Cell
                                        key={index}
                                        fill={COLORS[index % COLORS.length]}
                                        />
                                    ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}