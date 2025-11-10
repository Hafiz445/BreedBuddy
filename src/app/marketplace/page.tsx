
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUser } from "@/firebase";
import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";


export default function MarketplacePage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  const handleCreateListing = () => {
    if (!user) {
      router.push('/login?redirect=/marketplace/new');
    } else {
      router.push('/marketplace/new');
    }
  };


  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Pet Marketplace</h1>
          <p className="text-muted-foreground">
            Buy, sell, and discover pet products and services.
          </p>
        </div>
        <Button onClick={handleCreateListing} disabled={isUserLoading}>
          <PlusCircle className="w-4 h-4 mr-2" />
          Create Listing
        </Button>
      </div>

      <Tabs defaultValue="supplies" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="supplies">Accessories & Supplies</TabsTrigger>
          <TabsTrigger value="services">Local Pet Services</TabsTrigger>
          <TabsTrigger value="adoption">Adoption & Rehoming</TabsTrigger>
        </TabsList>
        <TabsContent value="supplies">
          <Card>
            <CardHeader>
              <CardTitle>Accessories & Supplies</CardTitle>
              <CardDescription>Find everything your pet needs, from toys to treats.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Coming soon...</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="services">
           <Card>
            <CardHeader>
              <CardTitle>Local Pet Services</CardTitle>
              <CardDescription>Discover groomers, walkers, and more in your area.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Coming soon...</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="adoption">
           <Card>
            <CardHeader>
              <CardTitle>Adoption & Rehoming</CardTitle>
              <CardDescription>Find a new friend or a loving new home for a pet.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Coming soon...</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
