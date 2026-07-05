import React, { FC } from 'react'
import { Box } from '@mui/material'

interface Props {
  onClick?: () => void
  variant?: 'primary' | 'secondary'
}

const Logo: FC<Props> = ({ onClick }) => {
  return (
    <Box onClick={onClick} sx={{ display: 'flex', alignItems: 'center' }}>
      <Box
        component="img"
        src="/images/companies/logo.png"
        alt="Logo"
        sx={{ height: 40, width: 'auto' }}
      />
    </Box>
  )
}

Logo.defaultProps = {
  variant: 'primary',
}

export default Logo
