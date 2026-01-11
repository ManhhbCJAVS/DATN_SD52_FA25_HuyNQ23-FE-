import BarChartOne from "../../components/charts/bar/BarChartOne";
import ComponentCard from "../../components/common/ComponentCard";

export default function BarChart() {
  return (
    <div>
      <div className="space-y-6">
        <ComponentCard title="Bar Chart 1">
          <BarChartOne />
        </ComponentCard>
      </div>
    </div>
  );
}
