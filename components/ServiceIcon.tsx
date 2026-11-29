import { Monitor, MapPin, Search } from "./icons";
import type { Service } from "@/lib/site";

export function ServiceIcon({ service, className = "h-6 w-6" }: { service: Service; className?: string }) {
  if (service.icon === "monitor") return <Monitor className={className} />;
  if (service.icon === "mapPin") return <MapPin className={className} />;
  return <Search className={className} />;
}

export function serviceIconFor(icon: Service["icon"]) {
  if (icon === "monitor") return Monitor;
  if (icon === "mapPin") return MapPin;
  return Search;
}
