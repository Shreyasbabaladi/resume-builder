/**
 * App — composition root: wraps the Shell in the store provider.
 */

import React from "react";
import { ResumeProvider } from "./state/ResumeContext.jsx";
import Shell from "./ui/Shell.jsx";

export default function App() {
  return (
    <ResumeProvider>
      <Shell />
    </ResumeProvider>
  );
}
