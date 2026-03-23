import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const Chart = ({ data, isNegative }) => {

  const formatted = data.map((item) => ({
    time: new Date(item[0]).toLocaleDateString(),
    price: item[1]
  }));

  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={formatted}>
        <XAxis dataKey="time" hide />
        <YAxis domain={["auto", "auto"]} />
        <Tooltip />

        <Line
          type="monotone"
          dataKey="price"
          stroke={isNegative ? "#ff4d4f" : "#00ffae"}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default Chart;