
import { NextRequest, NextResponse } from 'next/server'
import { headers } from 'next/headers'

export async function POST(request: NextRequest) {
  try {
    // 1️⃣ Read incoming body
    const body = await request.json()
    console.log('[api/join] incoming body:', body)

    // 2️⃣ Get token from Authorization header
    const headersList = await headers();
    console.log('Headers object:', headersList);
    const authHeader = headersList.get('authorization')
    console.log({authHeader})
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      console.error('[api/join] missing Authorization header')
      return NextResponse.json({ error: 'Missing token' }, { status: 401 })
    }

    // 3️⃣ Map client body to backend expected format

    const backendBody = {
      event_id: body.event_id,
      joining_code: body.joining_code 
    }

    console.log('[api/join] proxying to backend with body:', backendBody)
    const backendRes = await fetch('http://127.0.0.1:8080/events/join', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': authHeader // forward token
      },
      body: JSON.stringify(backendBody)
    })

    const contentType = backendRes.headers.get('content-type') || ''
    let data: any

    if (contentType.includes('application/json')) {
      data = await backendRes.json()
    } else {
      const text = await backendRes.text()
      console.error('[api/join] backend returned non-JSON:', text)
      // Note: Using backendRes.status here is generally safer than 500 for non-JSON responses
      return NextResponse.json({ error: text || 'Backend returned non-JSON response' }, { status: backendRes.status || 500 })
    }

    if (!backendRes.ok) {
      console.error('[api/join] backend error:', data)
      return NextResponse.json({ error: data.error || data.text || 'Join failed' }, { status: backendRes.status })
    }

    return NextResponse.json(data)
  } catch (err: any) {
    console.error('[api/join] internal error:', err)
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 })
  }
}