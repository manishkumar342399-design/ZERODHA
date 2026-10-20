import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const defaultOptions = {
  plugins: { legend: { position: "bottom" } },
};

export function DoughnutChart({ data, options = defaultOptions }) {
  return <Doughnut data={data} options={options} />;
}

export default DoughnutChart;
