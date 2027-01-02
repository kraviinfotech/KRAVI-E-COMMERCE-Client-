/// <reference types="vite/client" />

declare module 'react' {
  export type ReactNode = any;
  export type ReactElement = any;
  export type FC<P = {}> = (props: P) => ReactElement | null;
  export type ComponentType<P = {}> = FC<P>;
  export type ExoticComponent<P = {}> = FC<P>;
  export type ForwardRefExoticComponent<P = {}> = FC<P>;
  export type RefAttributes<T = any> = { ref?: any };
  export type SVGProps<T = any> = Record<string, any>;
  export type FormEvent<T = any> = { preventDefault(): void; currentTarget: T; target: any };
  export type ChangeEvent<T = any> = { target: T & { value: string; checked?: boolean } };
  export function useState<T = any>(
    initial?: T | (() => T),
  ): [T, (next: T | ((prev: T) => T)) => void];
  export function useEffect(effect: () => void | (() => void), deps?: any[]): void;
  export function useMemo<T>(factory: () => T, deps: any[]): T;
  const React: any;
  export default React;
}

declare module 'react/jsx-runtime' {
  export const jsx: any;
  export const jsxs: any;
  export const Fragment: any;
  export namespace JSX {
    type Element = any;
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

declare namespace JSX {
  type Element = any;
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}
