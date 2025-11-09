
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { sampleMissions, sampleUser } from "@/lib/data";
import { Award, Mail, PawPrint } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { AddPetDialog } from "@/components/add-pet-dialog";
import type { Pet } from "@/lib/types";

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(sampleUser.name);
  const [email, setEmail] = useState(sampleUser.email);
  const [pets, setPets] = useState(sampleUser.pets);

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleSave = () => {
    // Here you would typically save the data to a backend
    console.log("Saving:", { name, email });
    setIsEditing(false);
  };
  
  const handleAddPet = (newPet: Omit<Pet, 'id' | 'photoHint'> & { photoUrl: string }) => {
    const petToAdd: Pet = {
        ...newPet,
        id: `pet${pets.length + 1}`,
        photoHint: `${newPet.species} ${newPet.breed}`.toLowerCase(),
    };
    setPets(prevPets => [...prevPets, petToAdd]);
  };

  return (
    <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1 space-y-8">
            <Card className="shadow-lg">
                <CardHeader className="items-center">
                    <Avatar className="w-24 h-24 mb-4">
                        <AvatarImage src={sampleUser.avatarUrl} data-ai-hint={sampleUser.avatarHint} alt={sampleUser.name} />
                        <AvatarFallback>{sampleUser.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    {isEditing ? (
                        <div className="space-y-2 text-center">
                            <Input value={name} onChange={(e) => setName(e.target.value)} className="text-center text-2xl font-headline font-bold h-auto p-0 border-0" />
                            <Input value={email} onChange={(e) => setEmail(e.target.value)} className="text-center" />
                        </div>
                    ) : (
                        <>
                            <CardTitle className="text-2xl font-headline">{name}</CardTitle>
                            <CardDescription className="flex items-center gap-2"><Mail className="w-4 h-4"/>{email}</CardDescription>
                        </>
                    )}
                </CardHeader>
                <CardContent className="text-center">
                    <Button onClick={isEditing ? handleSave : handleEditToggle}>
                        {isEditing ? "Save Changes" : "Edit Profile"}
                    </Button>
                </CardContent>
            </Card>

            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle>Missions & Badges</CardTitle>
                    <CardDescription>Your achievements and rewards.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Completed Missions</h4>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                            {sampleMissions.slice(0, 2).map(mission => (
                                <li key={mission.id} className="flex items-center gap-2">
                                    <Award className="w-4 h-4 text-primary" /> {mission.title}
                                </li>
                            ))}
                        </ul>
                    </div>
                     <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Badges Earned</h4>
                        <div className="flex flex-wrap gap-2">
                            <Badge className="bg-accent text-accent-foreground">First Match</Badge>
                            <Badge className="bg-accent text-accent-foreground">Dog Lover</Badge>
                            <Badge className="bg-accent text-accent-foreground">Cat Person</Badge>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
      <div className="md:col-span-2">
        <Card className="shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>My Pets</CardTitle>
                    <CardDescription>Manage your pet profiles.</CardDescription>
                </div>
                <AddPetDialog onAddPet={handleAddPet} />
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
                {pets.map(pet => (
                    <Card key={pet.id} className="overflow-hidden shadow-md">
                        {pet.photoUrl && (
                            <Image 
                                src={pet.photoUrl}
                                alt={pet.name}
                                data-ai-hint={pet.photoHint}
                                width={400}
                                height={200}
                                className="w-full h-40 object-cover"
                            />
                        )}
                        <CardHeader>
                            <CardTitle className="font-headline flex items-center justify-between">
                                {pet.name}
                                <Badge variant="secondary">{pet.species}</Badge>
                            </CardTitle>
                            <CardDescription>{pet.breed}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center text-sm text-muted-foreground">
                                <PawPrint className="w-4 h-4 mr-2" /> {pet.age} years old
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
