import PageHeader from "@/components/page-header";
import { HeroPattern } from "../components/hero-pattern";
import DashboardHeader from "../components/dashboard-header";
import TextInputPanel from "../components/text-input-panel";
import QuickActionsPanel from "../components/quick-actions-panel";

const DashboardView = () => {
  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <PageHeader title="Home" className="lg:hidden" />
      <HeroPattern />


      <div className="relative space-y-8 p-4 lg:p-16">
        <DashboardHeader />
        <TextInputPanel />
        <QuickActionsPanel />
      </div>
    </div>
  );
};

export default DashboardView;
