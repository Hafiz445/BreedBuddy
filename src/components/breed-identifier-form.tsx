"use client";

import { useState } from "react";
import Image from "next/image";
import { Dog, Cat, Bird, Upload, Loader2, Info, CheckCircle } from "lucide-react";
import { identifyBreedAction } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { sampleNutritionPlans } from "@/lib/data";

type IdentifyResult = {
    species: string;
    breed: string;
} | null;

const speciesIcons = {
    Dog: <Dog className="w-8 h-8 text-amber-600" />,
    Cat: <Cat className="w-8 h-8 text-cyan-600" />,
    Bird: <Bird className="w-8 h-8 text-lime-600" />,
}

export function BreedIdentifierForm() {
    const [preview, setPreview] = useState<string | null>(null);
    const [file, setFile] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<IdentifyResult>(null);
    const [error, setError] = useState<string | null>(null);
    const { toast } = useToast();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            setResult(null);
            setError(null);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(selectedFile);
        }
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!file) {
            toast({
                variant: "destructive",
                title: "No file selected",
                description: "Please upload a photo of your pet to identify its breed.",
            });
            return;
        }

        setIsLoading(true);
        setError(null);
        setResult(null);

        const formData = new FormData(event.currentTarget);
        const response = await identifyBreedAction(formData);

        if (response.success && response.data) {
            setResult(response.data);
            toast({
                title: "Breed Identified!",
                description: `Your pet is a ${response.data.breed}.`,
            });
        } else {
            setError(response.error || "An unknown error occurred.");
            toast({
                variant: "destructive",
                title: "Identification Failed",
                description: response.error || "Could not identify the breed from the provided image.",
            });
        }
        setIsLoading(false);
    };

    return (
        <div className="grid gap-8 md:grid-cols-2">
            <Card className="shadow-lg">
                <form onSubmit={handleSubmit}>
                    <CardHeader>
                        <CardTitle>Upload Pet Photo</CardTitle>
                        <CardDescription>
                            Upload a clear photo of your pet. Our AI will analyze it to determine the breed and species.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <label htmlFor="photo-upload" className="block text-sm font-medium">
                                Pet Photo
                            </label>
                            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-md">
                                <div className="space-y-1 text-center">
                                    {preview ? (
                                        <Image src={preview} alt="Pet preview" width={200} height={200} className="mx-auto h-40 w-40 rounded-lg object-cover" />
                                    ) : (
                                        <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                                    )}
                                    <div className="flex text-sm text-muted-foreground justify-center">
                                        <label htmlFor="photo-upload" className="relative cursor-pointer rounded-md font-medium text-primary hover:text-primary/80 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-ring">
                                            <span>Upload a file</span>
                                            <Input id="photo-upload" name="photo" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" />
                                        </label>
                                    </div>
                                    <p className="text-xs">PNG, JPG, WEBP up to 5MB</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={isLoading || !file}>
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Identifying...
                                </>
                            ) : "Identify Breed"}
                        </Button>
                    </CardFooter>
                </form>
            </Card>

            <div className="flex items-center justify-center">
                {isLoading && (
                    <div className="text-center space-y-4">
                        <Loader2 className="mx-auto h-16 w-16 animate-spin text-primary" />
                        <p className="text-lg font-semibold font-headline">Analyzing your pet...</p>
                        <p className="text-muted-foreground">Our AI is working its magic. This might take a moment.</p>
                    </div>
                )}
                {error && (
                    <Alert variant="destructive">
                        <Info className="h-4 w-4" />
                        <AlertTitle>Identification Failed</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}
                {result && (
                    <Card className="w-full max-w-md shadow-xl animate-in fade-in-50 zoom-in-95">
                        <CardHeader className="items-center text-center">
                            <CheckCircle className="w-12 h-12 text-green-500 mb-2"/>
                            <CardTitle className="text-2xl font-headline">Breed Identified!</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                           <div className="flex items-center justify-center gap-4 p-4 bg-muted/50 rounded-lg">
                                {speciesIcons[result.species as keyof typeof speciesIcons] || <Dog className="w-8 h-8 text-muted-foreground" />}
                                <div>
                                    <p className="text-sm text-muted-foreground">Species</p>
                                    <p className="text-lg font-semibold">{result.species}</p>
                                </div>
                                <div className="border-l h-10 mx-2"></div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Breed</p>
                                    <p className="text-lg font-semibold">{result.breed}</p>
                                </div>
                            </div>
                            
                            { (sampleNutritionPlans[result.breed as keyof typeof sampleNutritionPlans] || sampleNutritionPlans['Unknown']) &&
                                <Alert>
                                    <Info className="h-4 w-4" />
                                    <AlertTitle>Nutrition Info Available!</AlertTitle>
                                    <AlertDescription>
                                        We have a personalized nutrition plan for {result.breed}s.
                                    </AlertDescription>
                                </Alert>
                            }
                        </CardContent>
                        <CardFooter>
                            <Button asChild className="w-full">
                                <Link href="/nutrition">View Nutrition Plan</Link>
                            </Button>
                        </CardFooter>
                    </Card>
                )}
                 {!isLoading && !result && !error && (
                    <div className="text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg">
                        <p>Your pet's breed information will appear here once identified.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
