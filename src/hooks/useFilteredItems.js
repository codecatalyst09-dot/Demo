import { useMemo } from "react";
import { mockItems } from "../data/mockData";
import { ITEMS_PER_PAGE } from "../data/constants";

/**
 * Centralised filter → sort → paginate pipeline.
 * All logic lives here so App.jsx stays declarative.
 */
export function useFilteredItems({
  search, status, category, sortBy, sortDir,
  page, favouriteIds, showFavouritesOnly,
}) {
  return useMemo(() => {
    let items = [...mockItems];

    // Favourites filter
    if (showFavouritesOnly) {
      items = items.filter((i) => favouriteIds.includes(i.id));
    }

    // Search (name + description)
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q)
      );
    }

    // Status filter
    if (status !== "All") items = items.filter((i) => i.status === status);

    // Category filter
    if (category !== "All") items = items.filter((i) => i.category === category);

    // Sort
    items.sort((a, b) => {
      let cmp = 0;
      if (sortBy === "name")   cmp = a.name.localeCompare(b.name);
      if (sortBy === "date")   cmp = new Date(a.date) - new Date(b.date);
      if (sortBy === "status") cmp = a.status.localeCompare(b.status);
      return sortDir === "asc" ? cmp : -cmp;
    });

    const filteredCount = items.length;
    const totalPages    = Math.max(1, Math.ceil(filteredCount / ITEMS_PER_PAGE));
    const safePage      = Math.min(page, totalPages);
    const paginated     = items.slice((safePage - 1) * ITEMS_PER_PAGE, safePage * ITEMS_PER_PAGE);

    return {
      items: paginated,
      filteredCount,
      totalPages,
      safePage,
      total: mockItems.length,
    };
  }, [search, status, category, sortBy, sortDir, page, favouriteIds, showFavouritesOnly]);
}
