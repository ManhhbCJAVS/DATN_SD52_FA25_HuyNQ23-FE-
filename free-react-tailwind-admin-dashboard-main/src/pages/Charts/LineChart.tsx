import LineChartOne from "../../components/charts/line/LineChartOne";
import ComponentCard from "../../components/common/ComponentCard";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";

export default function LineChart() {
  return (
    <>
      <PageBreadcrumb
        pageTitle="Danh sách sản phẩm"
        items={[
          { label: "Quản lý sản phẩm", path: "/products" },
          { label: "Danh sách sản phẩm", path: undefined } // Trang hiện tại
        ]}
      />
      <div className="space-y-6">
        <ComponentCard title="Line Chart 1">
          <LineChartOne />
        </ComponentCard>
      </div>
    </>
  );
}
