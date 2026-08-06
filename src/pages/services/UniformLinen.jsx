import { useEffect } from "react";
import ServiceDetail from "../../components/sections/ServiceDetail.jsx";
import { SERVICE_DETAILS } from "../../data/services.js";
export default function UniformLinen() {
  useEffect(() => { document.title = "Uniform & Linen Services — JSS"; }, []);
  return <ServiceDetail data={SERVICE_DETAILS["uniform-linen"]} slug="uniform-linen" />;
}