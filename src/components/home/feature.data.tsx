import React, { ReactNode } from 'react'
import ArtTrackIcon from '@mui/icons-material/ArtTrack'
import AttachMoneyIcon from '@mui/icons-material/AttachMoney'
import LocalLibraryIcon from '@mui/icons-material/LocalLibrary'
import ContactSupportIcon from '@mui/icons-material/ContactSupport'
import ShareIcon from '@mui/icons-material/Share'
import { ClipboardList, Clapperboard, Megaphone, Palette, PenTool, Target } from 'lucide-react'


interface Data {
  title: string
  description: string
  icon?: ReactNode
}

export const data: Data[] = [
  {
    title: 'Creative Design',
    description:
      'Design eye-catching visuals for social media, advertising, branding, and digital campaigns that capture attention, strengthen your identity, and leave a lasting impression.',
    icon: <PenTool />,
  },
  {
    title: 'Branding',
    description:
      'Build a strong and memorable brand identity through strategic branding, logo design, visual guidelines, and a consistent brand experience that sets your business apart.',
    icon: <Palette />,
  },
  {
    title: 'Ads Management',
    description:
      'Maximize your ROI with expertly managed advertising campaigns across Meta, Google, TikTok, and other digital platforms. We optimize every campaign to reach the right audience and drive measurable results.',
    icon: <Megaphone />,
  },
  {
    title: 'Marketing Strategy',
    description:
      'Develop a results-driven marketing strategy tailored to your business goals. We analyze your market, identify growth opportunities, and create actionable plans that maximize brand awareness, customer engagement, and long-term success.',
    icon: <Target />,
  },
]
