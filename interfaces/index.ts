
export interface CardProps {
    title: string;
    address: string;
    image: string;
    rating: number;
    price: number;
    tag: string[];
}

export interface ButtonProps {
    label: string;
    onClick: ()=> void;
}

export interface PropertyProps{
     name: string;
    address: {
      state: string;
      city: string;
      country:string;
    };
    rating: number;
    category: string[];
    price: number;
    offers: {
      bed: string;
      shower: string;
      occupants: string;
    },
    image: string;
    discount?: string
}
