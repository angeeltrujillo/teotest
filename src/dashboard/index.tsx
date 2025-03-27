import { useState } from "react";
import {
  BanknotesIcon,
  CalendarIcon,
  FolderIcon,
  HomeIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import { DashboardLayout } from "./layout";
import { Navigation } from "./layout";

const navigation: Navigation[] = [
  { name: "Dashboard", to: "/dashboard", icon: HomeIcon, current: true },
  { name: "Pacientes", to: "/dashboard/patients", icon: UsersIcon, current: false },
  { name: "Paquetes", to: "/dashboard/packages", icon: FolderIcon, current: false },
  { name: "Asistencias", to: "/dashboard/attendance", icon: CalendarIcon, current: false },
  { name: "Pagos", to: "/dashboard/payments", icon: BanknotesIcon, current: false },
];

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

type DashboardPageProps = {
};

export function DashboardPage({}: DashboardPageProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <DashboardLayout navigation={navigation}>
        <div>
            Hola
        </div>
    </DashboardLayout>
    </>
  );
}
