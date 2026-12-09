import { useEffect, useRef } from "react";
import { createBrowserRouter, Outlet, RouterProvider, useLocation } from "react-router";
import Lenis from "lenis";
import { Navbar } from "./sections/Navbar";
import { Footer } from "./sections/Footer";
import { NotFound } from "./sections/NotFound";
import { HomePage } from "./pages/HomePage";
import { SobrePage } from "./pages/SobrePage";
import { ServicosPage } from "./pages/ServicosPage";
import { ServicoPage } from "./pages/ServicoPage";
import { ContatoPage } from "./pages/ContatoPage";

/* Rolagem suave (Lenis) + volta ao topo a cada troca de página */
function useSmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ duration: 1.1, anchors: { offset: -80 } });
    lenis.current = l;
    let raf = requestAnimationFrame(function loop(t) {
      l.raf(t);
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(raf);
      l.destroy();
      lenis.current = null;
    };
  }, []);

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) return void requestAnimationFrame(() => (lenis.current ? lenis.current.scrollTo(el as HTMLElement, { offset: -80 }) : el.scrollIntoView()));
    }
    if (lenis.current) lenis.current.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
}

function Layout() {
  useSmoothScroll();
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/sobre", element: <SobrePage /> },
      { path: "/servicos", element: <ServicosPage /> },
      { path: "/servicos/:slug", element: <ServicoPage /> },
      { path: "/contato", element: <ContatoPage /> },
    ],
  },
  { path: "*", element: <NotFound /> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
