import { Provider } from "@/components/ui/provider";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { ColorModeProvider } from "./components/ui/color-mode.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider>
      {/* <ChakraProvider> */}
      <ColorModeProvider>
        <App />
      </ColorModeProvider>
      {/* </ChakraProvider> */}
    </Provider>
  </StrictMode>
);
