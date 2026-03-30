import { cn } from "@/lib/utils";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { Bell, Bookmark, Home, TrendingUp } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", icon: Home, path: "/" },
  { label: "Trending", icon: TrendingUp, path: "/?category=Trending" },
  { label: "Subscriptions", icon: Bell, path: "/?category=Subscriptions" },
  { label: "Library", icon: Bookmark, path: "/?category=Library" },
];

interface SidebarProps {
  collapsed?: boolean;
  onClose?: () => void;
}

export function Sidebar({ collapsed = false, onClose }: SidebarProps) {
  const navigate = useNavigate();
  const router = useRouterState();
  const pathname = router.location.pathname;

  const handleNav = (path: string) => {
    navigate({ to: path.split("?")[0] });
    onClose?.();
  };

  return (
    <nav
      className={cn(
        "flex flex-col gap-1 py-4 px-2 h-full",
        collapsed ? "items-center" : "w-56",
      )}
      data-ocid="sidebar.panel"
    >
      {NAV_ITEMS.map((item) => {
        const isActive =
          (pathname === "/" && item.path === "/") ||
          (item.path !== "/" && pathname.startsWith(item.path.split("?")[0]));
        return (
          <button
            type="button"
            key={item.label}
            onClick={() => handleNav(item.path)}
            data-ocid={`sidebar.${item.label.toLowerCase()}.link`}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 w-full text-left group",
              isActive
                ? "text-sv-gold bg-sv-bg3 border-l-2 border-sv-gold"
                : "text-sv-muted hover:text-sv-text hover:bg-sv-bg3",
            )}
          >
            <item.icon
              size={18}
              className={cn(
                "flex-shrink-0 transition-colors duration-150",
                isActive ? "text-sv-gold" : "group-hover:text-sv-gold",
              )}
            />
            {!collapsed && <span>{item.label}</span>}
          </button>
        );
      })}
    </nav>
  );
}
