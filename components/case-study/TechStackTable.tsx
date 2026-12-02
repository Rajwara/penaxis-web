import { techItem } from "@/lib/techLogos";

// Case-study tech stack as a table: one row per group (Core Stack,
// Integrations…), tools with a logo as logo tiles, the rest as text chips.
// `label` is the table's accessible name (translated by the caller on /ar).
// `display` (optional, per group) is the translated items string: logos are
// still found from the English names, and each piece shows its translation
// when both strings split into the same number of pieces.
export default function TechStackTable({ groups, label = "Tech stack" }: { groups: { label: string; items: string; display?: string }[]; label?: string }) {
  return (
    <div className="csx-tech pd-reveal" role="table" aria-label={label}>
      {groups.map((g) => {
        const sep = g.items.includes(" · ") ? " · " : ",";
        const en = g.items.split(sep);
        const shown = g.display ? g.display.split(sep) : en;
        const same = shown.length === en.length;
        const items = en
          .map((s, k) => ({ ...techItem(s.trim()), shown: (same ? shown[k] : s).trim() }))
          .filter((i) => i.name);
        const withLogo = items.filter((i) => i.logos.length);
        const text = items.filter((i) => !i.logos.length);
        return (
          <div key={g.label} className="csx-tech-row" role="row">
            <div className="csx-tech-label" role="rowheader">{g.label}</div>
            <div className="csx-tech-cell" role="cell">
              {withLogo.length > 0 && (
                <ul className="csx-tech-logos">
                  {withLogo.map((i) => (
                    <li key={i.name} className="csx-tech-tile" title={i.shown}>
                      <span className="csx-tech-imgs">
                        {i.logos.map((src) => (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img key={src} src={src} alt="" loading="lazy" />
                        ))}
                      </span>
                      <span className="csx-tech-name">{i.shown}</span>
                    </li>
                  ))}
                </ul>
              )}
              {text.length > 0 && (
                <ul className="csx-tech-chips">
                  {text.map((i) => (
                    <li key={i.name}>{i.shown}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
