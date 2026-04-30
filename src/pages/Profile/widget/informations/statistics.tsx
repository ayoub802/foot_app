import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  YAxis,
} from "recharts";
import {
  Trophy,
  Award,
  Users,
  BarChart3,
  Clock,
  Goal,
  Handshake,
  AlertTriangle,
  ShieldOff,
  ShieldCheck,
  Crosshair,
  PercentCircle,
  Swords,
  Target,
  Zap,
  Star,
  UserMinus,
  UserCheck,
} from "lucide-react";

const statsData = [
  { title: "Matches Played", value: 18, icon: BarChart3 },
  { title: "Goals Scored", value: 12, icon: Goal },
  { title: "Assists", value: 7, icon: Handshake },
  { title: "Minutes Played", value: "1,350", icon: Clock },
  { title: "Win Rate", value: "72%", icon: PercentCircle },
  { title: "Pass Accuracy", value: "84%", icon: PercentCircle },
  { title: "Shots on Target", value: 28, icon: Crosshair },
  { title: "Tackles", value: 15, icon: Target },
  { title: "Duels Won", value: 34, icon: Swords },
];

const awards = [
  { title: "Man of the Match", count: 7, icon: Trophy },
  { title: "Man of the Month", count: 2, icon: Award },
  { title: "Team of the Week", count: 5, icon: Users },
];

const performanceData = [
  { date: "12 Dec", value: 52 },
  { date: "17 Dec", value: 88 },
  { date: "25 Dec", value: 65 },
  { date: "4 Jan", value: 70 },
  { date: "8 Jan", value: 68 },
  { date: "15 Jan", value: 50 },
  { date: "16 Feb", value: 49 },
  { date: "17 Feb", value: 95 },
  { date: "28 Feb", value: 60 },
];

const priceData = [
  { year: 2019, value: 10 },
  { year: 2020, value: 15 },
  { year: 2021, value: 28 },
  { year: 2022, value: 32 },
  { year: 2023, value: 36.2 },
  { year: 2024, value: 35 },
];

const Statistics: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Awards Section */}
      <div className="grid grid-cols-3 gap-4">
        {awards.map((award, idx) => (
          <div
            key={idx}
            className="bg-[#202021] border border-[#2c2c2c] rounded-xl p-4 flex items-center gap-3"
          >
            <award.icon className="text-yellow-400 w-6 h-6" />
            <div>
              <h4 className="text-white text-sm font-medium">{award.title}</h4>
              <p className="text-[#ccc] text-sm">{award.count} times</p>
            </div>
          </div>
        ))}
      </div>

      {/* Performance Bar Chart */}
      <div className="bg-[#202021] border border-[#2c2c2c] rounded-xl p-4">
        <h4 className="text-white text-base mb-3">Performance</h4>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={performanceData}>
            <XAxis dataKey="date" stroke="#888" />
            <Tooltip />
            <Bar dataKey="value" fill="#e9fb65" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Price Chart */}
      <div className="bg-[#202021] border border-[#2c2c2c] rounded-xl p-4">
        <h4 className="text-white text-base mb-3">Value Evolution</h4>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={priceData}>
            <XAxis dataKey="year" stroke="#888" />
            <YAxis stroke="#555" />
            <Tooltip />
            <CartesianGrid stroke="#2c2c2c" />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#e9fb65"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Core Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {statsData.map((stat, index) => (
          <div
            key={index}
            className="bg-[#202021] border border-[#2c2c2c] p-4 rounded-xl flex items-center gap-4"
          >
            <stat.icon className="text-[#e9fb65] w-6 h-6" />
            <div>
              <h4 className="text-sm text-[#9194A3]">{stat.title}</h4>
              <p className="text-white text-2xl font-semibold">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Statistics;
