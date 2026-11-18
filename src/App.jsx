
import { useState } from "react";
import { Outlet } from "react-router-dom";

import IntroVideo from "./components/IntroVideo";
import Nav from "./components/Nav";

function App() {
  const [introComplete, setIntroComplete] = useState(() => {
    return Boolean(sessionStorage.getItem("khanate-intro"));
  });

  return (
    <main className="min-h-screen bg-[#F0E7DE] text-[#F5EEE7]">
      <IntroVideo
        onComplete={() => setIntroComplete(true)}
      />

      <Nav animate={introComplete} />

      <Outlet context={{ introComplete }} />
    </main>
  );
}

export default App;
