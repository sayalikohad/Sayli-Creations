import { Outlet } from "react-router-dom";
import InnerHeader from "../components/InnerHeader";

export default function InnerLayout() {
  return (
    <div className="inner-page-layout">

      <InnerHeader />

      <Outlet />

    </div>
  );
}