import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { AppBar, Badge, Box, Button, IconButton, Toolbar, Typography } from '@mui/material';

type HeaderProps = {
  cartCount: number;
  onOpenCart: () => void;
};

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid',
        borderColor: 'grey.200',
      }}
    >
      <Toolbar sx={{ maxWidth: 'lg', width: '100%', mx: 'auto', px: { xs: 2, md: 4 }, py: 1 }}>
        <Box
          component="a"
          href="#top"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            textDecoration: 'none',
            color: 'inherit',
          }}
        >
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 2,
              background: 'linear-gradient(135deg, #1a1a2e 0%, #3d3d5c 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(26,26,46,0.3)',
            }}
          >
            <Box
              sx={{
                width: 16,
                height: 16,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #e94560 0%, #ff6b8a 100%)',
              }}
            />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: '-0.02em' }}>
            Luma <Box component="span" sx={{ fontWeight: 400, color: 'text.secondary' }}>Market</Box>
          </Typography>
        </Box>

        <Box component="nav" sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, ml: 5 }}>
          {['Shop', 'Highlights', 'About'].map((item) => (
            <Button
              key={item}
              href={`#${item.toLowerCase() === 'about' ? 'footer' : item.toLowerCase()}`}
              sx={{
                color: 'text.secondary',
                fontWeight: 500,
                px: 2,
                '&:hover': {
                  color: 'text.primary',
                  bgcolor: 'grey.100',
                },
              }}
            >
              {item}
            </Button>
          ))}
        </Box>

        <Box sx={{ ml: 'auto' }}>
          <IconButton
            onClick={onOpenCart}
            aria-label={`Open cart, ${cartCount} items`}
            sx={{
              color: 'text.primary',
              bgcolor: cartCount > 0 ? 'grey.100' : 'transparent',
              '&:hover': {
                bgcolor: 'grey.200',
              },
            }}
          >
            <Badge
              badgeContent={cartCount > 99 ? '99+' : cartCount}
              color="secondary"
              invisible={cartCount === 0}
              sx={{
                '& .MuiBadge-badge': {
                  fontWeight: 700,
                },
              }}
            >
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
