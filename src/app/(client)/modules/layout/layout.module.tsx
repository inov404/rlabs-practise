'use client';

import { type FC, type ReactNode } from "react";
import { NavbarComponent } from "@/app/(client)/shared/ui/navbar";
import { FooterComponent } from "@/app/(client)/shared/ui/footer";
import { useLocale } from 'next-intl';

interface IProps {
  children: ReactNode
}

const LayoutModule: FC<Readonly<IProps>> = (props) => {
  const { children } = props;
  const locale = useLocale();

  return (
    <div className="min-h-screen flex flex-col">
      <NavbarComponent locale={locale} />
      <main className="flex-1">
        {children}
      </main>
      <FooterComponent locale={locale} />
    </div>
  );
};

export default LayoutModule;