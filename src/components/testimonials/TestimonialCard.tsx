import React, { FC } from 'react'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Rating from '@mui/material/Rating'
import Typography from '@mui/material/Typography'
import { motion } from 'framer-motion'
import FormatQuoteRoundedIcon from '@mui/icons-material/FormatQuoteRounded'
import type { Testimonial } from './testimonials.data'

interface Props {
  item: Testimonial
  index: number
}

const TestimonialCard: FC<Props> = ({ item, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.02, boxShadow: '0 24px 70px rgba(6, 108, 184, 0.18)' }}
      style={{ height: '100%' }}
    >
      <Box
        sx={{
          position: 'relative',
          height: '100%',
          p: { xs: 3, md: 4 },
          borderRadius: '20px',
          background: 'rgba(255,255,255,0.96)',
          border: '1px solid rgba(6,108,184,0.12)',
          boxShadow: '0 18px 55px rgba(15,23,42,0.08)',
          overflow: 'hidden',
          transition: 'all 0.25s ease',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: -20,
            right: -8,
            width: 120,
            height: 120,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(1,207,220,0.18), transparent 70%)',
            filter: 'blur(8px)',
          }}
        />

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2.5 }}>
          <Avatar
            src={item.avatar}
            alt={item.name}
            sx={{ width: 62, height: 62, mr: 2, border: '3px solid rgba(1,207,220,0.25)' }}
          />
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A', mb: 0.3 }}>
              {item.name}
            </Typography>
            <Typography variant="body2" sx={{ color: '#066CB8', fontWeight: 600 }}>
              {item.position}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {item.company}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 2 }}>
          <Rating value={item.rating} readOnly max={5} sx={{ color: '#FFB703' }} />
        </Box>

        <Box sx={{ color: '#066CB8', mb: 1.5 }}>
          <FormatQuoteRoundedIcon sx={{ fontSize: 34 }} />
        </Box>

        <Typography
          variant="body1"
          sx={{ color: 'text.primary', lineHeight: 1.8, fontSize: { xs: '0.98rem', md: '1rem' } }}
        >
          “{item.review}”
        </Typography>
      </Box>
    </motion.div>
  )
}

export default TestimonialCard
