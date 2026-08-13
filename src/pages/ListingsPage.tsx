import {useEffect, useState} from 'react';
import {useNavigate} from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import type {Listing} from '../types';
import ListingCard from '../components/ListingCard';
import {getListings, getListingsByDateRange} from '../services/listings-api';
import type {SupabaseClient} from "@supabase/supabase-js";

interface ListingsPageProps {
    supabase: SupabaseClient;
}

export default function ListingsPage({supabase}: ListingsPageProps) {
    const [listings, setListings] = useState<Listing[]>([]);
    const [loading, setLoading] = useState(true);
    const [startDate, setStartDate] = useState<string>('');
    const [endDate, setEndDate] = useState<string>('');
    const navigate = useNavigate();

    useEffect(() => {
        const loadListings = async () => {
            try {
                const data = await getListings(supabase);
                setListings(data);
            } catch (error) {
                console.error('Failed to load listings:', error);
            } finally {
                setLoading(false);
            }
        };

        loadListings();
    }, [supabase]);

    const handleDateRangeChange = async () => {
        if (!startDate || !endDate) return;
        
        setLoading(true);
        try {
            const data = await getListingsByDateRange(supabase, startDate, endDate);
            setListings(data);
        } catch (error) {
            console.error('Failed to load listings by date range:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (startDate && endDate) {
            handleDateRangeChange();
        }
    }, [startDate, endDate]);

    if (loading) {
        return (
            <Box sx={{display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh'}}>
                <CircularProgress/>
            </Box>
        );
    }

    return (
        <Box sx={{py: 2, px: 2, minHeight: '100vh', bgcolor: '#f5f5f5'}}>
            <Typography variant="h4" component="h1" gutterBottom sx={{mb: 3, mt: 1}}>
                Find Your Perfect Stay
            </Typography>
            <Stack direction="row" spacing={2} sx={{mb: 3}}>
                <TextField
                    label="Check-in Date"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    slotProps={{inputLabel: {shrink: true}}}
                    sx={{flex: 1}}
                />
                <TextField
                    label="Check-out Date"
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    slotProps={{inputLabel: {shrink: true}}}
                    sx={{flex: 1}}
                />
            </Stack>
            <Box sx={{display: 'flex', flexDirection: 'column', gap: 2}}>
                {listings.map((listing) => (
                    <Box key={listing.id} sx={{width: '100%'}}>
                        <ListingCard
                            listing={listing}
                            onClick={() => navigate(`/listing/${listing.id}`)}
                        />
                    </Box>
                ))}
            </Box>
        </Box>
    );
}
