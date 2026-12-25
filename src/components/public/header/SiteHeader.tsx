import AcademyLogo from "./AcademyLogo";
import LoginButton from "./LoginButton";
import MainNavigation from "./MainNavigation";
import MobileNavigation from "./MobileNavigation";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-card-white">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-gutter-lg px-gutter-md lg:h-20 lg:px-gutter-lg">
        <div className="flex items-center gap-gutter-xl">
          <AcademyLogo />
          <div className="hidden lg:block"><MainNavigation /></div>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <LoginButton />
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
