// Long-form Arabic (case study, blog article and policy text). Used only on the
// server (lib/i18n/server.ts) so it is never sent to the browser as a
// dictionary: pages render already-translated HTML.
import cs1 from "./cs1";
import cs2 from "./cs2";
import cs3 from "./cs3";
import cs4 from "./cs4";
import cs5 from "./cs5";
import blog from "./blog";
import splits from "./splits";
import industryPages from "./industryPages";
import careers from "./careers";
import policies from "./policies";

export const AR_CONTENT: Record<string, string> = {
  ...cs1,
  ...cs2,
  ...cs3,
  ...cs4,
  ...cs5,
  ...blog,
  ...splits,
  ...industryPages,
  ...careers,
  ...policies,
};
