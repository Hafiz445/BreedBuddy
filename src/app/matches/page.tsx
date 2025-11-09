
"use client";

import { PetCard } from "@/components/pet-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { placeholderImages } from "@/lib/data";
import type { Pet } from "@/lib/types";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Exclude user's own pets for matching
const potentialMatches = placeholderImages.filter(p => !['1', '2'].includes(p.id)) as Pet[];

export default function MatchesPage() {
  const [mounted, setMounted] = useState(false);
  const [proximity, setProximity] = useState(50);

  useEffect(() => {
    setMounted(true);
  }, []);


  return (
    <div className="grid gap-6 md:grid-cols-[240px_1fr]">
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle>Filters</CardTitle>
          <CardDescription>Refine your search for the perfect match.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Species</label>
            {mounted ? (
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select species" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dog">Dog</SelectItem>
                  <SelectItem value="cat">Cat</SelectItem>
                  <SelectItem value="bird">Bird</SelectItem>
                </SelectContent>
              </Select>
            ) : <div className="h-10 w-full rounded-md border bg-background" />}
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Breed</label>
            {mounted ? (
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select breed" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="golden-retriever">Golden Retriever</SelectItem>
                  <SelectItem value="siamese">Siamese</SelectItem>
                  <SelectItem value="macaw">Macaw</SelectItem>
                  <SelectItem value="german-shepherd">German Shepherd</SelectItem>
                </SelectContent>
              </Select>
            ) : <div className="h-10 w-full rounded-md border bg-background" />}
          </div>
          <div className="space-y-2">
            <Label>Age Range (years)</Label>
            <div className="flex items-center gap-2">
                <div className="w-1/2">
                    <Input type="number" placeholder="Min" className="w-full" min="0" />
                </div>
                <div className="w-1/2">
                    <Input type="number" placeholder="Max" className="w-full" min="0" />
                </div>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Proximity</label>
            <Input 
              type="range" 
              min="0" 
              max="100" 
              value={proximity} 
              onChange={(e) => setProximity(Number(e.target.value))}
              className="w-full" 
            />
            <div className="text-center text-xs text-muted-foreground">
              Within {proximity} miles
            </div>
          </div>
          <Button className="w-full">Apply Filters</Button>
        </CardContent>
      </Card>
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
