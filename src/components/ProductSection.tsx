import CodeIcon from '@mui/icons-material/Code';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import SpeedIcon from '@mui/icons-material/Speed';
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Paper,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import { products } from '../data/products';
import type { Category, Product } from '../types';

type ProductSectionProps = {
  activeCategory: Category;
  onCategoryChange: (c: Category) => void;
  onAddToCart: (p: Product) => void;
};

const categories: { id: Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'audio', label: 'Audio' },
  { id: 'wearables', label: 'Wearables' },
  { id: 'home', label: 'Home' },
];

export function ProductSection({ activeCategory, onCategoryChange, onAddToCart }: ProductSectionProps) {
  const filtered =
    activeCategory === 'all' ? products : products.filter((p) => p.category === activeCategory);

  return (
    <>
      <Box component="section" id="shop" aria-labelledby="shop-heading" sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <Typography
            id="shop-heading"
            variant="h3"
            component="h2"
            sx={{ fontWeight: 800, textAlign: 'center', mb: 1.5 }}
          >
            Shop the collection
          </Typography>
          <Typography
            sx={{ color: 'text.secondary', textAlign: 'center', maxWidth: 500, mx: 'auto', mb: 5, fontSize: '1.1rem' }}
          >
            Filter by category and add items to your bag — totals update instantly.
          </Typography>

          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 6 }}>
            <ToggleButtonGroup
              value={activeCategory}
              exclusive
              onChange={(_, value) => value && onCategoryChange(value)}
              aria-label="Filter by category"
            >
              {categories.map((c) => (
                <ToggleButton
                  key={c.id}
                  value={c.id}
                  sx={{ px: 4, py: 1.5, fontWeight: 600 }}
                >
                  {c.label}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'repeat(2, 1fr)',
                sm: 'repeat(2, 1fr)',
                md: 'repeat(3, 1fr)',
                lg: 'repeat(4, 1fr)',
                xl: 'repeat(5, 1fr)',
              },
              gap: { xs: 1.5, sm: 2, md: 3 },
            }}
          >
            {filtered.map((product) => (
              <Card
                key={product.id}
                elevation={0}
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  border: '1px solid',
                  borderColor: 'grey.200',
                  borderRadius: 4,
                  overflow: 'hidden',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    borderColor: 'secondary.light',
                    boxShadow: '0 20px 40px -12px rgba(233, 69, 96, 0.2)',
                    transform: 'translateY(-8px)',
                    '& .card-media': {
                      transform: 'scale(1.05)',
                    },
                  },
                }}
              >
                <Box
                  sx={{
                    position: 'relative',
                    overflow: 'hidden',
                    paddingTop: '100%',
                  }}
                >
                  <CardMedia
                    component="img"
                    image={product.image}
                    alt={product.name}
                    className="card-media"
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.4s ease',
                    }}
                  />
                  {product.badge && (
                    <Chip
                      label={product.badge}
                      size="small"
                      color="primary"
                      sx={{
                        position: 'absolute',
                        top: 12,
                        left: 12,
                      }}
                    />
                  )}
                </Box>
                <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 2.5 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: '1.05rem', mb: 0.5 }}>
                    {product.name}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      flex: 1,
                      lineHeight: 1.5,
                      minHeight: 48,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {product.tagline}
                  </Typography>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      mt: 2.5,
                    }}
                  >
                    <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main' }}>
                      ${product.price.toFixed(0)}
                    </Typography>
                    <Button
                      variant="contained"
                      color="secondary"
                      size="small"
                      onClick={() => onAddToCart(product)}
                      sx={{ px: 2.5 }}
                    >
                      Add to bag
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>

      <Box
        component="section"
        id="highlights"
        aria-labelledby="hi-heading"
        sx={{
          py: { xs: 8, md: 12 },
          background: 'linear-gradient(180deg, #1a1a2e 0%, #2d2d44 100%)',
        }}
      >
        <Container maxWidth="xl">
          <Typography
            id="hi-heading"
            variant="h4"
            component="h2"
            sx={{ fontWeight: 800, textAlign: 'center', color: 'white', mb: 2 }}
          >
            Why developers love this
          </Typography>
          <Typography
            sx={{ textAlign: 'center', color: 'rgba(255,255,255,0.7)', maxWidth: 500, mx: 'auto', mb: 6 }}
          >
            Built with modern tools and best practices in mind.
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
              gap: 4,
            }}
          >
            {[
              {
                icon: SpeedIcon,
                title: 'Webpack-powered DX',
                desc: 'Fast dev server with HMR, clean splits, and a production bundle you can ship anywhere.',
              },
              {
                icon: CodeIcon,
                title: 'Typed cart logic',
                desc: 'Line items, quantities, and totals stay predictable with TypeScript from data to UI.',
              },
              {
                icon: ShoppingBagIcon,
                title: 'Conversion-minded UI',
                desc: 'Sticky header, focused product cards, and a drawer flow that mirrors real checkout.',
              },
            ].map((item) => (
              <Paper
                key={item.title}
                elevation={0}
                sx={{
                  p: 4,
                  height: '100%',
                  borderRadius: 4,
                  bgcolor: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    bgcolor: 'rgba(255,255,255,0.08)',
                    transform: 'translateY(-4px)',
                  },
                }}
              >
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: 3,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'linear-gradient(135deg, #e94560 0%, #ff6b8a 100%)',
                    mb: 3,
                  }}
                >
                  <item.icon sx={{ color: 'white', fontSize: 28 }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'white', mb: 1 }}>
                  {item.title}
                </Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>
                  {item.desc}
                </Typography>
              </Paper>
            ))}
          </Box>
        </Container>
      </Box>
    </>
  );
}
