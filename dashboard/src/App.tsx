import React, { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { OverviewPage } from "./pages/OverviewPage";
import { UploadsPage } from "./pages/UploadsPage";
import { BillingPage } from "./pages/BillingPage";
import { SettingsPage } from "./pages/SettingsPage";

export default function App() {
  const [activeMenuItem, setActiveMenuItem] = useState("overview");

  // Page configurations
  const pageConfig = {
    overview: {
      title: "Overview",
      subtitle: "Your data platform dashboard at a glance",
      component: OverviewPage,
    },
    uploads: {
      title: "Data Uploads",
      subtitle: "Ingest your data in seconds — no technical knowledge needed",
      component: UploadsPage,
    },
    billing: {
      title: "Billing Overview",
      subtitle: "Subscription status, invoices, and payment history",
      component: BillingPage,
    },
    settings: {
      title: "Settings",
      subtitle: "Manage your account, data, and notifications",
      component: SettingsPage,
    },
  };

  const currentPage = pageConfig[activeMenuItem as keyof typeof pageConfig] || pageConfig.overview;
  const CurrentPageComponent = currentPage.component;

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Radial Gradient Background */}
      <div className="fixed inset-0 bg-gradient-radial from-[#0A0D3B] via-[#010617] to-[#0A0D3B] -z-10"></div>

      {/* Sidebar */}
      <Sidebar activeItem={activeMenuItem} onItemClick={setActiveMenuItem} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header
          title={currentPage.title}
          subtitle={currentPage.subtitle}
          userAvatarUrl="https://images.unsplash.com/photo-1701463387028-3947648f1337?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMGF2YXRhcnxlbnwxfHx8fDE3NjQwMTAxMTN8MA&ixlib=rb-4.1.0&q=80&w=1080"
        />

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto">
          <CurrentPageComponent />
        </div>
      </div>
    </div>
  );
}