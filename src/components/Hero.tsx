import { Box, Button, Container, Paper, Stack, Typography } from '@mui/material';

export function Hero() {
  return (
    <Box
      component="section"
      id="top"
      aria-labelledby="hero-heading"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        py: { xs: 10, md: 14 },
        background: 'linear-gradient(165deg, #fafafa 0%, #f0f0f5 50%, #e8e8f0 100%)',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: -200,
          right: -200,
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(233,69,96,0.08) 0%, transparent 70%)',
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          bottom: -100,
          left: -100,
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(26,26,46,0.06) 0%, transparent 70%)',
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: { xs: 6, md: 10 },
            alignItems: 'center',
          }}
        >
          <Box>
            <Typography
              variant="overline"
              sx={{
                color: 'secondary.main',
                fontWeight: 700,
                letterSpacing: 3,
                fontSize: '0.75rem',
              }}
            >
              Curated tech & home
            </Typography>
            <Typography
              id="hero-heading"
              variant="h2"
              component="h1"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '2.75rem', md: '3.75rem' },
                lineHeight: 1.08,
                mt: 1.5,
                mb: 3,
                background: 'linear-gradient(135deg, #1a1a2e 0%, #3d3d5c 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Thoughtful gear for everyday moments.
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: 'text.secondary', fontSize: '1.125rem', maxWidth: 480, mb: 5, lineHeight: 1.7 }}
            >
              A storefront UI demo built with React, TypeScript, and bundled by Webpack — fast cart
              updates, crisp layout, and a checkout-ready flow.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button
                variant="contained"
                color="secondary"
                size="large"
                href="#shop"
                sx={{ px: 5, py: 1.5 }}
              >
                Browse the shop
              </Button>
              <Button
                variant="outlined"
                size="large"
                href="#highlights"
                sx={{ px: 5, py: 1.5 }}
              >
                Why Luma
              </Button>
            </Stack>
          </Box>

          <Box>
            <Paper
              elevation={6}
              sx={{
                borderRadius: 5,
                overflow: 'hidden',
                mb: 3,
                transform: 'rotate(2deg)',
                transition: 'transform 0.3s ease',
                '&:hover': {
                  transform: 'rotate(0deg) scale(1.02)',
                },
              }}
            >
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=900&auto=format&fit=crop&q=75"
                alt="Flat lay of a camera, lens, and notebook"
                loading="eager"
                sx={{ width: '100%', display: 'block' }}
              />
            </Paper>
            <Paper
              elevation={3}
              sx={{
                display: 'flex',
                justifyContent: 'space-around',
                py: 3,
                px: 3,
                borderRadius: 4,
                bgcolor: 'white',
                border: '1px solid',
                borderColor: 'grey.100',
              }}
            >
              {[
                { value: '4.9', label: 'avg. rating' },
                { value: '48h', label: 'shipping' },
                { value: '30d', label: 'returns' },
              ].map((stat) => (
                <Box key={stat.label} sx={{ textAlign: 'center' }}>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 800,
                      background: 'linear-gradient(135deg, #e94560 0%, #ff6b8a 100%)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                    {stat.label}
                  </Typography>
                </Box>
              ))}
            </Paper>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
