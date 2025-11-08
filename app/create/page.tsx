'use client'

import React, { useState } from 'react'
import { Box, Button, Paper, TextField, Typography } from '@mui/material'
import { useRouter } from 'next/navigation'

export default function CreatePage() {
  const [roomName, setRoomName] = useState('')
  const [capacity, setCapacity] = useState('')
  const router = useRouter()

  // Helper function to generate random 6-character room ID
  const generateRoomId = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    let result = ''
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return result
  }

  const handleCreate = (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!roomName.trim() || !capacity.trim()) return

    const roomId = generateRoomId()
    console.log(`Created room: ${roomName} (${capacity} capacity) with ID: ${roomId}`)

    // 🚀 Redirect to /create/[roomId]
    router.push(`/create/${roomId}`)
  }

  return (
    <Box
      component="main"
      sx={{
        height: '100vh',
        width: '100vw',
        display: 'flex',
        bgcolor: '#5b756c',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Box textAlign="center" sx={{ transform: 'translateY(-6px)' }}>
        <Typography
          variant="h3"
          sx={{
            fontFamily: 'serif',
            color: '#fff',
            mb: 4,
            fontWeight: 600,
            letterSpacing: 0.5,
          }}
        >
          Connext
        </Typography>

        <Paper
          elevation={3}
          sx={{
            display: 'inline-block',
            p: 2,
            px: 3,
            borderRadius: 1,
            backgroundColor: 'rgba(255,255,255,0.97)',
            minWidth: 320,
          }}
        >
          <form onSubmit={handleCreate}>
            <TextField
              variant="outlined"
              placeholder="Room Name"
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              fullWidth
              sx={{
                mb: 1.5,
                '& .MuiOutlinedInput-root': { borderRadius: '6px' },
              }}
              InputProps={{ style: { background: '#fff' } }}
            />

            <TextField
              variant="outlined"
              placeholder="Capacity"
              type="number"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              fullWidth
              sx={{
                mb: 1.5,
                '& .MuiOutlinedInput-root': { borderRadius: '6px' },
              }}
              InputProps={{ style: { background: '#fff' } }}
            />

            <Button
              type="submit"
              fullWidth
              sx={{
                mt: 0.5,
                backgroundColor: '#8aa79b',
                color: '#fff',
                textTransform: 'none',
                '&:hover': { backgroundColor: '#7d9b87' },
              }}
              onClick={(e) => handleCreate(e)}
            >
              Create
            </Button>
          </form>
        </Paper>
      </Box>
    </Box>
  )
}
