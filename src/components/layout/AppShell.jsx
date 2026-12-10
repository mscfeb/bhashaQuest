import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Brand from "../ui/Brand";
import BottomNav from "./BottomNav";
import { invalidateApiCache } from "../../services/api";

export default function AppShell({ children }) {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("user");
    invalidateApiCache();
    navigate("/login", { replace: true });
  }

  return (
    <div className="grid h-dvh grid-rows-[auto_minmax(0,1fr)_auto] bg-cream text-ink">
      <header className="border-b border-line bg-cream pt-[env(safe-area-inset-top)]">
        <div className="app-gutters mx-auto flex max-w-5xl items-center justify-between gap-3 py-2 sm:py-4">
          <Brand />
          <button
            type="button"
            onClick={handleLogout}
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-white transition hover:bg-sage"
            aria-label="Log out"
            title="Log out"
          >
            <LogOut size={19} />
          </button>
        </div>
      </header>
      <main
        tabIndex={0}
        className="min-w-0 overflow-y-auto overscroll-y-contain [scrollbar-gutter:stable_both-edges]"
      >
        <div className="app-gutters mx-auto w-full max-w-5xl wrap-anywhere pt-2 pb-6 sm:pb-10">
          {children}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
