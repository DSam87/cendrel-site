import { ServiceDetail } from "@/components/ServiceDetail";
import { services } from "@/lib/site";

const service = services.find((s) => s.slug === "web-development")!;

export const metadata = {
  title: "Web Development",
  description: service.summary,
};

export default function WebDevelopmentService() {
  return <ServiceDetail service={service} />;
}
