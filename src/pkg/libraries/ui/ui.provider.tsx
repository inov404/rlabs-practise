'use client';

import {ThemeProvider as NextThemesProvider } from 'next-themes';
import { type FC, type ReactNode } from 'react';

import { HeroUIProvider } from '@heroui/system'

interface IProps {
  children: ReactNode
  locale?: string
}

const UIProvider: FC<Readonly<IProps>> = (props) => {
  const { children, locale } = props;
  return (
    <HeroUIProvider locale={locale}>
        <NextThemesProvider>{children}</NextThemesProvider>
    </HeroUIProvider>
  );
};

export default UIProvider;