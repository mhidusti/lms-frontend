"use client";
import { notFound, useParams } from "next/navigation";
import ResourcePage from "@/components/instructor/ResourcePage";
import { resources } from "@/components/instructor/resources";

export default function Page() {
  const { resource } = useParams<{ resource: string }>();
  const config = resources.find((r) => r.name === resource);
  if (!config) notFound();
  return <ResourcePage key={config.name} {...config} />;
}
