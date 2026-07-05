import React, { FC, useEffect, useMemo, useState } from 'react'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import useMediaQuery from '@mui/material/useMediaQuery'
import { useTheme } from '@mui/material/styles'
import { motion } from 'framer-motion'
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded'
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded'
import TestimonialCard from './TestimonialCard'
import { testimonialsData } from './testimonials.data'

const Testimonials: FC = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'))

  const itemsPerPage = isMobile ? 1 : isTablet ? 2 : 3
  const [activeIndex, setActiveIndex] = useState(0)

  const totalPages = Math.max(1, Math.ceil(testimonialsData.length / itemsPerPage))

  useEffect(() => {
    setActiveIndex(0)
  }, [itemsPerPage])

  useEffect(() => {
    if (totalPages <= 1) {
      return
    }

    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalPages)
    }, 5000)

    return () => window.clearInterval(interval)
  }, [totalPages])

  const visibleTestimonials = useMemo(() => {
    const start = activeIndex * itemsPerPage
    return testimonialsData.slice(start, start + itemsPerPage)
  }, [activeIndex, itemsPerPage])

  const handleNext = (): void => setActiveIndex((prev) => (prev + 1) % totalPages)
  const handlePrev = (): void => setActiveIndex((prev) => (prev - 1 + totalPages) % totalPages)

  return (
    <Box
      id="testimonials"
      component="section"
      sx={{
        position: 'relative',
        py: { xs: 10, md: 14 },
        background:
          'linear-gradient(135deg, rgba(6,108,184,0.04) 0%, rgba(255,255,255,1) 50%, rgba(1,207,220,0.04) 100%)',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'radial-gradient(circle at 20% 20%, rgba(6,108,184,0.12), transparent 24%), radial-gradient(circle at 80% 10%, rgba(1,207,220,0.16), transparent 20%)',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
            <Box
              sx={{
                display: 'inline-block',
                px: 2.2,
                py: 0.8,
                borderRadius: 999,
                background: 'rgba(6,108,184,0.08)',
                boxShadow: '0 0 0 1px rgba(6,108,184,0.08), 0 0 34px rgba(1,207,220,0.16)',
                mb: 2.5,
              }}
            >
              <Typography variant="overline" sx={{ color: '#066CB8', letterSpacing: '0.28em', fontWeight: 700 }}>
                CLIENT TESTIMONIALS
              </Typography>
            </Box>

            <Typography
              variant="h2"
              sx={{ fontWeight: 800, color: '#0F172A', mb: 2, fontSize: { xs: '2rem', sm: '2.7rem', md: '3.2rem' } }}
            >
              What Our Clients Say
            </Typography>
            <Typography variant="h6" sx={{ color: 'text.secondary', maxWidth: 760, mx: 'auto', lineHeight: 1.8 }}>
              Discover how our digital marketing strategies have helped businesses grow, increase visibility, and
              achieve measurable results.
            </Typography>
          </Box>
        </motion.div>

        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2.5 }}>
          <Stack direction="row" spacing={1}>
            <IconButton
              onClick={handlePrev}
              sx={{
                border: '1px solid rgba(6,108,184,0.16)',
                boxShadow: '0 8px 24px rgba(15,23,42,0.06)',
                color: '#066CB8',
                backgroundColor: '#fff',
              }}
            >
              <ChevronLeftRoundedIcon />
            </IconButton>
            <IconButton
              onClick={handleNext}
              sx={{
                border: '1px solid rgba(6,108,184,0.16)',
                boxShadow: '0 8px 24px rgba(15,23,42,0.06)',
                color: '#066CB8',
                backgroundColor: '#fff',
              }}
            >
              <ChevronRightRoundedIcon />
            </IconButton>
          </Stack>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gap: 3,
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, minmax(0, 1fr))',
              md: 'repeat(3, minmax(0, 1fr))',
            },
          }}
        >
          {visibleTestimonials.map((item, index) => (
            <TestimonialCard key={item.id} item={item} index={index} />
          ))}
        </Box>

        <Stack direction="row" spacing={1} justifyContent="center" mt={4}>
          {Array.from({ length: totalPages }).map((_, index) => (
            <Box
              key={index}
              component="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to testimonial page ${index + 1}`}
              sx={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                border: 'none',
                cursor: 'pointer',
                backgroundColor: activeIndex === index ? '#066CB8' : 'rgba(6,108,184,0.25)',
                boxShadow: activeIndex === index ? '0 0 0 4px rgba(6,108,184,0.16)' : 'none',
                transition: 'all 0.25s ease',
                p: 0,
              }}
            />
          ))}
        </Stack>
      </Container>
    </Box>
  )
}

export default Testimonials
