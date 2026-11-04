import type { ReactNode } from "react";
import {
  T_LABEL,
  T_SECTION,
  T_SUB,
} from "../../domains/shared/systems/type-scale";

/**
 * Reusable flagship matrix shell (D1022 template piece).
 *
 * Renders a variant × state grid for any button family. Hover/focus/pressed
 * are live (hover the buttons); disabled/loading/selected are explicit props
 * so the matrix is verifiable in screenshots. Not one-off markup: the family
 * hub and every future family reuse this shell.
 */
export function VariantMatrix({
  title,
  description,
  columns,
  rows,
}: {
  title: string;
  description: string;
  columns: string[];
  rows: { label: string; cells: ReactNode[] }[];
}) {
  return (
    <section aria-label={title} className="flex flex-col gap-3">
      <h3 className={T_SECTION}>{title}</h3>
      <p className={T_SUB}>{description}</p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className={`${T_LABEL} p-2 text-left`}>State</th>
              {columns.map((c) => (
                <th key={c} className={`${T_LABEL} p-2 text-left`}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th className={`${T_LABEL} p-2 text-left`}>{row.label}</th>
                {columns.map((col, i) => (
                  <td key={col} className="p-2 align-middle">
                    {row.cells[i]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
