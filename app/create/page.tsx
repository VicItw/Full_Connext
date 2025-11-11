'use client'
import React, { useState } from 'react'
import { Box, Button, Paper, TextField, Typography } from '@mui/material'
import { useRouter } from 'next/navigation'
import createEvent from '@/app/libs/createEvent';

export default function CreatePage() {
  const [name, setName] = useState('')
  const [detail, setDetail] = useState('')
  const [location, setLocation] = useState('')
  const [date, setDate] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleCreate = async (e?: React.FormEvent) => {
    e?.preventDefault()
    setError('')

    if (!name || !detail || !location || !date) {
      setError('Please fill in all fields')
      return
    }

    setLoading(true)
    try {
      const data = await createEvent(name, detail, location, date);
      
      const { event_id, joining_code } = data;
      
      console.log('Event created - ID:', event_id, 'Code:', joining_code)
      
      if (!event_id) {
        throw new Error('No event_id returned from server')
      }
      // const response = await joinEvent(trimmedRoomId);
      // const eventId = response.data.event_id;

      sessionStorage.setItem('event_id', event_id.toString());
      
      // Redirect to /create/[event_id]
      router.push(`/create/${joining_code}`)
    } catch (err: any) {
      console.error('Error:', err)
      setError(err?.message || 'Something went wrong')
    } finally {
      setLoading(false)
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
              placeholder="Event Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
              sx={{ mb: 1.5 }}
            />
            <TextField
              variant="outlined"
              placeholder="Detail"
              value={detail}
              onChange={(e) => setDetail(e.target.value)}
              fullWidth
              sx={{ mb: 1.5 }}
            />
            <TextField
              variant="outlined"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              fullWidth
              sx={{ mb: 1.5 }}
            />
            <TextField
              variant="outlined"
              type="datetime-local"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              fullWidth
              sx={{ mb: 1.5 }}
              InputLabelProps={{ shrink: true }}
            />
            {error && (
              <Typography color="error" sx={{ mb: 1 }}>
                {error}
              </Typography>
            )}
            <Button
              type="submit"
              fullWidth
              disabled={loading}
              sx={{
                mt: 0.5,
                backgroundColor: '#8aa79b',
                color: '#fff',
                textTransform: 'none',
                '&:hover': { backgroundColor: '#7d9b87' },
              }}
            >
              {loading ? 'Creating...' : 'Create Event'}
            </Button>
          </form>
        </Paper>
      </Box>
    </Box>
  )
}