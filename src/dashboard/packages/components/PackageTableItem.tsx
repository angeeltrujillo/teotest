import { useState } from "react";
import { Package } from "wasp/entities";
import { DrawerComponent } from "../../../components/Modal/Modal";
import { PackageEditModal } from "./PackageEditModal"
import { formatMoney } from "../../../lib/money-utils";

interface PackageTableItemProps {
  package: Package
}

export const PackageTableItem = ({ package: pkg }: PackageTableItemProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <tr key={pkg.id} className="hover:bg-gray-100"> 
        <td className="w-full max-w-0 py-4 pr-3 pl-4 text-sm font-medium text-gray-900 sm:w-auto sm:max-w-none whitespace-nowrap">
          <div className="flex items-center">
            <span className="inline-flex size-11 mr-3 items-center justify-center rounded-full bg-indigo-500">
              <span className="text-xl font-medium text-white">
                {pkg.name.charAt(0).toUpperCase()}
              </span>
            </span>
            <div>
              {pkg.name}
            </div>
          </div>
        </td>
        <td className="hidden px-3 py-4 text-sm text-gray-500 lg:table-cell">
          {formatMoney(pkg.price)}
        </td>
        <td className="hidden px-3 py-4 text-sm text-gray-500 sm:table-cell">
          {pkg.numSessions}
        </td>
        <td className="py-4 pr-4 pl-3 text-right text-sm font-medium sm:pr-0">
          <a
            href="#"
            className="text-indigo-600 hover:text-indigo-900 pr-2"
            onClick={() => setOpen(true)}
          >
            Editar<span className="sr-only">, {pkg.name}</span>
          </a>
        </td>
      </tr>
      <DrawerComponent open={open} setOpen={setOpen} title="Editar paquete">
        <PackageEditModal package={pkg} setOpen={setOpen} />
      </DrawerComponent>
    </>
  );
}
