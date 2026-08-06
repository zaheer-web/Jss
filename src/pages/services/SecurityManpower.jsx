import { useEffect } from "react";
import ServiceDetail from "../../components/sections/ServiceDetail.jsx";
import { SERVICE_DETAILS } from "../../data/services.js";
export default function SecurityManpower() {
  useEffect(() => { document.title = "Security & Manpower Services — JSS"; }, []);
  return <ServiceDetail data={SERVICE_DETAILS["security-manpower"]} slug="security-manpower" />;
}