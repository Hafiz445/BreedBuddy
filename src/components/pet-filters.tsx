
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState, useEffect } from "react";
import { Skeleton } from "./ui/skeleton";

export function PetFilters() {
    const [proximity, setProximity] = useState(50);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <Card className="shadow-md">
                <CardHeader>
                    <Skeleton className="h-6 w-2/4" />
                    <Skeleton className="h-4 w-full" />
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-1/3" />
                         <div className="flex items-center gap-2">
                            <Skeleton className="h-10 w-1/2" />
                            <Skeleton className="h-10 w-1/2" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-2 w-full" />
                    </div>
                    <Skeleton className="h-10 w-full" />
                </CardContent>
            </Card>
        )
    }

    return (
        <Card className="shadow-md">
            <CardHeader>
                <CardTitle>Filters</CardTitle>
                <CardDescription>Refine your search for the perfect match.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium">Species</label>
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
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Breed</label>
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
                    <Label>Proximity</Label>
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
    )
}
