import type { careers } from "@/lib/data";

// Text pieces of a job page derived from the `careers` data (shared by
// JobDetail and the Arabic key check, so both see exactly the same strings).
// Requirements that start with "Good to have:" / "... is a plus:" are listed
// under "Nice to have" (prefix removed, first letter capitalised).

type Role = (typeof careers)[number];

const NICE = /^(good to have|[^:]{0,40}\bis a plus)\s*:\s*/i;

export function jobText(role: Role) {
  const required = role.requirements.filter((r) => !NICE.test(r));
  const nice = role.requirements.filter((r) => NICE.test(r)).map((r) => {
    const rest = r.replace(NICE, "");
    return rest.charAt(0).toUpperCase() + rest.slice(1);
  });
  const [kind, hours] = role.type.split(" - ");
  return { required, nice, kind, hours };
}
