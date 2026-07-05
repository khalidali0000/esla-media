import React, { FC } from 'react'
import Grid from '@mui/material/Grid'
import MuiLink from '@mui/material/Link'
import Box from '@mui/material/Box'
import { Link as ScrollLink } from 'react-scroll'
import type { Navigation } from '@/interfaces/navigation'
import { navigations as headerNavigations } from '@/components/navigation/navigation.data'
import { FooterSectionTitle } from '@/components/footer'

const courseMenu: Array<Navigation> = [
  {
    label: 'UI/UX Design',
    path: '#',
  },
  {
    label: 'Mobile Development',
    path: '#',
  },
  {
    label: 'Machine Learning',
    path: '#',
  },
  {
    label: 'Web Development',
    path: '#',
  },
]

const pageMenu = headerNavigations

const companyMenu: Array<Navigation> = [
  { label: 'Contact Us', path: 'newsletter' },
  { label: 'Privacy & Policy', path: 'popular-course' },
  { label: 'Term & Condition', path: 'testimonial' },
  { label: 'FAQ', path: 'hero' },
]

interface NavigationItemProps {
  label: string
  path: string
}

const NavigationItem: FC<NavigationItemProps> = ({ label, path }) => {
  return (
    <Box
      component={ScrollLink}
      to={path}
      spy={true}
      smooth={true}
      offset={-80}
      duration={500}
      sx={{
        display: 'block',
        mb: 1,
        color: '#000',
        cursor: 'pointer',
        '&:hover': {
          color: 'primary.main',
        },
      }}
    >
      <MuiLink underline="hover" sx={{ display: 'block', color: 'inherit' }}>
        {label}
      </MuiLink>
    </Box>
  )
}

const FooterNavigation: FC = () => {
  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={6}>
        <FooterSectionTitle title="Menu" />
        {pageMenu.map(({ label, path }, index) => (
          <NavigationItem key={index + path} label={label} path={path} />
        ))}
      </Grid>
      <Grid item xs={12} md={6}>
        <FooterSectionTitle title="About" />
        {companyMenu.map(({ label, path }, index) => (
          <NavigationItem key={index + path} label={label} path={path} />
        ))}
      </Grid>
    </Grid>
  )
}

export default FooterNavigation
