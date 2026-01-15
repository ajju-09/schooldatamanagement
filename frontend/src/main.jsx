import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "react-hot-toast";
import { IconContext } from "react-icons";

import App from "./App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <IconContext.Provider value={{ size: "20px"}}>
    <App />
    <Toaster />
    </IconContext.Provider>
  </StrictMode>
);
