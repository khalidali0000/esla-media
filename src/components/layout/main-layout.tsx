import React, { FC, ReactNode } from 'react'
import Box from '@mui/material/Box'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import LoadingScreen from '@/components/LoadingScreen'
import useLoading from '@/hooks/useLoading'

interface Props {
  children: ReactNode
}

const MainLayout: FC<Props> = ({ children }) => {
  const { isLoading } = useLoading()

  return (
    <Box component="main">
      {isLoading ? (
        <LoadingScreen />
      ) : (
        <>
          <Header />
          {children}
          <Footer />
        </>
      )}
    </Box>
  )
}

export default MainLayout
