import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import { useEffect, useState, useMemo } from "react";

import { AppDispatch, RootState } from './redux/store';

export function useParams() {
  return useMemo(() => {
    const path = window.location.pathname.split("/").filter(Boolean);
    return {
      section: path[0], // "health-insurance"
      page: path[1], // "quote"
      quoteUid: path[2], // "P33TQUCN"
    };
  }, []);
}

export function usePathname() {
  const [pathname, setPathname] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  return pathname;
}

export function useRouter() {
  return {
    push: (url: string) => window.history.pushState({}, "", url),
    replace: (url: string) => window.history.replaceState({}, "", url),
    back: () => window.history.back(),
    forward: () => window.history.forward(),
  };
}

export function useSearchParams() {
  const [params, setParams] = useState(new URLSearchParams(window.location.search));

  useEffect(() => {
    const handlePopState = () => setParams(new URLSearchParams(window.location.search));
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  return params;
}

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;