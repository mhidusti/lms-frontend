import StudentLayout from "@/components/student/layout/StudentLayout";
import StudentOnly from "@/components/instructor/StudentOnly";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (<StudentOnly><StudentLayout>{children}</StudentLayout></StudentOnly>);
}
