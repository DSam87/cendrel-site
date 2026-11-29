import { ServiceDetail } from "@/components/ServiceDetail";
import { services } from "@/lib/site";

const service = services.find((s) => s.slug === "google-business")!;

export const metadata = {
  title: "Google Business Profile Management",
  description: service.summary,
};

export default function GoogleBusinessService() {
  return <ServiceDetail service={service} />;
}
