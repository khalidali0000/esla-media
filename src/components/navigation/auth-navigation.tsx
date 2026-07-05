import React, { FC } from 'react'
import Box from '@mui/material/Box'
import { StyledButton } from '@/components/styled-button'

const AuthNavigation: FC = () => {
  return (
    <Box>
      <StyledButton disableHoverEffect={true} color="dark">
        Get started
      </StyledButton>
    </Box>
  )
}

export default AuthNavigation
