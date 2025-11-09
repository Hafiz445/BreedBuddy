import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Bone, Heart, PawPrint } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { placeholderImages } from "@/lib/data";

const pets = placeholderImages.filter(p => ['1', '2', '3'].includes(p.id));

export default function Dashboard() {
  return (
    <div className="flex flex-1 flex-col gap-4 md:gap-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-headline font-bold tracking-tight">Welcome to BreedBuddy</h1>
        <p className="text-muted-foreground">Your all-in-one platform for pet care, connection, and community.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card className="shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Pets</CardTitle>
            <PawPrint className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pets.length}</div>
            <p className="text-xs text-muted-foreground">
              Profiles managed
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Breed Matches</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+12</div>
            <p className="text-xs text-muted-foreground">
              New potential matches this week
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Daily Mission</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-lg font-semibold">Walk in the Park</div>
            <p className="text-xs text-muted-foreground">
              Take your furry friend for a 30-min walk.
            </p>
          </CardContent>
        </Card>
         <Card className="shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Feeding Time</CardTitle>
            <Bone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-lg font-semibold">Dinner</div>
            <p className="text-xs text-muted-foreground">
              Next meal in 2 hours.
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2 shadow-lg">
          <CardHeader>
            <CardTitle>My Pets</CardTitle>
            <CardDescription>An overview of your beloved companions.</CardDescription>
          </CardHeader>
          <CardContent className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {pets.map((pet) => (
              <Link href="/profile" key={pet.id}>
                <Card className="overflow-hidden hover:scale-105 transition-transform">
                  <Image
                    src={pet.imageUrl}
                    width={300}
                    height={200}
                    alt={pet.description}
                    data-ai-hint={pet.imageHint}
                    className="w-full h-32 object-cover"
                  />
                  <CardHeader className="p-4">
                    <CardTitle className="text-base">{pet.name}</CardTitle>
                  </CardHeader>
                </Card>
              </Link>
            ))}
             <Link href="/profile">
               <Card className="h-full flex items-center justify-center bg-transparent border-dashed hover:bg-muted/50 transition-colors">
                <div className="text-center p-4">
                  <p className="text-sm font-medium text-muted-foreground">Add New Pet</p>
                </div>
              </Card>
            </Link>
          </CardContent>
        </Card>
        <Card className="shadow-lg flex flex-col">
          <CardHeader>
            <CardTitle>What's My Breed?</CardTitle>
            <CardDescription>
              Use our AI-powered tool to identify your pet's breed from a photo.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex items-center justify-center">
            <Image
              src="https://picsum.photos/seed/breed-finder/400/300"
              width={400}
              height={300}
              alt="A collage of different pets"
              data-ai-hint="pets collage"
              className="rounded-lg object-cover aspect-video"
            />
          </CardContent>
          <CardFooter>
            <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/breed-identifier">
                Identify Breed
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
