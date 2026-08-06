import { useEffect } from "react";
import ServiceDetail from "../../components/sections/ServiceDetail.jsx";
import { SERVICE_DETAILS } from "../../data/services.js";
export default function MedicalEquipment() {
  useEffect(() => { document.title = "Medical Equipment & Furniture — JSS"; }, []);
  return <ServiceDetail data={SERVICE_DETAILS["medical-equipment"]} slug="medical-equipment" />;
}