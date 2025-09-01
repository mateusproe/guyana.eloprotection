import { NextRequest, NextResponse } from 'next/server'

interface LeadData {
  area: number
  unit: 'm2' | 'ft2'
  fullName: string
  email: string
  phone: string
  company?: string
  country: string
  city: string
  website?: string
}

// Simple email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Phone validation: 8-20 digits only
const phoneRegex = /^\d{8,20}$/

export async function POST(request: NextRequest) {
  try {
    const body: LeadData = await request.json()

    // Validate required fields
    if (!body.fullName || typeof body.fullName !== 'string' || body.fullName.trim().length === 0) {
      return NextResponse.json(
        { ok: false, message: 'Full name is required' },
        { status: 400 }
      )
    }

    if (!body.email || typeof body.email !== 'string' || !emailRegex.test(body.email)) {
      return NextResponse.json(
        { ok: false, message: 'Valid email is required' },
        { status: 400 }
      )
    }

    if (!body.phone || typeof body.phone !== 'string' || !phoneRegex.test(body.phone)) {
      return NextResponse.json(
        { ok: false, message: 'Phone must contain 8-20 digits only' },
        { status: 400 }
      )
    }

    if (typeof body.area !== 'number' || body.area < 0) {
      return NextResponse.json(
        { ok: false, message: 'Area must be a number greater than or equal to 0' },
        { status: 400 }
      )
    }

    if (!body.unit || (body.unit !== 'm2' && body.unit !== 'ft2')) {
      return NextResponse.json(
        { ok: false, message: 'Unit must be either m2 or ft2' },
        { status: 400 }
      )
    }

    if (!body.country || typeof body.country !== 'string' || body.country.trim().length === 0) {
      return NextResponse.json(
        { ok: false, message: 'Country is required' },
        { status: 400 }
      )
    }

    if (!body.city || typeof body.city !== 'string' || body.city.trim().length === 0) {
      return NextResponse.json(
        { ok: false, message: 'City is required' },
        { status: 400 }
      )
    }

    // Honeypot validation - website field should be empty
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: false, message: 'Invalid submission detected' },
        { status: 400 }
      )
    }

    // Prepare data for n8n - trying different formats
    const n8nPayload = {
      nome: body.fullName.trim(),
      email: body.email.trim(),
      telefone: body.phone,
      empresa: body.company?.trim() || '',
      pais: body.country.trim(),
      cidade: body.city.trim(),
      area: body.area,
      unidade: body.unit,
      // Also include English versions
      fullName: body.fullName.trim(),
      phone: body.phone,
      company: body.company?.trim() || '',
      country: body.country.trim(),
      city: body.city.trim(),
      unit: body.unit
    }

    // Send to n8n webhook
    console.log('Sending to n8n:', JSON.stringify(n8nPayload, null, 2))
    
    const n8nResponse = await fetch('https://n8n.unadigital.dev/webhook/elo-lead', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(n8nPayload)
    })

    const n8nResponseText = await n8nResponse.text()
    console.log('n8n response status:', n8nResponse.status)
    console.log('n8n response body:', n8nResponseText)

    if (!n8nResponse.ok) {
      console.error('n8n webhook error:', n8nResponse.status, n8nResponse.statusText)
      return NextResponse.json(
        { ok: false, message: 'Failed to process lead. Please try again later.' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      ok: true,
      message: 'Lead received'
    })

  } catch (error) {
    console.error('API route error:', error)
    return NextResponse.json(
      { ok: false, message: 'Internal server error. Please try again later.' },
      { status: 500 }
    )
  }
}

// Handle other HTTP methods
export async function GET() {
  return NextResponse.json(
    { ok: false, message: 'Method not allowed' },
    { status: 405 }
  )
}

