import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined';
import RemoveIcon from '@mui/icons-material/Remove';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import {
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import type { CartLine } from '../types';

type CartDrawerProps = {
  open: boolean;
  lines: CartLine[];
  subtotal: number;
  onClose: () => void;
  onIncrement: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onRemove: (productId: string) => void;
  onCheckout: () => void;
};

export function CartDrawer({
  open,
  lines,
  subtotal,
  onClose,
  onIncrement,
  onDecrement,
  onRemove,
  onCheckout,
}: CartDrawerProps) {
  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            width: { xs: '100%', sm: 420 },
            borderRadius: { xs: 0, sm: '24px 0 0 24px' },
          },
        },
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            p: 3,
            pb: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <ShoppingBagOutlinedIcon sx={{ color: 'primary.main' }} />
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              Your bag
            </Typography>
            {lines.length > 0 && (
              <Box
                sx={{
                  bgcolor: 'secondary.main',
                  color: 'white',
                  px: 1,
                  py: 0.25,
                  borderRadius: 2,
                  fontSize: '0.75rem',
                  fontWeight: 700,
                }}
              >
                {lines.reduce((sum, l) => sum + l.quantity, 0)}
              </Box>
            )}
          </Box>
          <IconButton
            onClick={onClose}
            aria-label="Close cart"
            sx={{
              bgcolor: 'grey.100',
              '&:hover': { bgcolor: 'grey.200' },
            }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        <Divider />

        <Box sx={{ flex: 1, overflow: 'auto', p: 3 }}>
          {lines.length === 0 ? (
            <Box sx={{ textAlign: 'center', mt: 8 }}>
              <ShoppingBagOutlinedIcon sx={{ fontSize: 64, color: 'grey.300', mb: 2 }} />
              <Typography sx={{ color: 'text.secondary', fontWeight: 500 }}>
                Nothing here yet
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                Add something from the shop.
              </Typography>
            </Box>
          ) : (
            <Stack spacing={2}>
              {lines.map(({ product, quantity }) => (
                <Box
                  key={product.id}
                  sx={{
                    display: 'flex',
                    gap: 2,
                    p: 2,
                    bgcolor: 'grey.50',
                    borderRadius: 3,
                    border: '1px solid',
                    borderColor: 'grey.100',
                  }}
                >
                  <Box
                    component="img"
                    src={product.image}
                    alt={product.name}
                    sx={{
                      width: 80,
                      height: 80,
                      objectFit: 'cover',
                      borderRadius: 2,
                    }}
                  />
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography sx={{ fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {product.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'secondary.main',
                        fontWeight: 600,
                      }}
                    >
                      ${product.price.toFixed(0)}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1.5 }}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          bgcolor: 'white',
                          borderRadius: 2,
                          border: '1px solid',
                          borderColor: 'grey.200',
                        }}
                      >
                        <IconButton
                          size="small"
                          onClick={() => onDecrement(product.id)}
                          aria-label="Decrease quantity"
                          sx={{ color: 'text.secondary' }}
                        >
                          <RemoveIcon fontSize="small" />
                        </IconButton>
                        <Typography sx={{ minWidth: 32, textAlign: 'center', fontWeight: 600 }}>
                          {quantity}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={() => onIncrement(product.id)}
                          aria-label="Increase quantity"
                          sx={{ color: 'text.secondary' }}
                        >
                          <AddIcon fontSize="small" />
                        </IconButton>
                      </Box>
                      <IconButton
                        size="small"
                        onClick={() => onRemove(product.id)}
                        aria-label="Remove item"
                        sx={{
                          ml: 'auto',
                          color: 'grey.400',
                          '&:hover': { color: 'error.main' },
                        }}
                      >
                        <DeleteOutlineIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </Box>
                </Box>
              ))}
            </Stack>
          )}
        </Box>

        <Divider />

        <Box sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            <Typography sx={{ color: 'text.secondary' }}>Subtotal</Typography>
            <Typography variant="h5" sx={{ fontWeight: 800 }}>
              ${subtotal.toFixed(2)}
            </Typography>
          </Box>
          <Button
            variant="contained"
            color="secondary"
            size="large"
            fullWidth
            onClick={onCheckout}
            disabled={lines.length === 0}
            sx={{ py: 1.5 }}
          >
            Proceed to checkout
          </Button>
          <Typography
            variant="caption"
            sx={{ display: 'block', mt: 2, textAlign: 'center', color: 'text.secondary' }}
          >
            Demo UI only — no payment is processed.
          </Typography>
        </Box>
      </Box>
    </Drawer>
  );
}
