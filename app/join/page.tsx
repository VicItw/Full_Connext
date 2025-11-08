'use client'

import React, { useState, useEffect } from 'react'
import { Box, Button, Paper, TextField, Typography } from '@mui/material'
import { useRouter, usePathname } from 'next/navigation'

export default function JoinPage() {
  const [roomId, setRoomId] = useState('')
  const router = useRouter()
  const pathname = usePathname() ?? '/'

  useEffect(() => {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token')
    if (!token) {
      router.replace('/login')
      return
    }

    // 2️⃣ Redirect to last room if exactly on /join
    if (pathname === '/join' || pathname === '/join/') {
      const lastRoomId = localStorage.getItem('lastRoomId')
      if (lastRoomId) {
        router.replace(`/join/${lastRoomId}`)
      }
    }
  }, [pathname, router])

  const handleJoin = async (e?: React.FormEvent) => {
    e?.preventDefault()
    const trimmedRoomId = roomId.trim()
    if (!trimmedRoomId) return

    const token = localStorage.getItem('token') || sessionStorage.getItem('token')
    if (!token) {
      // This should ideally not happen if useEffect runs, but it's a good safeguard
      router.replace('/login')
      return
    }

    try {
      const res = await fetch('/api/join', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          event_id: 1,// adjust dynamically if needed
          // 'joining_code' is the correct key for the API route
          joining_code: trimmedRoomId
        })
      })

      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error || `Join failed with status ${res.status}`)
      }

      // Success - Save last room and redirect
      localStorage.setItem('lastRoomId', trimmedRoomId)
      router.push(`/join/${trimmedRoomId}`)
    } catch (err: any) {
      alert(err.message || 'Unknown error')
    }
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
        justifyContent: 'center'
      }}
    >
      <Box textAlign="center" sx={{ transform: 'translateY(-6px)' }}>
        <Typography variant="h3" sx={{ color: '#fff', mb: 4 }}>Connext</Typography>

        <Paper
          elevation={3}
          sx={{
            display: 'inline-block',
            p: 2,
            px: 3,
            borderRadius: 1,
            backgroundColor: 'rgba(255,255,255,0.97)',
            minWidth: 320
          }}
        >
          <form onSubmit={handleJoin}>
            <TextField
              variant="outlined"
              placeholder="Room ID"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              fullWidth
              sx={{ mb: 1.5 }}
            />

            <Button
              type="submit"
              fullWidth
              sx={{ backgroundColor: '#8aa79b', color: '#fff', '&:hover': { backgroundColor: '#7d9b87' } }}

            >
              Join
            </Button>
          </form>
        </Paper>
      </Box>
    </Box>
  )
}