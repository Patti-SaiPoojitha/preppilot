import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import { History, LayoutDashboard, LogOut, Mic, Settings } from "lucide-react";
import Brand from "./Brand";
import AccountDialog, { type User } from "./AccountDialog";
import { getUser, logout } from "../hooks/useAuth";

const LINKS = [
  { to: "/dashboard", label: "Home", icon: LayoutDashboard },
  { to: "/interview/setup", label: "Practise", icon: Mic },
  { to: "/history", label: "History", icon: History },
];

/** Signed-in layout: side rail on desktop, bottom tabs on phones. */
export default function AppShell({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    getUser().then(setUser).catch(() => setUser(null));
  }, []);

  return (
    <div className="shell">
      <aside className="rail">
        <Link to="/dashboard"><Brand /></Link>
        <nav>
          {LINKS.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end>
              <Icon size={20} /> <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="rail-user">
          <button onClick={() => setOpen(true)}>
            <i>{user?.name?.[0]?.toUpperCase() ?? "?"}</i>
            <span>{user?.name ?? "Account"}</span>
            <Settings size={16} />
          </button>
          <button onClick={logout}><LogOut size={18} /> <span>Log out</span></button>
        </div>
      </aside>
      <main className="content">{children}</main>
      {open && user && (
        <AccountDialog user={user} onClose={() => setOpen(false)} onRenamed={(name) => setUser({ ...user, name })} />
      )}
    </div>
  );
}
