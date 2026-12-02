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
import caseStudiesUi from "./caseStudiesUi";
import blogUi from "./blogUi";
import subAiMvp from "./sub-ai-mvp";
import subDigitalTransformation from "./sub-digital-transformation";
import subSalesGrowth from "./sub-sales-growth";
import subWebCrmSoftware from "./sub-web-crm-software";

// Later spreads win on duplicate keys: the area that owns a term goes last
// (industry names: industries; service names and tags: services).
export const AR: Record<string, string> = {
  ...common,
  ...chatbot,
  ...caseCards,
  ...caseStudiesUi,
  ...blogUi,
  ...subAiMvp,
  ...subDigitalTransformation,
  ...subSalesGrowth,
  ...subWebCrmSoftware,
  ...home,
  ...company,
  ...shell,
  ...industries,
  ...services,
};
