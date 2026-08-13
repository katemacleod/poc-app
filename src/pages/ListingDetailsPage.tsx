import {useEffect, useState} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import Stack from '@mui/material/Stack';
import Rating from '@mui/material/Rating';
import CircularProgress from '@mui/material/CircularProgress';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import type {Listing} from '../types';
import type {SupabaseClient} from "@supabase/supabase-js";
import {getListingById} from '../services/listings-api';

interface ListingDetailsPageProps {
    supabase: SupabaseClient;
}

export default function ListingDetailsPage({supabase}: ListingDetailsPageProps) {
    const {id} = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [listing, setListing] = useState<Listing | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadListing = async () => {
            if (!id) return;
            try {
                const data = await getListingById(supabase, id);
                setListing(data || null);
            } catch (error) {
                console.error('Failed to load listing:', error);
            } finally {
                setLoading(false);
            }
        };

        loadListing();
    }, [id, supabase]);

    if (loading) {
        return (
            <Box sx={{display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh'}}>
                <CircularProgress/>
            </Box>
        );
    }

    if (!listing) {
        return (
            <Container maxWidth="md" sx={{py: 4, textAlign: 'center'}}>
                <Typography variant="h4" color="error" gutterBottom>
                    Listing not found
                </Typography>
                <Button variant="contained" onClick={() => navigate('/')}>
                    Back to Listings
                </Button>
            </Container>
        );
    }

    return (
        <Container maxWidth="md" sx={{py: 4}}>
            <Button
                startIcon={<ArrowBackIcon/>}
                onClick={() => navigate('/')}
                sx={{mb: 3}}
            >
                Back to Listings
            </Button>

            <Card>
                <CardMedia
                    component="img"
                    height="400"
                    image={listing.img_url}
                    alt={listing.title}
                    sx={{objectFit: 'cover'}}
                />
            </Card>

            <Box sx={{mt: 3}}>
                <Typography variant="h3" component="h1" gutterBottom>
                    {listing.title}
                </Typography>

                <Stack direction="row" spacing={1} sx={{alignItems: 'center', mb: 2}}>
                    <LocationOnIcon color="action"/>
                    <Typography variant="h6" color="text.secondary">
                        {listing.x_coordinate.toFixed(2)}, {listing.y_coordinate.toFixed(2)}
                    </Typography>
                </Stack>

                <Stack direction="row" spacing={2} sx={{alignItems: 'center', mb: 3}}>
                    <Rating value={listing.rating} readOnly size="large"/>
                    <Typography variant="body1" color="text.secondary">
                        {listing.rating} ({listing.reviews} reviews)
                    </Typography>
                </Stack>

                <Box sx={{mb: 3}}>
                    <Typography variant="h4" color="primary" gutterBottom>
                        ${listing.price_per_night} per night
                    </Typography>
                </Box>

                <Box sx={{mb: 3}}>
                    <Typography variant="h6" gutterBottom>
                        About this listing
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{lineHeight: 1.8}}>
                        {listing.description}
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    size="large"
                    fullWidth
                    sx={{py: 2}}
                >
                    Book Now
                </Button>
            </Box>
        </Container>
    );
}
