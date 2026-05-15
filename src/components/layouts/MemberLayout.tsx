import { Outlet } from "react-router-dom";
import AppHeader from "@/components/feature/AppHeader";
import MemberErrorBoundary from "@/components/MemberErrorBoundary";

export default function MemberLayout() {
  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <MemberErrorBoundary>
        <Outlet />
      </MemberErrorBoundary>
    </div>
  );
}