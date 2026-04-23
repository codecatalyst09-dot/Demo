import React, { useReducer, useState, useEffect, useCallback, useRef } from "react";
import SearchBar from "./components/SearchBar/SearchBar";
import FilterBar from "./components/FilterBar/FilterBar";
import ItemCard from "./components/ItemCard/ItemCard";
import SkeletonCard from "./components/SkeletonCard/SkeletonCard";
import EmptyState from "./components/EmptyState/EmptyState";
import ActiveFilters from "./components/ActiveFilters/ActiveFilters";
import ViewToggle from "./components/ViewToggle/ViewToggle";
import Pagination from "./components/Pagination/Pagination";
import ScrollTopButton from "./components/ScrollTopButton/ScrollTopButton";
import ShortcutsHelp from "./components/ShortcutsHelp/ShortcutsHelp";
import { useDebounce } from "./hooks/useDebounce";
import { useFilteredItems } from "./hooks/useFilteredItems";
import { useLocalStorage } from "./hooks/useLocalStorage";
import "./App.css";

// ─── Read initial filter state from URL params ────────────────────────────────
function getInitialFromUrl() {
  const p = new URLSearchParams(window.location.search);
  return {
    status:   p.get("status")   || "All",
    category: p.get("category") || "All",
    sortBy:   p.get("sortBy")   || "date",
    sortDir:  p.get("sortDir")  || "desc",
    page:     Number(p.get("page")) || 1,
    viewMode: p.get("view")     || "grid",
    density:  p.get("density")  || "comfortable",
    showFavouritesOnly: p.get("favs") === "true",
  };
}

const DEFAULT = {
  status: "All", category: "All", sortBy: "date", sortDir: "desc",
  page: 1, viewMode: "grid", density: "comfortable", showFavouritesOnly: false,
};

