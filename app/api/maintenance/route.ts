export const dynamic = 'force-dynamic'

const API_URL = 'http://127.0.0.1:8000/maintenance'

export async function GET() {
  try {
    const response = await fetch(API_URL, {
      cache: 'no-store',
    })

    const data = await response.json()

    return Response.json(data, {
      status: response.status,
    })
  } catch (error) {
    console.error('Maintenance GET failed:', error)

    return Response.json(
      {
        success: false,
        total: 0,
        records: [],
        message: 'Python API is not available.',
      },
      { status: 503 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
      cache: 'no-store',
    })

    const data = await response.json()

    return Response.json(data, {
      status: response.status,
    })
  } catch (error) {
    console.error('Maintenance POST failed:', error)

    return Response.json(
      {
        success: false,
        message: 'Python API is not available.',
      },
      { status: 503 }
    )
  }
}