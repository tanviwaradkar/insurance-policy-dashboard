import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import IconButton from '@mui/material/IconButton'
import MenuIcon from '@mui/icons-material/Menu'
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined'
import Typography from '@mui/material/Typography'
import Badge from '@mui/material/Badge'
import { useLocation } from 'react-router-dom'
import { menuItems } from '../../config/menuItems'
import Stack from '@mui/material/Stack'
import Avatar from '@mui/material/Avatar'
import Divider from '@mui/material/Divider'
interface HeaderProps{
    toggleSlider:()=>void
}
function Header({toggleSlider}:HeaderProps) {
    const location = useLocation();
    const unreadNotifications = 0
    const currentMenu = menuItems.find((item) => item.path === location.pathname)
    return (
        <AppBar
            position="static"
            elevation={0}
            sx={{
                backgroundColor: 'white',
                color: '#0F172A',
                borderBottom: '1px solid #E2E8F0',
            }}
        >
            <Toolbar>
                <IconButton
                    edge="start"
                    color="inherit"
                    aria-label="toggle sidebar"
                    sx={{ mr: 2 }}
                    onClick={toggleSlider}
                >
                    <MenuIcon />
                </IconButton>

                <Typography
                    variant="h6"
                    component="div"
                    sx={{
                        fontWeight: 600,
                        flexGrow: 1,
                    }}
                >
                    {currentMenu?.label ?? 'Policy Compare'}
                </Typography>
                <IconButton
                    color="inherit"
                    aria-label="Notifications"
                >
                    <Badge
                        variant="dot"
                        color="primary"
                        invisible={unreadNotifications === 0}
                    >
                        <NotificationsOutlinedIcon />
                    </Badge>
                </IconButton>
                <Divider
                    orientation="vertical"
                    flexItem
                    sx={{ mx: 2, my: 2 }}
                />

                <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{ alignItems: 'center' }}
                >
                    <Avatar
                        sx={{
                            bgcolor: '#DBEAFE',
                            color: '#2563EB',
                            width: 40,
                            height: 40,
                            fontWeight: 600,
                            fontSize: 16,
                        }}
                    >
                        TW
                    </Avatar>

                    <Stack>
                        <Typography
                            variant="body2"
                            sx={{ fontWeight: 600 }}
                        >
                            Tanvi Waradkar
                        </Typography>

                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            Underwriter
                        </Typography>
                    </Stack>
                </Stack>
            </Toolbar>
        </AppBar>
    )
}

export default Header