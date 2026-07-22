"use client";

import { useState, useMemo } from "react";
import Sidebar, { AdminView } from "@/components/admin/Sidebar";
import ProjectsTable from "@/components/admin/ProjectsTable";
import DevAppsTable from "@/components/admin/DevAppsTable";
import { projects, devApplications } from "@/lib/mockData";

const viewMeta: Record<AdminView, { title: string; description: string }> = {
  active: {
    title: "المشاريع النشطة",
    description: "المشاريع الممولة أو قيد التنفيذ أو قيد التسليم.",
  },
  pending: {
    title: "بانتظار تحديد النطاق",
    description: "طلبات جديدة بانتظار وثيقة نطاق ثابتة.",
  },
  dev: {
    title: "طلبات المطورين",
    description: "متقدمون بانتظار الفحص أو الموافقة.",
  },
};

export default function AdminPage() {
  const [view, setView] = useState<AdminView>("active");

  const activeProjects = useMemo(
    () => projects.filter((p) => p.status !== "بانتظار تحديد النطاق"),
    []
  );
  const pendingProjects = useMemo(
    () => projects.filter((p) => p.status === "بانتظار تحديد النطاق"),
    []
  );

  const counts = {
    active: activeProjects.length,
    pending: pendingProjects.length,
    dev: devApplications.length,
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas md:flex-row">
      <Sidebar active={view} onChange={setView} counts={counts} />

      <main className="flex-1 px-6 py-8 md:px-10 md:py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-ink">
            {viewMeta[view].title}
          </h1>
          <p className="mt-1 text-sm text-ink-600">
            {viewMeta[view].description}
          </p>
        </div>

        {view === "active" && <ProjectsTable projects={activeProjects} />}
        {view === "pending" && <ProjectsTable projects={pendingProjects} />}
        {view === "dev" && <DevAppsTable apps={devApplications} />}
      </main>
    </div>
  );
}
