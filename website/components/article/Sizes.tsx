import { getUi } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { IPHONES } from "@/lib/iphones";

export default function Sizes({ locale }: { locale: Locale }) {
  const { sizes } = getUi(locale);
  return (
    <div className="table" tabIndex={0} role="region" aria-label={sizes.pixels}>
      <table>
        <thead>
          <tr>
            <th scope="col">{sizes.model}</th>
            <th scope="col">{sizes.pixels}</th>
          </tr>
        </thead>
        <tbody>
          {IPHONES.map((size) => (
            <tr key={size.width}>
              <th scope="row">{size.duo ? sizes[size.duo] : size.models.join(", ")}</th>
              <td className="whitespace-nowrap">
                {size.width} × {size.height}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
