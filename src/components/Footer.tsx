import { Box, Container, Divider, Stack, Typography } from '@mui/material';

export function Footer() {
  return (
    <Box
      component="footer"
      id="footer"
      sx={{
        py: 8,
        bgcolor: '#0f0f1a',
        color: 'rgba(255,255,255,0.7)',
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', md: 'flex-start' },
            gap: 4,
            mb: 6,
          }}
        >
          <Box sx={{ maxWidth: 300 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #e94560 0%, #ff6b8a 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Box
                  sx={{
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    bgcolor: 'white',
                  }}
                />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 800, color: 'white' }}>
                Luma <Box component="span" sx={{ fontWeight: 400, opacity: 0.7 }}>Market</Box>
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ lineHeight: 1.7 }}>
              E-commerce UI prototype — crafted to showcase catalog, cart, and checkout affordances.
            </Typography>
          </Box>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 4, sm: 8 }}>
            <Box>
              <Typography variant="caption" sx={{ fontWeight: 700, color: 'white', letterSpacing: 1.5, mb: 2, display: 'block' }}>
                NAVIGATION
              </Typography>
              <Stack spacing={1.5}>
                {['Shop', 'Highlights', 'About'].map((item) => (
                  <Typography
                    key={item}
                    component="a"
                    href={`#${item.toLowerCase() === 'about' ? 'footer' : item.toLowerCase()}`}
                    variant="body2"
                    sx={{
                      color: 'rgba(255,255,255,0.6)',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                      '&:hover': { color: 'white' },
                    }}
                  >
                    {item}
                  </Typography>
                ))}
              </Stack>
            </Box>
            <Box>
              <Typography variant="caption" sx={{ fontWeight: 700, color: 'white', letterSpacing: 1.5, mb: 2, display: 'block' }}>
                TECH STACK
              </Typography>
              <Stack spacing={1.5}>
                {['React 18', 'TypeScript', 'Webpack 5', 'Material UI'].map((item) => (
                  <Typography key={item} variant="body2" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    {item}
                  </Typography>
                ))}
              </Stack>
            </Box>
          </Stack>
        </Box>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 4 }} />

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.4)' }}>
            © 2026 Luma Market. Demo project — not a real store.
          </Typography>
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.4)' }}>
            Built with care for the modern web.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
