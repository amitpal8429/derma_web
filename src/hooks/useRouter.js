import { useState, useCallback } from "react";

export function useRouter(initialPage = "home") {
  const [page, setPage] = useState(initialPage);

  const navigate = useCallback((target) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setPage(target);
  }, []);

  const route = (() => {
    const parts = page.split(":");
    switch (parts[0]) {
      case "course":  return { name: "course",  courseId: parts[1] };
      case "lesson":  return { name: "lesson",  courseId: parts[1], lessonId: parts[2] };
      default:        return { name: parts[0] };
    }
  })();

  return { page, route, navigate };
}