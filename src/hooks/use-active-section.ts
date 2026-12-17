"use client";

import { useEffect, useMemo, useState } from "react";

type UseActiveSectionOptions = {
  /** Section element ids to observe, in document order. */
  sectionIds: string[];
  /** Offset from the top of the viewport (e.g. sticky header). */
  offset?: number;
};

function getHashId(href: string) {
  const hashIndex = href.indexOf("#");
  if (hashIndex === -1) return null;
  return href.slice(hashIndex + 1) || null;
}

export function getSectionIdsFromHrefs(hrefs: string[]) {
  return hrefs
    .map(getHashId)
    .filter((id): id is string => Boolean(id));
}

export function useActiveSection({
  sectionIds,
  offset = 96,
}: UseActiveSectionOptions) {
  const [activeId, setActiveId] = useState<string | null>(
    sectionIds[0] ?? null,
  );

  const idsKey = useMemo(() => sectionIds.join("|"), [sectionIds]);

  useEffect(() => {
    const ids = idsKey ? idsKey.split("|").filter(Boolean) : [];
    if (ids.length === 0) return;

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top,
          );

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
          return;
        }

        // Fallback: nearest section above the offset line
        let current: string | null = ids[0] ?? null;
        for (const el of elements) {
          if (el.getBoundingClientRect().top - offset <= 0) {
            current = el.id;
          }
        }
        setActiveId(current);
      },
      {
        root: null,
        rootMargin: `-${offset}px 0px -55% 0px`,
        threshold: [0, 0.25, 0.5, 1],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    const onHashChange = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && ids.includes(hash)) {
        setActiveId(hash);
      }
    };

    window.addEventListener("hashchange", onHashChange);
    onHashChange();

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [idsKey, offset]);

  return activeId;
}

export { getHashId };
