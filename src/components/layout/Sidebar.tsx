import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined'
import Drawer from '@mui/material/Drawer'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
//import React from 'react'
import { NavLink } from 'react-router'
import { menuItems } from '../../config/menuItems'
import Tooltip from '@mui/material/Tooltip'

interface SidebarProps {
  isSliderOpen: boolean
}
function Sidebar({ isSliderOpen }: SidebarProps) {
  //const [selectedItem, setSelectedItem] = React.useState('Dashboard');
  const drawerWidth = isSliderOpen ? 260 : 70;
  return (
    <Drawer
      variant="permanent"
      anchor="left"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        transition: 'width 0.3s ease',
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          backgroundColor: '#1E3A5F',
          color: 'white',
          boxSizing: 'border-box',
          overflowX: 'hidden',
          transition: 'width 0.3s ease',
        },
      }}
    >
      {/* Logo and Title */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: isSliderOpen ? 'flex-start' : 'center',
          gap: 1,
          py: 3,
          px: isSliderOpen ? 3 : 0,
        }}
      >
        <ShieldOutlinedIcon sx={{ fontSize: 32 }} />
        {isSliderOpen && (
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            PolicyCompare
          </Typography>
        )}

      </Box>

      {/* Horizontal Divider */}
      <Divider sx={{ borderColor: '#ffffff40', mx: 2 }} />

      {/* Navigation Menu */}
      <List sx={{ p: isSliderOpen ? 2 : 1 }}>
  {menuItems.map((item) => (
    <ListItem key={item.path} disablePadding>
      <Tooltip
        title={isSliderOpen ? '' : item.label}
        placement="right"
        arrow
      >
        <ListItemButton
          component={NavLink}
          to={item.path}
          end
          aria-label={item.label}
          sx={{
            borderRadius: 2,
            mb: 1,
            minHeight: 48,
            justifyContent: isSliderOpen
              ? 'flex-start'
              : 'center',
            px: isSliderOpen ? 2 : 0,
            '&.active': {
              backgroundColor: '#2563EB',
            },
            '&.active:hover': {
              backgroundColor: '#1D4ED8',
            },
            '&:hover': {
              backgroundColor: '#ffffff15',
            },
          }}
        >
          <ListItemIcon
            sx={{
              color: 'white',
              minWidth: isSliderOpen ? 40 : 0,
              justifyContent: 'center',
            }}
          >
            {item.icon}
          </ListItemIcon>

          {isSliderOpen && (
            <ListItemText primary={item.label} />
          )}
        </ListItemButton>
      </Tooltip>
    </ListItem>
  ))}
</List>
    </Drawer >
  )
}

export default Sidebar