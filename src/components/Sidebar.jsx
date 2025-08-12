import { Folder, House, Settings, Users } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();
  const routes = [
    {
      navigate: "/",
      name: "Asosiy",
      icon: <House />,
    },
    {
      navigate: "/clients",
      name: "Mijozlar",
      icon: <Users />,
    },
    {
      navigate: "/report",
      name: "Hisobot",

      icon: <Folder />,
    },
    {
      navigate: "/settings",
      name: "Sozlamalar",
      icon: <Settings />,
    },
  ];
  const currentRoute = routes.find((r) => r.navigate === location.pathname);
  return (
    <div className="w-64 h-screen border-r">
      <h1 className="w-full uppercase border border-r-0 py-5 text-center font-bold text-2xl text-[#0E5FF6]">
        {currentRoute ? currentRoute.name : ""}
      </h1>
      <ul className="ml-3">
        {routes.map(({ navigate, name, icon }, i) => (
          <li key={i}>
            <NavLink
              to={navigate}
              className={({ isActive }) =>
                `flex items-center gap-2 py-2 px-3 transition-colors font-medium ${
                  isActive ? "text-[#0E5FF6]" : "text-gray-950"
                }`
              }
            >
              {icon} {name}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
