"use client";

import { useState, useRef, useEffect, useId } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { withBasePath } from "@/config/site";
import type { SearchDocument } from "@/content/registry";

const queryCache = new Map<string, SearchDocument[]>();
let staticIndexPromise: Promise<SearchDocument[]> | null = null;
const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

async function loadStaticIndex(): Promise<SearchDocument[]> {
  if (!staticIndexPromise) {
    staticIndexPromise = fetch(withBasePath("/search-index.json"))
      .then((res) => (res.ok ? (res.json() as Promise<SearchDocument[]>) : []))
      .catch(() => []);
  }
  return staticIndexPromise;
}

export function SearchBox({
  placeholder = "Rechercher (chicken, keto, prix…)",
  className = "",
  onNavigate,
}: {
  placeholder?: string;
  className?: string;
  onNavigate?: () => void;
}) {
  const [query, setQuery] = useState("");
  const [fetched, setFetched] = useState<{ query: string; items: SearchDocument[] } | null>(null);
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputId = useId();

  const cleaned = query.trim().toLowerCase();
  const cached = cleaned.length >= 2 ? queryCache.get(cleaned) : undefined;
  const results =
    cleaned.length < 2 ? [] : (cached ?? (fetched?.query === cleaned ? fetched.items : []));
  const loading = cleaned.length >= 2 && !cached && fetched?.query !== cleaned;

  useEffect(() => {
    if (cleaned.length < 2 || queryCache.has(cleaned)) {
      return;
    }

    const controller = new AbortController();

    const timer = window.setTimeout(async () => {
      try {
        let items: SearchDocument[] = [];
        if (isStaticExport) {
          const allDocs = await loadStaticIndex();
          items = allDocs
            .filter((d) => `${d.title} ${d.subtitle} ${d.keywords}`.toLowerCase().includes(cleaned))
            .slice(0, 6);
        } else {
          const res = await fetch(`/api/search?q=${encodeURIComponent(cleaned)}`, {
            signal: controller.signal,
          });
          if (!res.ok) throw new Error("search_failed");
          const data = (await res.json()) as { results?: SearchDocument[] };
          items = (data.results ?? []).slice(0, 6);
        }
        queryCache.set(cleaned, items);
        if (!controller.signal.aborted) {
          setFetched({ query: cleaned, items });
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError" && !controller.signal.aborted) {
          setFetched({ query: cleaned, items: [] });
        }
      }
    }, 160);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [cleaned]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <label htmlFor={inputId} className="sr-only">
        Rechercher sur Chipotle Guide
      </label>
      <div className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-3 h-4 w-4 text-ink-muted"
          aria-hidden="true"
        />
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder={placeholder}
          autoComplete="off"
          className="h-10 w-full rounded-full border border-border bg-surface-warm/70 pl-9 pr-8 text-sm text-ink placeholder:text-ink-muted focus:bg-surface focus:border-primary/50 focus:outline-none transition-colors"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setOpen(false);
            }}
            aria-label="Effacer la recherche"
            className="absolute right-2.5 text-ink-muted hover:text-ink p-1 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {open && cleaned.length >= 2 && (
        <div
          role="listbox"
          aria-label="Résultats de recherche"
          className="absolute right-0 top-12 z-50 w-full sm:min-w-[290px] max-w-[calc(100vw-2rem)] sm:max-w-md rounded-[12px] border border-border bg-surface p-2 shadow-xl"
        >
          {loading ? (
            <p className="px-3 py-4 text-center text-sm text-ink-muted">Recherche en cours…</p>
          ) : results.length > 0 ? (
            <ul className="divide-y divide-border/50">
              {results.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => {
                      setOpen(false);
                      setQuery("");
                      onNavigate?.();
                    }}
                    className="flex flex-col gap-0.5 rounded-lg px-3 py-2.5 hover:bg-surface-warm transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-ink line-clamp-1">
                        {item.title}
                      </span>
                      <span className="shrink-0 rounded-full bg-surface-warm border border-border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ink-muted">
                        {item.kind}
                      </span>
                    </div>
                    <span className="text-xs text-ink-muted line-clamp-1">{item.subtitle}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-3 py-4 text-center text-sm text-ink-muted">
              Aucun résultat pour « {query} ».
            </p>
          )}
        </div>
      )}
    </div>
  );
}

