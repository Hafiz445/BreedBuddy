import type { Pet, User, Mission, Meetup, Announcement } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const placeholderImages = PlaceHolderImages.map(p => {
    switch (p.id) {
        case '1': return { ...p, name: 'Buddy', species: 'Dog', breed: 'Golden Retriever', age: 2 };
        case '2': return { ...p, name: 'Misty', species: 'Cat', breed: 'Siamese', age: 4 };
        case '3': return { ...p, name: 'Rio', species: 'Bird', breed: 'Macaw', age: 5 };
        case '5': return { ...p, name: 'Oliver', species: 'Cat', breed: 'Tabby', age: 3 };
        case '8': return { ...p, name: 'Max', species: 'Dog', breed: 'German Shepherd', age: 6 };
        default: return { ...p, name: 'Unknown', species: 'Dog', breed: 'Unknown', age: 1 };
    }
}) as (Pet & { imageUrl: string, description: string })[];

export const sampleUser: User = {
    id: 'user1',
    name: 'Alex Doe',
    email: 'alex.doe@example.com',
    avatarUrl: placeholderImages.find(p => p.id === '4')?.imageUrl || '',
    avatarHint: placeholderImages.find(p => p.id === '4')?.imageHint || '',
    pets: placeholderImages.filter(p => ['1', '2'].includes(p.id)) as Pet[],
};

export const sampleMissions: Mission[] = [
    { id: 'mission1', title: '30-Minute Walk', description: 'Take your pet for a brisk 30-minute walk in the neighborhood.', reward: '10 Paws' },
    { id: 'mission2', title: 'Teach a New Trick', description: 'Spend 15 minutes teaching your pet a fun new trick.', reward: '20 Paws' },
    { id: 'mission3', title: 'Healthy Treat Time', description: 'Give your pet a healthy, vet-approved treat.', reward: '5 Paws' },
];

export const sampleMeetups: Meetup[] = [
    {
        id: 'meetup1',
        title: 'Puppy Playdate in the Park',
        speciesFocus: 'Dog',
        location: 'Central Park',
        date: '2024-08-15T10:00:00Z',
        participants: 12,
        image: placeholderImages.find(p => p.id === '6')?.imageUrl || '',
        imageHint: placeholderImages.find(p => p.id === '6')?.imageHint || '',
    },
    {
        id: 'meetup2',
        title: 'Feline Friends Gathering',
        speciesFocus: 'Cat',
        location: 'The Cat Cafe',
        date: '2024-08-20T14:00:00Z',
        participants: 8,
        image: placeholderImages.find(p => p.id === '5')?.imageUrl || '',
        imageHint: placeholderImages.find(p => p.id === '5')?.imageHint || '',
    },
];

export const sampleAnnouncements: Announcement[] = [
    {
        id: 'ann1',
        title: 'Golden Retriever Puppies Born!',
        description: 'Our lovely Lucy gave birth to 6 healthy puppies. They will be ready for their new homes in 8 weeks.',
        photoUrl: placeholderImages.find(p => p.id === '7')?.imageUrl || '',
        photoHint: placeholderImages.find(p => p.id === '7')?.imageHint || '',
        author: 'Jane Smith',
        authorAvatar: 'https://picsum.photos/seed/author1/40/40',
        authorAvatarHint: 'woman portrait',
    },
     {
        id: 'ann2',
        title: 'Siamese Kittens looking for a home',
        description: 'Our cat Luna had a litter of 4 beautiful kittens. We are looking for loving families for them.',
        photoUrl: 'https://picsum.photos/seed/ann2/600/400',
        photoHint: 'siamese kittens',
        author: 'Mike Johnson',
        authorAvatar: 'https://picsum.photos/seed/author2/40/40',
        authorAvatarHint: 'man portrait',
    }
];

export const sampleNutritionPlans = {
    'Golden Retriever': {
        planId: 'np1',
        species: 'Dog',
        breed: 'Golden Retriever',
        ageRange: '1-7 years',
        recommendedFood: 'High-quality kibble rich in protein and omega fatty acids.',
        portionSize: '2-2.5 cups twice a day',
        feedingSchedule: ['8:00 AM', '6:00 PM'],
    },
    'Siamese': {
        planId: 'np2',
        species: 'Cat',
        breed: 'Siamese',
        ageRange: '1-10 years',
        recommendedFood: 'Wet food with high protein content to support lean muscle mass.',
        portionSize: '1/2 cup twice a day',
        feedingSchedule: ['7:00 AM', '7:00 PM'],
    },
    'Unknown': {
        planId: 'np-generic-dog',
        species: 'Dog',
        breed: 'Unknown',
        ageRange: 'Adult',
        recommendedFood: 'A balanced commercial dog food appropriate for their size and activity level.',
        portionSize: 'Follow package instructions.',
        feedingSchedule: ['Morning', 'Evening'],
    }
};

export type NutritionPlan = typeof sampleNutritionPlans.Unknown;