// ─── Reducer ──────────────────────────────────────────────────────────────────
function reducer(state, action) {
  switch (action.type) {
    case "SET":       return { ...state, [action.key]: action.value, page: action.key === "page" ? action.value : 1 };
    case "RESET":     return { ...DEFAULT };
    case "REMOVE":    return { ...state, [action.key]: DEFAULT[action.key], page: 1 };
    default:          return state;
  }
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [state, dispatch]  = useReducer(reducer, undefined, getInitialFromUrl);
  const [searchInput, setSearchInput] = useState(
    () => new URLSearchParams(window.location.search).get("q") || ""
  );
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [favourites, setFavourites] = useLocalStorage("catalyst-favourites", []);
  const searchRef = useRef(null);

  const debouncedSearch = useDebounce(searchInput, 300);
  const isDebouncing    = searchInput !== debouncedSearch;

  // Reset page when search changes
  useEffect(() => { dispatch({ type: "SET", key: "page", value: 1 }); }, [debouncedSearch]);

  // ── URL sync ──────────────────────────────────────────────────────────────
  useEffect(() => {
    const p = new URLSearchParams();
    if (debouncedSearch)                     p.set("q",        debouncedSearch);
    if (state.status   !== "All")            p.set("status",   state.status);
    if (state.category !== "All")            p.set("category", state.category);
    if (state.sortBy   !== "date")           p.set("sortBy",   state.sortBy);
    if (state.sortDir  !== "desc")           p.set("sortDir",  state.sortDir);
    if (state.page     > 1)                  p.set("page",     state.page);
    if (state.viewMode !== "grid")           p.set("view",     state.viewMode);
    if (state.density  !== "comfortable")    p.set("density",  state.density);
    if (state.showFavouritesOnly)            p.set("favs",     "true");
    const qs = p.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [state, debouncedSearch]);

  // ── Keyboard shortcuts ────────────────────────────────────────────────────
  useEffect(() => {
    const handler = (e) => {
      const tag = e.target.tagName;
      const inInput = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

      if (e.key === "Escape") {
        if (showShortcuts) { setShowShortcuts(false); return; }
        setSearchInput("");
        searchRef.current?.blur();
        return;
      }
      if (inInput) return;

      switch (e.key) {
        case "/":
          e.preventDefault();
          searchRef.current?.focus();
          break;
        case "g": case "G":
          dispatch({ type: "SET", key: "viewMode", value: state.viewMode === "grid" ? "list" : "grid" });
          break;
        case "d": case "D":
          dispatch({ type: "SET", key: "density",  value: state.density === "compact" ? "comfortable" : "compact" });
          break;
        case "f": case "F":
          dispatch({ type: "SET", key: "showFavouritesOnly", value: !state.showFavouritesOnly });
          break;
        case "?":
          setShowShortcuts((v) => !v);
          break;
        case "ArrowLeft":
          if (state.page > 1) dispatch({ type: "SET", key: "page", value: state.page - 1 });
          break;
        case "ArrowRight":
          dispatch({ type: "SET", key: "page", value: state.page + 1 });
          break;
        default: break;
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [showShortcuts, state.viewMode, state.density, state.showFavouritesOnly, state.page]);

  // ── Derived data ──────────────────────────────────────────────────────────
  const { items, filteredCount, totalPages, safePage, total } = useFilteredItems({
    search: debouncedSearch,
    status: state.status,
    category: state.category,
    sortBy: state.sortBy,
    sortDir: state.sortDir,
    page: state.page,
    favouriteIds: favourites,
    showFavouritesOnly: state.showFavouritesOnly,
  });

  const handleFilterChange = useCallback((key, value) =>
    dispatch({ type: "SET", key, value }), []);

  const handleReset = useCallback(() => {
    setSearchInput("");
    dispatch({ type: "RESET" });
  }, []);

  const handleRemoveFilter = useCallback((key) =>
    dispatch({ type: "REMOVE", key }), []);

  const toggleFavourite = useCallback((id) => {
    setFavourites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  }, [setFavourites]);

  const hasActiveFilters =
    state.status !== "All" || state.category !== "All" ||
    state.sortBy !== "date" || state.sortDir !== "desc" ||
    state.showFavouritesOnly;

  const gridClass = state.viewMode === "list" ? "items-list" : "items-grid";

  return (
    <div className="app">
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            <span className="header-logo">◈</span>
            <div>
              <h1 className="header-title">Catalyst</h1>
              <p className="header-sub">Project &amp; Task Explorer</p>
            </div>
          </div>
          <div className="header-right">
            <span className="meta-badge">{total} items</span>
            {favourites.length > 0 && (
              <button
                id="fav-filter-btn"
                className={`fav-toggle-btn ${state.showFavouritesOnly ? "fav-active" : ""}`}
                onClick={() => dispatch({ type: "SET", key: "showFavouritesOnly", value: !state.showFavouritesOnly })}
                title="Toggle favourites only (F)"
              >
                ♥ {favourites.length}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ── Main ───────────────────────────────────────────────────────────── */}
      <main className="app-main">

        {/* Controls */}
        <section className="controls-panel" aria-label="Search and filter controls">
          <div className="controls-top-row">
            <SearchBar ref={searchRef} value={searchInput} onChange={setSearchInput} />
            <ViewToggle
              viewMode={state.viewMode}
              onViewChange={(v) => dispatch({ type: "SET", key: "viewMode", value: v })}
              density={state.density}
              onDensityChange={(v) => dispatch({ type: "SET", key: "density", value: v })}
              onShowShortcuts={() => setShowShortcuts(true)}
            />
          </div>
          <FilterBar filters={state} onFilterChange={handleFilterChange} />
          <ActiveFilters filters={state} onRemove={handleRemoveFilter} onReset={handleReset} />
        </section>

        {/* Results bar */}
        <div className="results-header">
          <span className="results-count">
            {filteredCount === 0
              ? "No results"
              : `${filteredCount} result${filteredCount !== 1 ? "s" : ""}${filteredCount < total ? ` of ${total}` : ""}`}
          </span>
          {isDebouncing && <span className="debounce-hint">Searching…</span>}
        </div>

        {/* Grid / List */}
        <section className={gridClass} aria-label="Filtered items" aria-live="polite">
          {isDebouncing
            ? Array.from({ length: 6 }, (_, i) => <SkeletonCard key={i} index={i} />)
            : items.length > 0
              ? items.map((item, i) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    index={i}
                    searchQuery={debouncedSearch}
                    isFavourite={favourites.includes(item.id)}
                    onToggleFavourite={toggleFavourite}
                    viewMode={state.viewMode}
                    density={state.density}
                  />
                ))
              : <EmptyState search={searchInput} hasFilters={hasActiveFilters} onReset={handleReset} />
          }
        </section>

        {/* Pagination */}
        {!isDebouncing && filteredCount > 0 && (
          <Pagination
            page={safePage}
            totalPages={totalPages}
            totalItems={filteredCount}
            onPageChange={(p) => {
              dispatch({ type: "SET", key: "page", value: p });
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}
      </main>

      {/* Floating utilities */}
      <ScrollTopButton />
      {showShortcuts && <ShortcutsHelp onClose={() => setShowShortcuts(false)} />}
    </div>
  );
}
