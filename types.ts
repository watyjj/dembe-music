
export interface Track {
  id: string;
  title: string;
  artist: string;
  role: string;
  genre: string;
  url: string;
  coverArt: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  target: string;
  icon: string;
  price: string;
}

export interface Testimonial {
  id: string;
  name: string;
  project: string;
  content: string;
  avatar: string;
}
