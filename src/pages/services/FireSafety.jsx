import { useEffect } from "react";
import ServiceDetail from "../../components/sections/ServiceDetail.jsx";
import { SERVICE_DETAILS } from "../../data/services.js";
export default function FireSafety() {
  useEffect(() => { document.title = "Fire Safety Solutions — JSS"; }, []);
  return <ServiceDetail data={SERVICE_DETAILS["fire-safety"]} slug="fire-safety" />;
}