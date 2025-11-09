import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { sampleNutritionPlans } from "@/lib/data";
import type { NutritionPlan } from "@/lib/data";
import { Bone, Calendar, Clock, UtensilsCrossed } from "lucide-react";

const plan: NutritionPlan = sampleNutritionPlans['Golden Retriever'];

const feedingLogs = [
  { id: '1', date: '2024-07-28', meal: 'Breakfast', status: 'Completed' },
  { id: '2', date: '2024-07-27', meal: 'Dinner', status: 'Completed' },
  { id: '3', date: '2024-07-27', meal: 'Breakfast', status: 'Completed' },
  { id: '4', date: '2024-07-26', meal: 'Dinner', status: 'Completed' },
];

export default function NutritionPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Pet Nutrition Center</h1>
        <p className="text-muted-foreground">
          Personalized nutrition plans and feeding logs for your companion.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle className="text-2xl font-headline">Nutrition Plan for {plan.breed}s</CardTitle>
                    <CardDescription>A tailored plan based on species, breed, and age.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                         <Card>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium">Recommended Food</CardTitle>
                                <Bone className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm">{plan.recommendedFood}</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium">Portion Size</CardTitle>
                                <UtensilsCrossed className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                               <p className="text-2xl font-bold">{plan.portionSize}</p>
                            </CardContent>
                        </Card>
                    </div>
                   
                    <div>
                        <h3 className="font-semibold mb-2">Feeding Schedule</h3>
                        <div className="flex gap-4">
                            {plan.feedingSchedule.map(time => (
                                <Badge key={time} variant="outline" className="flex items-center gap-2 py-2 px-4 text-base">
                                    <Clock className="w-4 h-4"/>
                                    {time}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="md:col-span-1">
             <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle>Feeding Log</CardTitle>
                    <CardDescription>Track your pet's meals.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button className="w-full mb-4">Log a Meal</Button>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Meal</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {feedingLogs.map(log => (
                                <TableRow key={log.id}>
                                    <TableCell>{log.date}</TableCell>
                                    <TableCell>{log.meal}</TableCell>
                                    <TableCell><Badge variant={log.status === 'Completed' ? 'default' : 'secondary'} className="bg-green-200 text-green-800">{log.status}</Badge></TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
