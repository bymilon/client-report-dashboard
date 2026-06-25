import React from "react";
import { Sidebar } from "./components/layout/Sidebar";
import { MainWorkspace } from "./components/dashboard/MainWorkspace";

export default function App() {
  return (
    <div className="flex h-screen w-full bg-dash-bg text-dash-text font-sans overflow-hidden">
      <Sidebar />
      <MainWorkspace />
    </div>
  );
}
