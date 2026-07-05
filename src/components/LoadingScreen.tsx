import React from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
// // import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'

const LoadingScreen: React.FC = () => {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
        style={{ position: 'fixed', inset: 0, zIndex: 9999 }}
      >
        <Box
          sx={{
            position: 'relative',
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            backgroundColor: '#FFFFFF',
            px: { xs: 3, sm: 4, md: 6 },
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at 50% 40%, rgba(1,207,220,0.18), transparent 45%), linear-gradient(135deg, rgba(6,108,184,0.08) 0%, rgba(255,255,255,0) 50%, rgba(1,207,220,0.08) 100%)',
              filter: 'blur(0px)',
            }}
          />

          <Box
            sx={{
              position: 'relative',
              zIndex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              width: '100%',
              maxWidth: 480,
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <Box
                  sx={{
                    position: 'relative',
                    width: { xs: 140, sm: 180 },
                    height: { xs: 140, sm: 180 },
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 3,
                  }}
                >
                  <Box
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '50%',
                      background: 'radial-gradient(circle, rgba(1,207,220,0.22), transparent 70%)',
                      filter: 'blur(24px)',
                    }}
                  />
                  <img
                    src="/loading.png"
                    alt="Loading"
                    style={{
                      width: 180,
                      height: 180,
                      objectFit: 'contain',
                      filter: 'drop-shadow(0 18px 35px rgba(6,108,184,0.18))',
                    }}
                  />
                </Box>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            >
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 600,
                  color: '#0F172A',
                  letterSpacing: '0.04em',
                  fontSize: { xs: '1.1rem', sm: '1.35rem' },
                }}
              >
                Welcome to esla media
              </Typography>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: '100%' }}
              transition={{ duration: 0.8, delay: 0.35, ease: 'easeOut' }}
              style={{ width: '100%', marginTop: 24 }}
            >
              <Box
                sx={{
                  width: '100%',
                  height: 3,
                  borderRadius: 999,
                  overflow: 'hidden',
                  backgroundColor: 'rgba(6,108,184,0.12)',
                  mx: 'auto',
                }}
              >
                <motion.div
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(90deg, #066CB8 0%, #01CFDC 100%)',
                  }}
                />
              </Box>
            </motion.div>
          </Box>
        </Box>
      </motion.div>
    </AnimatePresence>
  )
}

export default LoadingScreen
