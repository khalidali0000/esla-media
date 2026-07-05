import React, { FC } from 'react'
// Removed next/image for static export compatibility
import Box from '@mui/material/Box'
import Rating from '@mui/material/Rating'
import Typography from '@mui/material/Typography'
import IconButton, { iconButtonClasses } from '@mui/material/IconButton'
import ArrowForward from '@mui/icons-material/ArrowForward'
import { Course } from '@/interfaces/course'

interface Props {
  item: Course
}

const CourseCardItem: FC<Props> = ({ item }) => {
  return (
    <Box
      sx={{
        px: 1,
        py: 4,
      }}
    >
      <Box
        sx={{
          p: 2,
          backgroundColor: 'background.paper',
          borderRadius: 4,
          transition: (theme) => theme.transitions.create(['box-shadow']),
          '&:hover': {
            boxShadow: 2,
            [`& .${iconButtonClasses.root}`]: {
              backgroundColor: 'primary.main',
              color: 'primary.contrastText',
              boxShadow: 2,
            },
          },
        }}
      >
        <Box
          sx={{
            lineHeight: 0,
            overflow: 'hidden',
            borderRadius: 3,
            mb: 2,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.cover} alt={item.title} style={{ width: '100%', height: 'auto' }} />
        </Box>
        <Box sx={{ mb: 2 }}>
          <Typography component="h2" variant="h5" sx={{ mb: item.description ? 1.5 : 2, height: 56, overflow: 'hidden', fontSize: '1.2rem' }}>
            {item.title}
          </Typography>
          {item.description && (
            <Typography sx={{ mb: 2, color: 'text.secondary', fontSize: '0.95rem', lineHeight: 1.6 }}>
              {item.description}
            </Typography>
          )}
          {item.rating !== undefined && item.ratingCount !== undefined && (
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Rating name="rating-course" value={item.rating} max={5} sx={{ color: '#ffce31', mr: 1 }} readOnly />
              <Typography component="span" variant="h5">
                ({item.ratingCount})
              </Typography>
            </Box>
          )}
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Typography variant="h5" color="primary.main">
              {item.footerLabel ?? (typeof item.price === 'number' ? '$' + item.price : item.price)}
            </Typography>
            {!item.footerLabel && item.price !== undefined && (
              <Typography variant="h6">/ course</Typography>
            )}
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {item.actionLabel && (
              <Typography variant="subtitle1" sx={{ mr: 1, color: 'primary.main', fontWeight: 600 }}>
                {item.actionLabel}
              </Typography>
            )}
            <IconButton
              color="primary"
              sx={{ '&:hover': { backgroundColor: 'primary.main', color: 'primary.contrastText' } }}
            >
              <ArrowForward />
            </IconButton>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default CourseCardItem
