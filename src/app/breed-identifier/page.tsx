import { BreedIdentifierForm } from "@/components/breed-identifier-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function BreedIdentifierPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline">AI Breed Identifier</h1>
        <p className="text-muted-foreground">
          Curious about your pet's heritage? Let our AI help you out.
        </p>
      </div>
      <BreedIdentifierForm />
    </div>
  );
}
