import { Box, List, ListItemButton, ListItemText, Paper } from '@mui/material'
import React from 'react'
import { Link, Outlet } from 'react-router'

export default function ProfileLayout() {
  return (
    <Box sx={{
        display:'grid',
        gridTemplateColumns: {xs: "1fr", md: "250px 1fr"},
        gap: 2,
        py: 2,
    }}>
        <Paper>
            <List>
                <ListItemButton component={Link} to="/profile">
                    <ListItemText primary="my Profile" />
                </ListItemButton>
                    <ListItemButton component={Link} to="/profile/orders">
                    <ListItemText primary="Orders" />
                </ListItemButton>
            </List>
        </Paper>
        <Paper>
            <Outlet/>
        </Paper>

    </Box>
  )
}
