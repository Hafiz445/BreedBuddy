
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
  } from "@/components/ui/form"
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlusCircle, Upload } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import type { Pet } from "@/lib/types";
import Image from "next/image";

const petFormSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters."),
    species: z.enum(["Dog", "Cat", "Bird"]),
    breed: z.string().min(2, "Breed is required."),
    age: z.coerce.number().int().min(0, "Age must be a positive number."),
    photo: z.any().refine(file => file instanceof File, "Photo is required."),
});

type PetFormValues = z.infer<typeof petFormSchema>;

interface AddPetDialogProps {
  onAddPet: (pet: Omit<Pet, 'id' | 'photoHint'> & {photoUrl: string}) => void;
}

export function AddPetDialog({ onAddPet }: AddPetDialogProps) {
  const [open, setOpen] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const form = useForm<PetFormValues>({
    resolver: zodResolver(petFormSchema),
    defaultValues: {
        name: "",
        breed: "",
        age: 0,
    },
  });

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      form.setValue('photo', file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = (data: PetFormValues) => {
    onAddPet({
        ...data,
        photoUrl: photoPreview!
    });
    form.reset();
    setPhotoPreview(null);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">
            <PlusCircle className="w-4 h-4 mr-2" />
            Add Pet
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add a New Pet</DialogTitle>
          <DialogDescription>
            Fill out the form below to create a profile for your new companion.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                 <FormField
                    control={form.control}
                    name="photo"
                    render={() => (
                        <FormItem className="flex flex-col items-center">
                        <FormLabel htmlFor="photo-upload">
                             <div className="w-32 h-32 border-2 border-dashed rounded-full flex items-center justify-center cursor-pointer hover:bg-muted/50">
                                {photoPreview ? (
                                    <Image src={photoPreview} alt="Pet preview" width={128} height={128} className="rounded-full object-cover w-32 h-32" />
                                ) : (
                                    <div className="text-center">
                                        <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
                                        <span className="text-xs text-muted-foreground">Upload Photo</span>
                                    </div>
                                )}
                            </div>
                        </FormLabel>
                        <FormControl>
                            <Input id="photo-upload" type="file" className="sr-only" onChange={handlePhotoChange} accept="image/*" />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                 />
                 <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                            <Input placeholder="Buddy" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="species"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Species</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a species" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="Dog">Dog</SelectItem>
                                <SelectItem value="Cat">Cat</SelectItem>
                                <SelectItem value="Bird">Bird</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="breed"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Breed</FormLabel>
                        <FormControl>
                            <Input placeholder="Golden Retriever" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Age (years)</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="2" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="secondary">Cancel</Button>
                    </DialogClose>
                    <Button type="submit">Add Pet</Button>
                </DialogFooter>
            </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
