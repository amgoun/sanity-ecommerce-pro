import { NextRequest, NextResponse } from 'next/server'
import { createClient } from 'next-sanity'

const SETTINGS_DOC_ID = 'siteSettings'

function getWriteClient() {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET
  const token = process.env.SANITY_API_TOKEN
  const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-04-04'

  if (!projectId || !dataset) {
    throw new Error('Missing Sanity environment variables')
  }

  return createClient({ projectId, dataset, apiVersion, token, useCdn: false })
}

export async function GET() {
  try {
    const client = getWriteClient()
    const settings = await client.fetch(
      `*[_type == "siteSettings" && _id == $id][0]{
        heroType,
        heroVideoUrl,
        heroTitle,
        heroSubtitle,
        heroCtaLabel,
        heroCtaHref,
        heroFixedImage
      }`,
      { id: SETTINGS_DOC_ID }
    )
    return NextResponse.json(settings ?? { heroType: 'default' })
  } catch (error) {
    console.error('GET hero-settings error:', error)
    return NextResponse.json({ heroType: 'default' })
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json()
    const { heroType, heroVideoUrl, heroTitle, heroSubtitle, heroCtaLabel, heroCtaHref } = body

    const client = getWriteClient()

    await client.createOrReplace({
      _id: SETTINGS_DOC_ID,
      _type: 'siteSettings',
      heroType: heroType ?? 'default',
      ...(heroVideoUrl !== undefined && { heroVideoUrl }),
      ...(heroTitle !== undefined && { heroTitle }),
      ...(heroSubtitle !== undefined && { heroSubtitle }),
      ...(heroCtaLabel !== undefined && { heroCtaLabel }),
      ...(heroCtaHref !== undefined && { heroCtaHref }),
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('PUT hero-settings error:', error)
    return NextResponse.json({ error: 'Failed to save settings' }, { status: 500 })
  }
}
