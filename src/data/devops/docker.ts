import { TechTopic } from "../types";

export const dockerTopic: TechTopic = {
  slug: "docker",
  name: "Docker",
  track: "devops",
  aliases: ["docker", "containers", "devops"],
  description:
    "Core DevOps interview questions covering Docker containers, images, and virtualization.",
  questions: [
    {
      id: "docker-vs-vm",
      question:
        "Q1. What is Docker, and how does a container differ from a virtual machine?",
      blocks: [
        {
          type: "paragraph",
          text: "Docker is a platform for building, shipping, and running applications inside lightweight, isolated environments called containers. A container packages an application together with its dependencies so it runs consistently across different environments.",
        },
        {
          type: "bullets",
          items: [
            "Virtual Machines (VMs) virtualize hardware and include a full guest operating system for each VM, making them heavier and slower to boot.",
            "Docker Containers share the host OS kernel and isolate only the application process and its filesystem, making them much lighter, faster to start, and more resource-efficient.",
          ],
        },
      ],
    },
  ],
};
