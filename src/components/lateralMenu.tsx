import DashboardCustomizeOutlinedIcon from "@mui/icons-material/DashboardCustomizeOutlined";
import InsightsOutlinedIcon from "@mui/icons-material/InsightsOutlined";
import { useCallback } from "react";
import { useNavigate } from "react-router";
import { uploadFilesRoute } from "../routes";

export default function LateralMenu() {
  const navigate = useNavigate();
  const iconsStyles = "w-5 h-5 text-slate-500 group-hover:text-blue-500";

  const menuTitles = [
    {
      text: "Dashboard",
      role: ["admin"],
      redirect: "",
      icon: <DashboardCustomizeOutlinedIcon className={iconsStyles} />,
    },
    {
      text: "Statistics",
      role: ["admin", "seller"],
      redirect: uploadFilesRoute,
      icon: <InsightsOutlinedIcon className={iconsStyles} />,
    },
  ];

  const handleRedirect = (route: string) => {
    navigate(route);
  };


  const renderMenuIcons = useCallback(() => {
    return menuTitles.map((elem, i) => {
     return (
          <div
            key={i}
            onClick={() => handleRedirect(elem.redirect)}
            className="w-full pl-8 flex cursor-pointer hover:bg-slate-100 py-2 items-center group hover:text-blue-500"
          >
            <span className="text-slate-500 group-hover:text-blue-500">
              {elem.icon}
            </span>
            <p className="text-slate-500 ml-2 group-hover:text-blue-500">
              {elem.text}
            </p>
          </div>
        );
    });
  }, []);

  return (
    <div className="h-full w-[180px] bg-white border-r border-r-gray-200">
      <div className="flex flex-col justify-between h-full py-10">
        <div className="flex text-[14px] flex-col items-start justify-start">
          {renderMenuIcons()}
        </div>
      </div>
    </div>
  );
}
