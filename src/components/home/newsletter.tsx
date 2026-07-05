import React, { FC } from 'react'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import PhoneIcon from '@mui/icons-material/Phone'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import FacebookIcon from '@mui/icons-material/Facebook'
import EmailIcon from '@mui/icons-material/Email'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import { StyledButton } from '../styled-button'

const HomeNewsLetter: FC = () => {
  return (
    <Box id="newsletter" sx={{ backgroundColor: 'background.paper', py: { xs: 8, md: 10 } }}>
      <Container>
        <Box
          sx={{
            backgroundColor: 'secondary.main',
            borderRadius: 10,
            py: { xs: 4, md: 10 },
            px: { xs: 4, md: 8 },
            textAlign: 'center',
          }}
        >
          <Typography variant="h1" component="h2" sx={{ mb: 1, fontSize: { xs: 32, md: 42 } }}>
            Let&apos;s Build Your Next Digital Project
          </Typography>
          <Typography sx={{ mb: 6 }}>
            Have a project in mind? We&apos;re here to help you build modern websites, mobile apps, branding, and digital
            solutions that grow your business.
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 2, mb: 6 }}>
              <Box
                component="a"
                href="tel:+201157334747"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  p: 2,
                  minWidth: 220,
                  bgcolor: 'background.paper',
                  borderRadius: 3,
                  textAlign: 'left',
                  textDecoration: 'none',
                  color: 'text.primary',
                  cursor: 'pointer',
                  '&:hover': { boxShadow: 4 },
                }}
              >
                <PhoneIcon sx={{ color: 'primary.main', fontSize: 28 }} />
                <Box>
                  <Typography sx={{ fontWeight: 700 }}>Call Us</Typography>
                  <Typography>01157334747</Typography>
                </Box>
              </Box>

              <Box
                component="a"
                href="https://wa.me/01157334747"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  p: 2,
                  minWidth: 220,
                  bgcolor: 'background.paper',
                  borderRadius: 3,
                  textAlign: 'left',
                  textDecoration: 'none',
                  color: 'text.primary',
                  cursor: 'pointer',
                  '&:hover': { boxShadow: 4 },
                }}
              >
                <WhatsAppIcon sx={{ color: '#25D366', fontSize: 28 }} />
                <Box>
                  <Typography sx={{ fontWeight: 700 }}>WhatsApp</Typography>
                  <Typography>+201157334747</Typography>
                </Box>
              </Box>

              <Box
                component="a"
                href="https://www.facebook.com/profile.php?id=100067701164530"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  p: 2,
                  minWidth: 220,
                  bgcolor: 'background.paper',
                  borderRadius: 3,
                  textAlign: 'left',
                  textDecoration: 'none',
                  color: 'text.primary',
                  cursor: 'pointer',
                  '&:hover': { boxShadow: 4 },
                }}
              >
                <FacebookIcon sx={{ color: 'primary.main', fontSize: 28 }} />
                <Box>
                  <Typography sx={{ fontWeight: 700 }}>Facebook</Typography>
                  <Typography>Connect with us</Typography>
                </Box>
              </Box>

              <Box
                component="a"
                href="mailto:EslaMedia10@gmail.com"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  p: 2,
                  minWidth: 220,
                  bgcolor: 'background.paper',
                  borderRadius: 3,
                  textAlign: 'left',
                  textDecoration: 'none',
                  color: 'text.primary',
                  cursor: 'pointer',
                  '&:hover': { boxShadow: 4 },
                }}
              >
                <EmailIcon sx={{ color: 'primary.main', fontSize: 28 }} />
                <Box>
                  <Typography sx={{ fontWeight: 700 }}>Email</Typography>
                  <Typography>EslaMedia10@gmail.com</Typography>
                </Box>
              </Box>

              <Box
                component="a"
                href="https://maps.app.goo.gl/7WA9Ud8NfXGBgqH6A?g_st=ac"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  p: 2,
                  minWidth: 220,
                  bgcolor: 'background.paper',
                  borderRadius: 3,
                  textAlign: 'left',
                  textDecoration: 'none',
                  color: 'text.primary',
                  cursor: 'pointer',
                  '&:hover': { boxShadow: 4 },
                }}
              >
                <LocationOnIcon sx={{ color: 'primary.main', fontSize: 28 }} />
                <Box>
                  <Typography sx={{ fontWeight: 700 }}>Location</Typography>
                  <Typography>mohandiseen - Giza - Egypt</Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          <StyledButton
            size="large"
            color="primary"
            variant="contained"
            onClick={() => window.open('https://wa.me/+201157334747', '_blank', 'noopener')}
          >
            Contact Us →
          </StyledButton>
        </Box>
      </Container>
    </Box>
  )
}

export default HomeNewsLetter
