/**
 * Hylē Playground — Panda CSS engine.
 * Components land here in stage 4, side by side with the Tailwind playground.
 */
import { css } from "@hyle-ui/react/panda/styled-system/css";

export default function App() {
  return (
    <main className={css({ p: "8", fontFamily: "sans" })}>
      <h1 className={css({ fontSize: "2xl", fontWeight: "semibold" })}>Hylē — Panda</h1>
    </main>
  );
}
