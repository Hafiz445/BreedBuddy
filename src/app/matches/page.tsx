
"use client";

import { PetCard } from "@/components/pet-card";
import { PetFilters } from "@/components/pet-filters";
import { placeholderImages } from "@/lib/data";
import type { Pet } from "@/lib/types";

// Exclude user's own pets for matching
const potentialMatches = placeholderImages.filter(p => !['1', '2'].includes(p.id)) as Pet[];

export default function MatchesPage() {

  return (
    <div className="grid gap-6 md:grid-cols-[240px_1fr]">
      <PetFilters />
      <div>
        <div className="mb-4">
            <h1 className="text-3xl font-bold tracking-tight font-headline">Potential Matches</h1>
            <p className="text-muted-foreground">
                Showing {potentialMatches.length} available pets.
            </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {potentialMatches.map((pet) => (
            <PetCard key={pet.id} pet={pet} />
          ))}
        </div>
      </div>
    </div>
  );
}
