import { useEffect } from "react";

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} — Tríader` : "Tríader — Tecnologia que acompanha o seu negócio";
  }, [title]);
}
