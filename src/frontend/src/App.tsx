import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Toaster } from "@/components/ui/sonner";
import { SearchProvider, useSearch } from "@/context/SearchContext";
import { HomePage } from "@/pages/HomePage";
import { WatchPage } from "@/pages/WatchPage";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

// ---- Root layout ----
function RootLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { searchQuery, setSearchQuery } = useSearch();

  return (
    <div className="min-h-screen bg-sv-bg1 font-inter">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onToggleSidebar={() => setSidebarOpen((p) => !p)}
        sidebarOpen={sidebarOpen}
      />

      <div className="flex pt-14">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block fixed left-0 top-14 bottom-0 w-56 bg-sidebar border-r border-border overflow-y-auto z-30">
          <Sidebar />
        </aside>

        {/* Mobile sidebar overlay */}
        <AnimatePresence>
          {sidebarOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 z-30 lg:hidden"
                onClick={() => setSidebarOpen(false)}
              />
              <motion.aside
                initial={{ x: -224 }}
                animate={{ x: 0 }}
                exit={{ x: -224 }}
                transition={{ type: "spring", stiffness: 320, damping: 30 }}
                className="fixed left-0 top-14 bottom-0 w-56 bg-sidebar border-r border-border z-40 lg:hidden overflow-y-auto"
              >
                <Sidebar onClose={() => setSidebarOpen(false)} />
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main content */}
        <main className="flex-1 lg:ml-56 min-w-0 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <footer className="lg:ml-56 border-t border-border px-6 py-4 flex flex-wrap gap-4 items-center justify-between text-xs text-sv-muted">
        <div className="flex gap-4 flex-wrap">
          {[
            "About",
            "Press",
            "Copyright",
            "Privacy",
            "Terms",
            "Advertising",
          ].map((link) => (
            <span
              key={link}
              className="hover:text-sv-gold transition-colors cursor-pointer"
            >
              {link}
            </span>
          ))}
        </div>
        <p>
          &copy; {new Date().getFullYear()}. Built with{" "}
          <span className="text-sv-gold">&hearts;</span> using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            className="hover:text-sv-gold transition-colors"
            target="_blank"
            rel="noreferrer"
          >
            caffeine.ai
          </a>
        </p>
      </footer>

      <Toaster richColors position="bottom-right" />
    </div>
  );
}

// ---- Page components that consume context ----
function HomeRouteComponent() {
  const { searchQuery } = useSearch();
  return <HomePage searchQuery={searchQuery} />;
}

// ---- Routes ----
const rootRoute = createRootRoute({ component: RootLayout });

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomeRouteComponent,
});

const watchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/watch/$id",
  component: WatchPage,
});

const routeTree = rootRoute.addChildren([homeRoute, watchRoute]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <SearchProvider>
      <RouterProvider router={router} />
    </SearchProvider>
  );
}
