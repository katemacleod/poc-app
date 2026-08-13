import type { Listing } from '../types';
import type { SupabaseClient } from "@supabase/supabase-js";

export const mockListings: Listing[] = [
    {
        id: '1',
        title: 'Cozy Downtown Studio',
        img_url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&h=400&fit=crop',
        price_per_night: 85,
        x_coordinate: 42.3601,
        y_coordinate: -71.0589,
        description: 'Charming studio apartment in the heart of downtown with modern amenities.',
        rating: 4.8,
        reviews: 127,
    },
    {
        id: '2',
        title: 'Modern 2BR Apartment',
        img_url: 'https://images.unsplash.com/photo-1555081286-d3fee14d93c9?w=500&h=400&fit=crop',
        price_per_night: 145,
        x_coordinate: 42.3502,
        y_coordinate: -71.0589,
        description: 'Beautiful 2-bedroom apartment with hardwood floors and updated kitchen.',
        rating: 4.9,
        reviews: 89,
    },
    {
        id: '3',
        title: 'Luxury Waterfront Condo',
        img_url: 'https://images.unsplash.com/photo-1512917774080-9b274b3f592b?w=500&h=400&fit=crop',
        price_per_night: 220,
        x_coordinate: 42.3621,
        y_coordinate: -71.0521,
        description: 'Stunning waterfront condo with panoramic views and rooftop access.',
        rating: 4.7,
        reviews: 156,
    },
    {
        id: '4',
        title: 'Charming Victorian Townhouse',
        img_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=400&fit=crop',
        price_per_night: 175,
        x_coordinate: 42.3351,
        y_coordinate: -71.0720,
        description: 'Historic townhouse with original details and modern updates.',
        rating: 4.6,
        reviews: 94,
    },
    {
        id: '5',
        title: 'Sunny Garden Apartment',
        img_url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500&h=400&fit=crop',
        price_per_night: 110,
        x_coordinate: 42.3145,
        y_coordinate: -71.1074,
        description: 'Bright apartment with private garden access and lots of natural light.',
        rating: 4.5,
        reviews: 72,
    },
    {
        id: '6',
        title: 'Sleek Loft Space',
        img_url: 'https://images.unsplash.com/photo-1540932239986-310128078ceb?w=500&h=400&fit=crop',
        price_per_night: 160,
        x_coordinate: 42.3614,
        y_coordinate: -71.0437,
        description: 'Industrial-style loft with exposed beams and open floor plan.',
        rating: 4.8,
        reviews: 105,
    },
    {
        id: '7',
        title: 'Beachside Cottage',
        img_url: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=500&h=400&fit=crop',
        price_per_night: 195,
        x_coordinate: 42.4072,
        y_coordinate: -71.0096,
        description: 'Lovely beach cottage just steps from the sand.',
        rating: 4.9,
        reviews: 143,
    },
    {
        id: '8',
        title: 'Historic Brownstone',
        img_url: 'https://images.unsplash.com/photo-1554995207-c18e38f9ccb9?w=500&h=400&fit=crop',
        price_per_night: 200,
        x_coordinate: 42.3583,
        y_coordinate: -71.0648,
        description: 'Elegant brownstone with period features and updated kitchen.',
        rating: 4.7,
        reviews: 118,
    },
    {
        id: '9',
        title: 'Compact City Studio',
        img_url: 'https://images.unsplash.com/photo-1488654083212-921519c056dd?w=500&h=400&fit=crop',
        price_per_night: 75,
        x_coordinate: 42.3656,
        y_coordinate: -71.0596,
        description: 'Efficient studio perfect for solo travelers.',
        rating: 4.4,
        reviews: 63,
    },
    {
        id: '10',
        title: 'Contemporary Family Home',
        img_url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&h=400&fit=crop',
        price_per_night: 250,
        x_coordinate: 42.3737,
        y_coordinate: -71.1095,
        description: 'Spacious modern home ideal for families or groups.',
        rating: 4.8,
        reviews: 201,
    },
];

export const getListings = async (supabase: SupabaseClient): Promise<Listing[]> => {
    const { data, error } = await supabase.from('listings').select();
    console.log(data);
    if (error || data === null) {
        throw new Error("Failed to get list of data");
    }
    return data;
};

export const getListingsByDateRange = async (supabase: SupabaseClient, startDate: string, endDate: string): Promise<Listing[]> => {
    const { data, error } = await supabase.from('listings')
        .select(`
            *,
            availabilities!inner(date, is_booked)
        `)
        .gte('availabilities.date', startDate)
        .lte('availabilities.date', endDate)
        .eq('availabilities.is_booked', false);
    
    if (error || data === null) {
        throw new Error("Failed to get listings by date range");
    }
    return data;
};

export const getListingById = async (supabase: SupabaseClient, id: string): Promise<Listing | undefined> => {
    const { data, error } = await supabase.from('listings').select().eq('id', id).single();
    if (error || data === null) {
        return undefined;
    }
    return data;
};
