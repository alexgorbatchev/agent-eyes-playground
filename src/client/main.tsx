import { DensityProvider, ThemeProvider } from "@alexgorbatchev/shadcn";
import { createRoot } from "react-dom/client";
import { loadObservation, sendAction } from "./api.ts";
import { Playground } from "./templates/Playground.tsx";

const container = document.getElementById("root");
if (!container) throw new Error("Missing #root");

const initialObservation = await loadObservation();

createRoot(container).render(
  <ThemeProvider defaultTheme="system">
    <DensityProvider density="comfortable" touchOnMobile>
      <Playground initialObservation={initialObservation} onAction={sendAction} />
    </DensityProvider>
  </ThemeProvider>,
);
