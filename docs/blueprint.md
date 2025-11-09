# **App Name**: BreedBuddy

## Core Features:

- User and Pet Profiles: Create and manage user and pet profiles with photos and relevant information, stored in Firestore.
- Breed Match Finder: Find potential breed matches based on species, breed, age, and proximity using Firestore geo-indexing.
- AI Breed Identifier: Identify pet breed and species from uploaded photos using an AI model (Google Cloud Vision or similar), triggered by a Cloud Function and stored in Firestore.
- Personalized Nutrition Center: Display personalized nutrition plans based on breed, species, and age, fetched from Firestore and allows meal logging.
- Vets & Meetups Near Me: Integrate Google Maps API to display nearby vets and create/RSVP to pet meetups, stored in Firestore with real-time updates.
- Cycle & Missions Tracker: Track heat/breeding cycles and daily pet missions, triggering FCM notifications for reminders and updates.
- Birth Announcements: Post and display birth announcements with photos uploaded to Firebase Storage in a real-time feed.

## Style Guidelines:

- Primary color: Soft Green (#90EE90), to reflect nature and growth associated with pets.
- Background color: Light Green (#E0F8E0), a desaturated tone of the primary color for a calm and airy feel.
- Accent color: Pale Yellow (#F0E68C), used to highlight key actions and information to compliment green tones.
- Headline font: 'Belleza' sans-serif, providing a unique and fashionable style for main headers.
- Body font: 'Alegreya' serif for readability and elegant style in textual content.
- Use simple and clear icons representing different pet species, breeds, and actions. Icons should be consistent and easily recognizable.
- Implement a clean and modern layout with a focus on mobile-first design. Prioritize easy navigation and content discovery.