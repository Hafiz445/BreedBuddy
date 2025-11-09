import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { sampleAnnouncements, sampleMeetups } from "@/lib/data";
import { MapPin, Users } from "lucide-react";
import Image from "next/image";
import { format } from 'date-fns';

export default function CommunityPage() {
  return (
    <div>
        <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight font-headline">Community Hub</h1>
            <p className="text-muted-foreground">
            Connect with fellow pet lovers, find meetups, and share your joy.
            </p>
        </div>

        <Tabs defaultValue="meetups" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
                <TabsTrigger value="meetups">Meetups</TabsTrigger>
                <TabsTrigger value="announcements">Birth Announcements</TabsTrigger>
            </TabsList>
            <TabsContent value="meetups">
                <Card>
                    <CardHeader>
                        <CardTitle>Upcoming Meetups</CardTitle>
                        <CardDescription>Find and join pet meetups near you. Filter by species and location.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {sampleMeetups.map((meetup) => (
                            <Card key={meetup.id} className="overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                                <Image 
                                    src={meetup.image}
                                    alt={meetup.title}
                                    data-ai-hint={meetup.imageHint}
                                    width={400}
                                    height={200}
                                    className="h-48 w-full object-cover"
                                />
                                <CardHeader>
                                    <CardTitle className="font-headline text-xl">{meetup.title}</CardTitle>
                                    <CardDescription>{format(new Date(meetup.date), 'PPPP, p')}</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-2">
                                    <div className="flex items-center text-sm text-muted-foreground">
                                        <MapPin className="w-4 h-4 mr-2" /> {meetup.location}
                                    </div>
                                    <div className="flex items-center text-sm text-muted-foreground">
                                        <Users className="w-4 h-4 mr-2" /> {meetup.participants} attending
                                    </div>
                                </CardContent>
                                <CardFooter>
                                    <Button className="w-full">RSVP</Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="announcements">
                <Card>
                    <CardHeader>
                        <CardTitle>Birth Announcements</CardTitle>
                        <CardDescription>Celebrate new life with the community!</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {sampleAnnouncements.map((announcement) => (
                            <Card key={announcement.id} className="grid md:grid-cols-3 gap-4 p-4 shadow-md">
                                <div className="md:col-span-1">
                                    <Image
                                        src={announcement.photoUrl}
                                        alt={announcement.title}
                                        data-ai-hint={announcement.photoHint}
                                        width={400}
                                        height={300}
                                        className="rounded-lg object-cover w-full h-full aspect-video md:aspect-auto"
                                    />
                                </div>
                                <div className="md:col-span-2 space-y-3">
                                    <CardTitle className="font-headline text-xl">{announcement.title}</CardTitle>
                                    <div className="flex items-center gap-2">
                                        <Avatar className="h-6 w-6">
                                            <AvatarImage src={announcement.authorAvatar} data-ai-hint={announcement.authorAvatarHint} />
                                            <AvatarFallback>{announcement.author.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <span className="text-sm font-medium text-muted-foreground">Posted by {announcement.author}</span>
                                    </div>
                                    <p className="text-sm text-foreground">{announcement.description}</p>
                                    <Button variant="outline" size="sm">Comment</Button>
                                </div>
                            </Card>
                        ))}
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
    </div>
  )
}
