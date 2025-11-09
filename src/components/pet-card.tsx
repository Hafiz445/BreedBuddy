import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Pet } from "@/lib/types";
import { PawPrint } from "lucide-react";

interface PetCardProps {
  pet: Pet;
}

export function PetCard({ pet }: PetCardProps) {
  return (
    <Card className="overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <Link href="#">
        <div className="aspect-w-16 aspect-h-9">
          {pet.photoUrl && (
            <Image
                src={pet.photoUrl}
                alt={`Photo of ${pet.name}`}
                data-ai-hint={pet.photoHint}
                width={400}
                height={300}
                className="object-cover w-full h-48"
            />
          )}
        </div>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="font-headline">{pet.name}</span>
            <Badge variant="secondary">{pet.species}</Badge>
          </CardTitle>
          <CardDescription>
            {pet.breed}
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex items-center text-sm text-muted-foreground">
                <PawPrint className="w-4 h-4 mr-2" />
                <span>{pet.age} years old</span>
            </div>
        </CardContent>
      </Link>
    </Card>
  );
}
