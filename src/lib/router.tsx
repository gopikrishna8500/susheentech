
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";

type RouterContextType = {
  path: string;
  navigate: (to: string) => void;
};

const RouterContext = createContext<RouterContextType>({
  path: "/",
  navigate: () => {},
});

export function RouterProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [path, setPath] = useState(
    () =>
      `${window.location.pathname}${window.location.search}${window.location.hash}` ||
      "/"
  );

  // Handle browser back and forward buttons.
  useEffect(() => {
    const handlePopState = () => {
      setPath(
        `${window.location.pathname}${window.location.search}${window.location.hash}` ||
          "/"
      );
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  // Custom navigation function.
  const navigate = useCallback(
    (to: string) => {
      if (!to || typeof to !== "string") return;

      // Allow external URLs to use normal browser navigation.
      if (/^https?:\/\//i.test(to)) {
        window.location.href = to;
        return;
      }

      const destination = to.startsWith("/") ? to : `/${to}`;

      const currentPath =
        window.location.pathname +
        window.location.search +
        window.location.hash;

      if (destination === currentPath) return;

      window.history.pushState({}, "", destination);

      setPath(destination);

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
    },
    []
  );

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}
