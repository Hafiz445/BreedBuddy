export type Pet = {
  id: string;
  name: string;
  species: 'Dog' | 'Cat' | 'Bird';
  breed: string;
  age: number;
  photoUrl: string;
  photoHint: string;
};

export type User = {
  id:string;
  name:string;
  email: string;
  avatarUrl: string;
  avatarHint: string;
  pets: Pet[];
};

export type Mission = {
  id: string;
  title: string;
  description: string;
  reward: string;
};

export type Meetup = {
  id: string;
  title: string;
  speciesFocus: 'Dog' | 'Cat' | 'Bird' | 'All';
  location: string;
  date: string;
  participants: number;
  image: string;
  imageHint: string;
};

export type Announcement = {
  id: string;
  title: string;
  description: string;
  photoUrl: string;
  photoHint: string;
  author: string;
  authorAvatar: string;
  authorAvatarHint: string;
};
