import { ReactNode } from 'react';

export default function Container({ children, style = '' }: { children: ReactNode, style?: string }) {
  return <div className={`max-w-7xl mx-auto px-4 ${style}`}>{children}</div>;
}
