// Logo lookup for the case-study tech stack table. Logos live in
// public/images/tech-logos/<name>-logo.webp. An item with no logo is shown
// as a text chip. "AWS/Azure"-style items show every logo they name.
const L = (n: string) => `/images/tech-logos/${n}-logo.webp`;

const RULES: [RegExp, string][] = [
  [/^react\b/i, "react"],
  [/^next\.js/i, "nextjs"],
  [/^typescript$/i, "typescript"],
  [/^javascript/i, "javascript"],
  [/^node\.js\b/i, "nodejs"],
  [/^python\b/i, "python"],
  [/^fastapi\b/i, "fastapi"],
  [/^spring boot$/i, "spring-boot"],
  [/^kotlin$/i, "kotlin"],
  [/^jetpack compose$/i, "jetpack-compose"],
  [/postgresql\b/i, "postgresql"],
  [/^redis\b/i, "redis"],
  [/^prisma/i, "prisma"],
  [/^opensearch$/i, "opensearch"],
  [/^elasticsearch$/i, "elasticsearch"],
  [/^(aws|amazon) s3$|^s3$/i, "aws-s3"],
  [/^(aws|amazon)\b/i, "aws"],
  [/^azure ai search$/i, "azure-ai-search"],
  [/^(azure )?blob storage$/i, "azure-blob-storage"],
  [/^azure speech$/i, "azure-speech"],
  [/^google( speech)?$/i, "google-speech"],
  [/^google analytics/i, "google-analytics-4"],
  [/^google maps/i, "google-maps-platform"],
  [/^firebase/i, "firebase-cloud-messaging"],
  [/^android/i, "android-native-tts"],
  [/^(ios|apple push notification service)$/i, "apple-push-notification-service"],
  [/^express\.js$/i, "express-js"],
  [/^nestjs$/i, "nestjs"],
  [/^java$/i, "java"],
  [/^openapi$/i, "openapi"],
  [/^oauth 2\.0$/i, "oauth-2-0"],
  [/^pgvector$/i, "pgvector"],
  [/^pinecone$/i, "pinecone"],
  [/^twilio\b/i, "twilio"],
  [/^whatsapp\b/i, "whatsapp"],
  [/^checkout\.com$/i, "checkout-com"],
  [/^memberstack/i, "memberstack"],
  [/^booking\.com$/i, "booking-com"],
  [/^airbnb$/i, "airbnb"],
  [/^expedia$/i, "expedia"],
  [/^agoda$/i, "agoda"],
  [/^trip\.com$/i, "trip-com"],
  [/^azure\b/i, "azure"],
  [/^docker\b/i, "docker"],
  [/^nginx$/i, "nginx"],
  [/^(openai|gpt[- ])/i, "openai"],
  [/^claude\b/i, "claude"],
  [/^gemini\b/i, "gemini"],
  [/^langchain\b/i, "langchain"],
  [/^stripe\b/i, "stripe"],
  [/^shopify\b/i, "shopify"],
  [/^webflow\b/i, "webflow"],
  [/^figma\b/i, "figma"],
  [/^html5?$/i, "html"],
  [/^css3?$/i, "css"],
  [/^tailwind css$/i, "tailwindcss"],
  [/^github actions$/i, "github"],
  [/^vercel\b/i, "vercel"],
  [/^django\b/i, "django"],
  [/^flutter\b/i, "flutter"],
  [/^mongodb\b/i, "mongodb"],
  [/^mysql\b/i, "mysql"],
  [/^kubernetes\b/i, "kubernetes"],
  [/^\.net$/i, "dotnet"],
  [/^wordpress\b/i, "wordpress"],
  [/^woocommerce\b/i, "woocommerce"],
  [/^salesforce\b/i, "salesforce"],
  [/^zoho\b/i, "zoho"],
  [/^n8n\b/i, "n8n"],
  [/^odoo\b/i, "odoo"],
  [/^laravel\b/i, "laravel"],
  [/^php\b/i, "php"],
  [/^power automate\b/i, "power-automate"],
  [/^(microsoft dynamics|dynamics 365)/i, "dynamics-365"],
  [/^(microsoft 365|microsoft graph|microsoft entra)/i, "microsoft"],
  [/^(google cloud|cloud run)/i, "googlecloud"],
  [/^wix\b/i, "wix"],
  [/^vue/i, "vuejs"],
  [/^angular/i, "angular"],
  [/^github\b/i, "github"],
];

const one = (name: string) => {
  const n = name.replace(/\s*\(.*?\)/g, "").trim(); // "Dify (self-hosted)" -> "Dify"
  return RULES.find(([re]) => re.test(n))?.[1];
};

export type TechItem = { name: string; logos: string[] };

export function techItem(name: string): TechItem {
  // "AWS/Azure", "OpenSearch/Elasticsearch", "LangChain/LlamaIndex": logos for the parts we have
  const parts = name.split("/").map((p) => one(p)).filter((x): x is string => !!x);
  if (name.includes("/") && parts.length) return { name: name.replace(/\s*\/\s*/g, " / "), logos: [...new Set(parts)].map(L) };
  const direct = one(name);
  return { name, logos: direct ? [L(direct)] : [] };
}
