import { ServiceDetail } from "@/components/ServiceDetail";
import { services } from "@/lib/site";

const service = services.find((s) => s.slug === "local-seo")!;

export const metadata = {
  title: "Local SEO",
  description: service.summary,
};

export default function LocalSeoService() {
  return <ServiceDetail service={service} />;
}
