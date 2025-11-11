"use client"
import React, { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import {
  Box,
  Stack,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Button,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material'
import PersonOutlineIcon from '@mui/icons-material/PersonOutline'
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline'

// Status chip
function StatusChip({ status }: { status?: string }) {
  const active = status?.toLowerCase() === 'available' || status?.toLowerCase() === 'active'
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        px: 1.2,
        py: 0.5,
        borderRadius: 2,
        background: active ? '#87A98D' : 'rgba(0,0,0,0.03)',
        color: active ? 'white' : '#666',
        fontSize: 15,
        width: '7vw',
        height: '4vh',
        textAlign: 'center',
      }}
    >
      {status ?? 'Unknown'}
    </Box>
  )
}

type Participant = {
  id: number | string
  name: string
  role?: string
  status?: string
}

type EventData = {
  name: string
  detail: string
  location: string
  date: string
  joining_code: string
  organizer_id: string
  event_id: number | string
}

export default function CreateRoomPage() {
  const router = useRouter()
  const params = useParams()
  const roomId = params?.roomId as string

  // Event & participants state
  const [event, setEvent] = useState<EventData | null>(null)
  const [loadingEvent, setLoadingEvent] = useState(true)
  const [eventError, setEventError] = useState<string | null>(null)

  const [participants, setParticipants] = useState<Participant[]>([])
  const [loadingParticipants, setLoadingParticipants] = useState(true)
  const [participantsError, setParticipantsError] = useState<string | null>(null)

  // Delete dialog state
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)

  // Fetch event info by roomId (event_id)
  useEffect(() => {
    if (!roomId) {
      setEventError('Room ID not found in URL.')
      setLoadingEvent(false)
      return
    }

    async function fetchEvent() {
      setLoadingEvent(true)
      setEventError(null)
      try {
        const res = await fetch(`http://localhost:8080/events/${eventId}`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          cache: 'no-store', // Ensure fresh data is always fetched
        })
        if (!res.ok) throw new Error(`Failed to fetch event: ${res.statusText}`)
        const data = await res.json()
        const eventData = data.data ?? data
        setEvent(eventData)
        // Store event_id in sessionStorage for consistency
        sessionStorage.setItem('event_id', String(eventData.event_id))
      } catch (err: any) {
        setEventError(err.message || 'Failed to fetch event')
      } finally {
        setLoadingEvent(false)
      }
    }

    fetchEvent()
  }, [roomId])
  const eventId = sessionStorage.getItem('event_id')
  console.log({eventId})

  // Fetch participants
  useEffect(() => {
    const eventId = sessionStorage.getItem('event_id')
    if (!eventId) {
      setEventError('Event ID not found. Please join the event first.')
      setLoadingEvent(false)
      return
    }
    

    async function fetchParticipants() {
      setLoadingParticipants(true)
      setParticipantsError(null)
      try {
        const res = await fetch(`http://localhost:8080/users/events/${eventId}`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          cache: 'no-store', // Ensure fresh data is always fetched
        })
        if (!res.ok) throw new Error(`Failed to fetch participants: ${res.statusText}`)
        const data = await res.json()
        const responseData = data.data ?? data
        if (Array.isArray(responseData)) {
          const normalized: Participant[] = responseData.map((p: any, i: number) => ({
            id: p.id ?? i,
            name: p.name ?? p.fullName ?? `User ${i + 1}`,
            role: p.role ?? 'Participant',
            status: p.status ?? 'Unavailable',
          }))
          setParticipants(normalized)
        } else {
          console.warn('API response for participants is not an array:', responseData)
          setParticipants([])
        }
      } catch (err: any) {
        setParticipantsError(err.message || 'Failed to fetch participants')
      } finally {
        setLoadingParticipants(false)
      }
    }

    fetchParticipants()
  }, [eventId])

  const handleLeaveRoom = () => {
    sessionStorage.removeItem('event_id')
    router.push('/join')
  }

  const handleDeleteEvent = async () => {
    if (!roomId) return
    setDeleting(true)
    try {
      const res = await fetch(`http://localhost:8080/events/${eventId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
      })
      if (!res.ok) throw new Error(`Failed to delete event: ${res.statusText}`)
      
      // Clear session and redirect
      sessionStorage.removeItem('event_id')
      router.push('/create')
    } catch (err: any) {
      alert(err.message || 'Failed to delete event')
    } finally {
      setDeleting(false)
      setDeleteDialogOpen(false)
    }
  }

  return (
    <Stack direction="row" sx={{ minHeight: '100vh', bgcolor: '#56796F' }}>
      <Box component="main" sx={{ flex: 1, p: 4 }}>
        <Box display="flex" flexDirection="row" alignItems="center" justifyContent="space-between">
          <Box display="flex" flexDirection="column" mr="2%">
            <Typography
              variant="h4"
              sx={{ mb: 1, fontSize: '3rem', mt: 2, color: '#fff' }}
            >
              Event Participants
            </Typography>

            {/* Event info */}
            {loadingEvent ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CircularProgress size={20} sx={{ color: '#fff' }} />
                <Typography sx={{ color: '#fff' }}>Loading event...</Typography>
              </Box>
            ) : eventError ? (
              <Typography color="error">{eventError}</Typography>
            ) : event ? (
              <Box sx={{ mt: 1, color: '#fff' }}>
                <Typography variant="h6">{event.name}</Typography>
                <Typography>{event.location}</Typography>
                <Typography>{new Date(event.date).toLocaleString()}</Typography>
                <Typography>{event.detail}</Typography>
                <Typography>Joining Code: {event.joining_code}</Typography>
              </Box>
            ) : null}
          </Box>

          <Box display="flex" flexDirection="column" gap={2}>
            <Button
              type="button"
              variant="contained"
              onClick={() => setDeleteDialogOpen(true)}
              sx={{
                bgcolor: '#d32f2f',
                height: '60px',
                width: '180px',
                color: '#fff',
                fontSize: '1.5rem',
                textTransform: 'none',
                '&:hover': { bgcolor: '#b71c1c' },
              }}
            >
              Delete Event
            </Button>
          </Box>
        </Box>

        {/* Participants table */}
        <Box sx={{ px: 3, pb: 4, bgcolor: '#fff', borderRadius: 5, p: 2, mt: 3 }}>
          <TableContainer
            component={Paper}
            sx={{ width: '100%', boxShadow: 0, borderRadius: 1, overflow: 'auto', maxHeight: '70vh' }}
          >
            <Table sx={{ width: '100%' }} stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontSize: '1.5rem' }}>Name</TableCell>
                  <TableCell sx={{ fontSize: '1.5rem' }}>Role</TableCell>
                  <TableCell sx={{ fontSize: '1.5rem' }}>Status</TableCell>
                  <TableCell align="center" sx={{ fontSize: '1.5rem' }}>
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loadingParticipants ? (
                  <TableRow>
                    <TableCell colSpan={4} sx={{ textAlign: 'center', py: 4 }}>
                      <CircularProgress />
                    </TableCell>
                  </TableRow>
                ) : participantsError ? (
                  <TableRow>
                    <TableCell colSpan={4} sx={{ textAlign: 'center', py: 4 }}>
                      <Typography color="error">{participantsError}</Typography>
                    </TableCell>
                  </TableRow>
                ) : participants.length > 0 ? (
                  participants.map((p) => (
                    <TableRow key={String(p.id)} hover>
                      <TableCell>{p.name}</TableCell>
                      <TableCell>{p.role}</TableCell>
                      <TableCell>
                        <StatusChip status={p.status} />
                      </TableCell>
                      <TableCell align="center">
                        <IconButton>
                          <PersonOutlineIcon />
                        </IconButton>
                        <IconButton>
                          <ChatBubbleOutlineIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} sx={{ textAlign: 'center', py: 4 }}>
                      No participants yet.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Box>

      {/* Delete confirmation dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>Delete Event?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this event? This action cannot be undone.
            All participants will be removed from the event.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)} disabled={deleting}>
            Cancel
          </Button>
          <Button 
            onClick={handleDeleteEvent} 
            color="error" 
            variant="contained"
            disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  )
}