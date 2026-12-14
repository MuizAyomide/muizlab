
import {
  Rocket,
  PanelsTopLeft,
  Workflow,
  Component,
} from "lucide-react";

export const services = [
  {
    number: "01",
    title: "MVP Development",
    description:
      "Turn your startup idea into a working product. I build the essential features, structure and interfaces needed to test your idea with real users.",
    icon: Rocket,
    tags: ["MVPs", "SaaS", "Product builds"],
  },
  {
    number: "02",
    title: "Custom Web Applications",
    description:
      "Business portals, management systems, booking platforms and dashboards designed around how your business operates.",
    icon: PanelsTopLeft,
    tags: ["Dashboards", "Portals", "Web apps"],
  },
  {
    number: "03",
    title: "Workflow Automation",
    description:
      "Connect repetitive business processes and reduce manual work with practical digital workflows and integrations.",
    icon: Workflow,
    tags: ["Integrations", "Automation", "Firebase"],
  },
  {
    number: "04",
    title: "UI/UX Engineering",
    description:
      "Build responsive, accessible interfaces with reusable components and consistent frontend architecture.",
    icon: Component,
    tags: ["React", "Responsive UI", "Design systems"],
  },
];
