// Mapa de nombres de ícono (usados en app/data) a componentes.
import {
  FiCpu,
  FiMail,
  FiBarChart2,
  FiCode,
  FiUsers,
  FiMap,
  FiZap,
} from "react-icons/fi";

export const ICONS = {
  agent: FiZap,
  mail: FiMail,
  chart: FiBarChart2,
  code: FiCode,
  users: FiUsers,
  cpu: FiCpu,
  map: FiMap,
};

export const getIcon = (name) => ICONS[name] || FiCode;
