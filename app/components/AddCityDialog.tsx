"use client";

import { useEffect, useState } from "react";
import { formatCityLabel, type City } from "@/data/cities";
import { searchCities } from "../actions/actions";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface AddCityDialogProps {
  existingIds: number[];
  onAddCity: (city: City) => void;
}

export function AddCityDialog({ existingIds, onAddCity }: AddCityDialogProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<City[]>([]);
  const [searchedQuery, setSearchedQuery] = useState("");
  const [searchError, setSearchError] = useState(false);

  const trimmedQuery = query.trim();
  const availableCities =
    trimmedQuery.length < 2
      ? []
      : results.filter((city) => !existingIds.includes(city.id));
  const isSearching =
    trimmedQuery.length >= 2 && searchedQuery !== trimmedQuery;

  useEffect(() => {
    if (!open || trimmedQuery.length < 2) {
      return;
    }

    let cancelled = false;

    const timeoutId = window.setTimeout(async () => {
      setSearchError(false);

      try {
        const cities = await searchCities(trimmedQuery);
        if (!cancelled) {
          setResults(cities);
          setSearchedQuery(trimmedQuery);
        }
      } catch {
        if (!cancelled) {
          setResults([]);
          setSearchError(true);
          setSearchedQuery(trimmedQuery);
        }
      }
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [open, trimmedQuery]);

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) {
      setQuery("");
      setResults([]);
      setSearchedQuery("");
      setSearchError(false);
    }
  }

  function handleAddCity(city: City) {
    onAddCity(city);
    setOpen(false);
    setQuery("");
    setResults([]);
    setSearchedQuery("");
  }

  const statusMessage =
    trimmedQuery.length < 2
      ? null
      : isSearching
        ? "Searching..."
        : searchError
          ? "Unable to search cities right now."
          : availableCities.length === 0
            ? "No cities found."
            : null;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger className="w-full rounded-2xl bg-white/20 py-4 text-base font-semibold text-foreground shadow-lg shadow-black/30 inset-shadow-xs inset-shadow-white/20 transition-opacity duration-150 hover:opacity-90">
        Add city
      </DialogTrigger>
      <DialogContent className="bg-slate-900 text-foreground ring-white/10 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-foreground">Add city</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Search for a city and add it to your list.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search cities"
            aria-label="Search cities"
            className="h-10 w-full border-white/15 bg-white/10 text-foreground placeholder:text-muted-foreground"
          />
          {statusMessage ? (
            <p className="text-sm text-muted-foreground">{statusMessage}</p>
          ) : null}
          {availableCities.length > 0 ? (
            <ul className="flex max-h-64 flex-col gap-1 overflow-y-auto">
              {availableCities.map((city) => (
                <li key={city.id}>
                  <button
                    type="button"
                    onClick={() => handleAddCity(city)}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm text-foreground hover:bg-white/10"
                  >
                    {formatCityLabel(city)}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}
