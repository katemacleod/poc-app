import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Rating from '@mui/material/Rating';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import type { Listing } from '../types';

interface ListingCardProps {
  listing: Listing;
  onClick?: () => void;
}

export default function ListingCard({ listing, onClick }: ListingCardProps) {
  return (
    <Card
      onClick={onClick}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        cursor: onClick ? 'pointer' : 'default',
        transition: onClick ? 'transform 0.2s, box-shadow 0.2s' : 'none',
        '&:hover': onClick
          ? {
              transform: 'translateY(-4px)',
              boxShadow: 6,
            }
          : {},
      }}
    >
      <CardMedia
        component="img"
        height="240"
        image={listing.img_url}
        alt={listing.title}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6" component="div">
          {listing.title}
        </Typography>
        <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
          <Rating value={listing.rating} readOnly size="small" />
          <Typography variant="caption" color="text.secondary">
            ({listing.reviews})
          </Typography>
        </Stack>
        <Box sx={{ mb: 1 }}>
          <Typography variant="body2" color="text.secondary">
            {listing.x_coordinate.toFixed(2)}, {listing.y_coordinate.toFixed(2)}
          </Typography>
        </Box>
        <Typography variant="h6" color="primary">
          ${listing.price_per_night}/night
        </Typography>
      </CardContent>
    </Card>
  );
}
