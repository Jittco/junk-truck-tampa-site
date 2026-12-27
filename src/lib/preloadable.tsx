import { ComponentType, lazy } from "react";

type Preload = { preload: () => Promise<void> };

/**
 * React.lazy, plus a preload() that loads the code ahead of time.
 *
 * Every page is served with its text already in the HTML (scripts/prerender.mjs).
 * A plain lazy component would show its loading placeholder first, so visitors
 * would see the finished page blink out and back. Once preload() has run, the
 * component renders straight away and there is no placeholder.
 */
export function preloadable<P extends object>(
  load: () => Promise<{ default: ComponentType<P> }>,
): ComponentType<P> & Preload {
  let Loaded: ComponentType<P> | undefined;
  const Lazy = lazy(load) as unknown as ComponentType<P>;

  const Component = (props: P) => (Loaded ? <Loaded {...props} /> : <Lazy {...props} />);
  Component.preload = async () => {
    const page = (await load()).default;
    // A page can have code-split sections of its own.
    await (page as Partial<Preload>).preload?.();
    Loaded = page;
  };
  return Component;
}
