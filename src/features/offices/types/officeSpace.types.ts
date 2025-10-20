export type OfficeSpace = {
    id: number;
    title: string;
    slug: string;
    price: number;
    duration: string;
    about: string;
    location: string;
    address: string;
    rating: number;
    tags: string[];
    image: string;
    images: string[];
    features: string[];
    salesContacts: SalesContact[];
    isFullyBooked: boolean;
}

export type SalesContact = {
    name: string;
    role: string;
    photo: string;
}

export type Contact = {
    name: string;
    role: string;
    photo: string;
}