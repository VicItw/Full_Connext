'use client'

import * as React from 'react'
import { useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { Gloock, Gantari } from 'next/font/google'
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
} from '@mui/material'
import PersonOutlineIcon from '@mui/icons-material/PersonOutline'
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline'

// Fonts
const gloock = Gloock({ subsets: ['latin'], weight: '400' })
const gantari400 = Gantari({ subsets: ['latin'], weight: '400' })

// Small status chip
function StatusChip({ status }: { status: string }) {
  const active = status.toLowerCase() === 'available' || status.toLowerCase() === 'active'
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
      {status}
    </Box>
  )
}

type Participant = {
  id: number
  name: string
  role: string
  status: string
}

export default function RoomParticipantsPageClient() {
  const params = useParams()
  const router = useRouter()
  const roomId = (params as { roomId?: string } | null)?.roomId ?? ''

  useEffect(() => {
    if (roomId && roomId.length !== 6) {
      console.warn('Invalid roomId in URL:', roomId)
    }
  }, [roomId, router])

  const valid = roomId.length === 6

  const handleLeaveRoom = () => {
    localStorage.removeItem('lastRoomId')
    router.push('/create')
  }

  const participants: Participant[] = [
    { id: 1, name: 'John Samson (You)', role: 'Organizer', status: 'Available' },
    { id: 2, name: 'Pauline Pearlwood', role: 'Organizer', status: 'Available' },
    { id: 3, name: 'Justin Kumber', role: 'Participant', status: 'Unavailable' },
    { id: 4, name: 'Aaron Sonsi', role: 'Participant', status: 'Available' },
    { id: 5, name: 'Jake Schan', role: 'Participant', status: 'Available' },
    { id: 6, name: 'Lara Benson', role: 'Participant', status: 'Unavailable' },
    { id: 7, name: 'Mark Reddington', role: 'Participant', status: 'Available' },
    { id: 8, name: 'Sophie Turner', role: 'Participant', status: 'Available' },
    { id: 9, name: 'Ethan Clark', role: 'Participant', status: 'Unavailable' },
    { id: 10, name: 'Olivia White', role: 'Participant', status: 'Available' },
    { id: 11, name: 'Lucas Grey', role: 'Participant', status: 'Available' },
    { id: 12, name: 'Mia King', role: 'Participant', status: 'Unavailable' },
    { id: 13, name: 'Noah Parker', role: 'Participant', status: 'Available' },
    { id: 14, name: 'Emma Watson', role: 'Participant', status: 'Available' },
    { id: 15, name: 'Liam Johnson', role: 'Participant', status: 'Unavailable' },
    { id: 16, name: 'Ava Brown', role: 'Participant', status: 'Available' },
    { id: 17, name: 'James Wilson', role: 'Participant', status: 'Available' },
    { id: 18, name: 'Isabella Martinez', role: 'Participant', status: 'Unavailable' },
    { id: 19, name: 'Benjamin Lee', role: 'Participant', status: 'Available' },
    { id: 20, name: 'Charlotte Davis', role: 'Participant', status: 'Available' },
  ]

  return (
    <Stack direction="row" sx={{ minHeight: '100vh', bgcolor: '#56796F' }}>
      <Box component="main" sx={{ flex: 1, p: 4 }}>
        {!valid ? (
          <Box sx={{ bgcolor: '#fff', p: 6, borderRadius: 1 }}>
            <Typography variant="h6" color="error">
              Invalid room id.
            </Typography>
            <Typography variant="body2">
              Room id must be a 6-character string in the URL.
            </Typography>
          </Box>
        ) : (
          <Box sx={{ p: 0 }}>
            <Box display="flex" flexDirection="row">
              <Box display="flex" flexDirection="column" mr="2%">
                <Typography
                  variant="h4"
                  className={gloock.className}
                  sx={{
                    mb: 1,
                    fontSize: '3rem',
                    mt: 2,
                    color: '#fff',
                    fontFamily: gloock.style.fontFamily,
                  }}
                >
                  Event Participants
                </Typography>
                <Typography
                  sx={{
                    mb: 2,
                    fontSize: '1.5rem',
                    color: '#fff',
                    fontFamily: gloock.style.fontFamily,
                  }}
                >
                  Room ID: {roomId}
                </Typography>
                <Typography
                  sx={{
                    mb: 2,
                    fontSize: '1.5rem',
                    color: '#fff',
                    fontFamily: gloock.style.fontFamily,
                    mt: -2
                  }}
                >
                  Capacity: 20/50
                </Typography>

              </Box>
              <Button
                type="submit"
                variant="contained"
                onClick={handleLeaveRoom}
                // fullWidth
                sx={{ bgcolor: '#F1F0CC', height:'60px', width:"12%", alignSelf:"center", color: '#384F52', fontFamily: 'Gloock, sans-serif', fontSize: '1.5rem', textTransform: 'none', mb:3}}
              >
              Delete Room
              </Button>
            </Box>

            <Box sx={{ px: 3, pb: 4, bgcolor: '#fff', borderRadius: 5, p: 2 }}>
              <TableContainer
                component={Paper}
                sx={{
                  width: '100%',
                  boxShadow: 0,
                  borderRadius: 1,
                  overflow: 'auto',
                  maxHeight: 'calc(80vh - 200px)',
                }}
              >
                <Table
                  sx={{ width: '100%', fontFamily: gantari400.style.fontFamily }}
                  aria-label="participants table"
                  stickyHeader
                >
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
                    {participants.map((p) => (
                      <TableRow key={p.id} hover>
                        <TableCell component="th" scope="row" sx={{ fontSize: '1rem' }}>
                          {p.name}
                        </TableCell>
                        <TableCell sx={{ fontSize: '1rem' }}>{p.role}</TableCell>
                        <TableCell sx={{ fontSize: '1rem' }}>
                          <StatusChip status={p.status} />
                        </TableCell>
                        <TableCell align="center" sx={{ fontSize: '1rem' }}>
                          <IconButton aria-label="profile">
                            <PersonOutlineIcon />
                          </IconButton>
                          <IconButton aria-label="chat">
                            <ChatBubbleOutlineIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </Box>
        )}
      </Box>
    </Stack>
  )
}
