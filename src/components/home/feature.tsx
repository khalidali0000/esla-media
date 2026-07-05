import React, { FC } from 'react'
// // import Image from 'next/image' - Removed for static export compatibility
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import { styled } from '@mui/material/styles'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import CircularProgress from '@mui/material/CircularProgress'
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { data } from './feature.data'

interface LinearProgressProps {
  order: number
}

const BorderLinearProgress = styled(LinearProgress, {
  shouldForwardProp: (prop) => prop !== 'color',
})(({ theme, order }: { theme: any; order: number }) => ({
  height: 6,
  borderRadius: 5,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: theme.palette.grey[200],
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    ...(order === 1 && {
      backgroundColor: '#f303ff',
    }),
    ...(order === 2 && {
      backgroundColor: '#26e8bd',
    }),
    ...(order === 3 && {
      backgroundColor: '#0063ff',
    }),
  },
}))

const HomeFeature: FC = () => {
  return (
    <Box id="feature" sx={{ py: { xs: 10, md: 14 }, backgroundColor: 'background.paper' }}>
      <Container>
        <Grid container spacing={3}>
          <Grid item xs={12} md={5}>
            <Box sx={{ position: 'relative' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/markting2.png" alt="Feature img" style={{ width: '100%', height: 'auto' }} />
            </Box>
          </Grid>
          <Grid item xs={12} md={7}>
            <Typography
              component="h2"
              sx={{
                position: 'relative',
                fontSize: { xs: 40, md: 50 },
                ml: { xs: 0, md: 4 },
                mt: 2,
                mb: 3,
                lineHeight: 1,
                fontWeight: 'bold',
              }}
            >
              Digital Solutions
              <Typography
                component="mark"
                sx={{
                  position: 'relative',
                  color: 'primary.main',
                  fontSize: 'inherit',
                  fontWeight: 'inherit',
                  backgroundColor: 'unset',
                }}
              >
                Designed to Grow
                <br />
                <Box
                  sx={{
                    position: 'absolute',
                    top: { xs: 20, md: 28 },
                    transform: 'rotate(3deg)',
                    left: 2,
                    '& img': { width: { xs: 140, md: 175 }, height: 'auto' },
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/headline-curve.svg" alt="Headline curve" />
                </Box>
              </Typography>
            </Typography>

            <Typography sx={{ color: 'text.secondary', mb: 2, ml: { xs: 0, md: 4 } }}>
              We provide creative marketing solutions that help businesses build strong brands, attract the right audience, and achieve measurable business growth.
            </Typography>

            <Grid container spacing={2} sx={{ ml: { xs: 0, md: 2 } }}>
              {data.map(({ title, description, icon }, index) => {
                const isFeaturedCard = index === 0 || title === 'Branding' || title === 'Marketing Strategy' || title === 'Ads Management'

                return (
                  <Grid key={String(index)} item xs={12} md={6}>
                    <Box
                      sx={
                        isFeaturedCard
                          ? {
                              px: 2.5,
                              py: 2,
                              borderRadius: '20px',
                              boxShadow: '0 8px 24px rgba(15, 23, 42, 0.06)',
                              backgroundColor: '#ffffff',
                              display: 'flex',
                              alignItems: 'flex-start',
                              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                              '&:hover': {
                                transform: 'translateY(-8px)',
                                boxShadow: '0 30px 60px rgba(15, 23, 42, 0.18)',
                                '& .service-icon': {
                                  backgroundColor: 'primary.main',
                                  color: 'common.white',
                                },
                                '& .learn-more-arrow': {
                                  transform: 'translateX(6px)',
                                },
                              },
                            }
                          : {
                              px: 2,
                              py: 1.5,
                              boxShadow: 1,
                              borderRadius: 4,
                              display: 'flex',
                              alignItems: 'center',
                            }
                      }
                    >
                      <Box
                        className="service-icon"
                        sx={{
                          mr: 1.5,
                          backgroundColor: isFeaturedCard ? '#f5f5f5' : 'primary.main',
                          borderRadius: isFeaturedCard ? '12px' : '50%',
                          height: isFeaturedCard ? 56 : 36,
                          width: isFeaturedCard ? 56 : 36,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: isFeaturedCard ? 'text.primary' : 'primary.contrastText',
                          flexShrink: 0,
                          transition: 'all 0.3s ease',
                          '& svg': {
                            fontSize: isFeaturedCard ? 26 : 20,
                          },
                        }}
                      >
                        {icon}
                      </Box>
                      <Box sx={{ display: 'flex', flex: 1, flexDirection: 'column', alignItems: 'flex-start', justifyContent: isFeaturedCard ? 'space-between' : 'flex-start', minHeight: isFeaturedCard ? 160 : 'auto' }}>
                        <Typography
                          variant="h6"
                          sx={{
                            fontSize: isFeaturedCard ? { xs: '1rem', md: '1.05rem' } : '1rem',
                            mb: isFeaturedCard ? 1 : 1,
                            color: isFeaturedCard ? 'text.primary' : 'secondary.main',
                            fontWeight: isFeaturedCard ? 700 : 600,
                          }}
                        >
                          {title}
                        </Typography>
                        <Typography
                          sx={{
                            lineHeight: 1.4,
                            color: 'text.secondary',
                            fontSize: isFeaturedCard ? { xs: '0.95rem', md: '1rem' } : 'inherit',
                          }}
                          variant="subtitle1"
                        >
                          {description}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                )
              })}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

export default HomeFeature
