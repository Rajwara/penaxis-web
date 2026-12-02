// Arabic dictionary: English source text -> Arabic. Split by area so each
// file stays readable; later files win on duplicate keys.
//
// Drafted Arabic copy: have a native speaker review before launch.
import common from "./common";
import shell from "./shell";
import home from "./home";
import services from "./services";
import industries from "./industries";
import company from "./company";
import chatbot from "./chatbot";
import caseCards from "./caseCards";

export const AR: Record<string, string> = {
  ...common,
  ...shell,
  ...home,
  ...services,
  ...industries,
  ...company,
  ...chatbot,
  ...caseCards,
};
