import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined'
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined'
import CompareArrowsOutlinedIcon from '@mui/icons-material/CompareArrowsOutlined'
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined'

export const menuItems = [
  {
    label: 'Dashboard',
    icon: <DashboardOutlinedIcon />,
    path: '/'
  }, {
    label: 'Policies',
    icon: <DescriptionOutlinedIcon />,
    path: '/policies'
  }, {
    label: 'Compare',
    icon: <CompareArrowsOutlinedIcon />,
    path: '/compare'
  }, {
    label: 'Settings',
    icon: <SettingsOutlinedIcon />,
    path: '/settings'
  }
]