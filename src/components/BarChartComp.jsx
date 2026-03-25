import {
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const salesData = [
  {
    name: "Jan",
    revenue: 4000,
    profit: 2400,
  },
  {
    name: "Feb",
    revenue: 3000,
    profit: 2210,
  },
  {
    name: "Mar",
    revenue: 2000,
    profit: 2295,
  },
  {
    name: "Apr",
    revenue: 2780,
    profit: 2000,
  },
  {
    name: "May",
    revenue: 1890,
    profit: 2181,
  },
  {
    name: "Jun",
    revenue: 2390,
    profit: 2500,
  },
];

const BarChartComp = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        width={500}
        height={300}
        data={salesData}
        margin={{ right: 30 }}
      >
        <YAxis />
        <XAxis dataKey="name" />
        <CartesianGrid strokeDasharray="3 3" />
        <Tooltip content={<CustomTooltip />} />
        <Legend />
        <Bar dataKey="revenue" fill="#2563eb" />
        <Bar dataKey="profit" fill="#8b5cf6" />
      </BarChart>
    </ResponsiveContainer>
  );
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-4 bg-slate-900 flex flex-col gap-4 rounded-md">
        <p className="text-medium text-lg">{label}</p>
        <p className="text-sm text-blue-400">
          Revenue:
          <spam className="ml-2">${payload[0].value}</spam>
        </p>
        <p className="text-sm text-indigo-400">
          Profit:
          <spam className="ml-2">${payload[1].value}</spam>
        </p>
      </div>
    );
  }
};

export default BarChartComp;
