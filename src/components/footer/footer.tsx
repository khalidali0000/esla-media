import React, { FC } from 'react'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
// Removed next/image for static export compatibility
import { FooterNavigation, FooterSocialLinks } from '@/components/footer'

const Footer: FC = () => {
  return (
    <Box
      component="footer"
      sx={{ backgroundColor: '#fff', py: { xs: 6, md: 10 }, color: '#000' }}
    >
      <Container>
        <Grid container spacing={1}>
          <Grid item xs={12} md={5}>
            <Box sx={{ width: { xs: '100%', md: 360 }, mb: { xs: 3, md: 0 } }}>
              <Box sx={{ mb: 2, width: 220 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/companies/logo.png" width="220" height="80" alt="Coursespace logo" style={{ width: '100%', height: 'auto' }} />
              </Box>
              <Typography variant="subtitle1" sx={{ letterSpacing: 1, mb: 2 }}>
                Esla Media | Digital Marketing & Media Production that grows your brand smartly
              </Typography>
              <FooterSocialLinks />
            </Box>
          </Grid>
          <Grid item xs={12} md={7}>
            <FooterNavigation />
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

export default Footer
