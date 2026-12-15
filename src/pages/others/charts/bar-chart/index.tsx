import { ComponentCard } from "@/components/shared/component-card";
import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { PageMeta } from "@/components/shared/page-meta";
import BarChartOne from "./components/one";

export default function BarChartPage() {
  return (
    <div>
      <PageMeta
        title="React.js Chart Dashboard | Nimbus Admin"
        description="This is React.js Chart Dashboard page for Nimbus Admin"
      />
      <PageBreadcrumb pageTitle="Bar Chart" />
      <div className="space-y-6 overflow-x-hidden">
        <ComponentCard title="Bar Chart 1">
          <BarChartOne />
        </ComponentCard>
      </div>
    </div>
  );
}
