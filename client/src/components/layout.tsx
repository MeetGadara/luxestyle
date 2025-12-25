import { ReactLenis } from "lenis/react";
import { Navbar } from "./navbar";
import { Footer } from "./footer";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root>
      <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </div>
    </ReactLenis>
  );
}
