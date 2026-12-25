import SiteHeader from "@/components/public/header/SiteHeader";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (<><SiteHeader />{children}</>);
}
