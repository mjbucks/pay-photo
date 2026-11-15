const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

const fields = [
  { key: 'yourName', column: 'your_name', label: 'Your Name', required: true },
  { key: 'partnerName', column: 'partner_name', label: 'Your Partner’s Name', required: false },
  { key: 'phone', column: 'phone', label: 'Phone Number', required: true },
  { key: 'email', column: 'email', label: 'Email Address', required: true },
  { key: 'preferredDate', column: 'preferred_date', label: 'Preferred Date', required: false },
  { key: 'place', column: 'place', label: 'Place', required: false },
  { key: 'celebrating', column: 'celebrating', label: 'What Are We Celebrating?', required: true },
  { key: 'aboutYou', column: 'about_you', label: 'Tell Me About You', required: false },
  { key: 'vision', column: 'vision', label: 'What’s Your Vision?', required: true },
  {
    key: 'photographerSearch',
    column: 'photographer_search',
    label: 'Where Are You In The Photographer Search?',
    required: true,
  },
  { key: 'howDidYouFindMe', column: 'how_did_you_find_me', label: 'How Did You Find Me?', required: true },
] as const

type Submission = Record<(typeof fields)[number]['key'], string>

const MAX_FIELD_LENGTH = 5000
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function parseSubmission(body: Record<string, unknown>): Submission | null {
  const submission = {} as Submission
  for (const field of fields) {
    const raw = body[field.key]
    const value = typeof raw === 'string' ? raw.trim() : ''
    if (value.length > MAX_FIELD_LENGTH || (field.required && !value)) return null
    submission[field.key] = value
  }
  return EMAIL_PATTERN.test(submission.email) ? submission : null
}

async function saveSubmission(submission: Submission) {
  const secretKey = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS')!).default
  const row = Object.fromEntries(fields.map((field) => [field.column, submission[field.key] || null]))

  const response = await fetch(`${Deno.env.get('SUPABASE_URL')}/rest/v1/contact_submissions`, {
    method: 'POST',
    headers: { apikey: secretKey, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify(row),
  })
  if (!response.ok) throw new Error(`Saving submission failed: ${response.status} ${await response.text()}`)
}

async function sendEmails(submission: Submission) {
  const from = Deno.env.get('FROM_EMAIL')!
  const details = fields
    .filter((field) => submission[field.key])
    .map((field) => `${field.label}\n${submission[field.key]}`)
    .join('\n\n')
  const firstName = submission.yourName.split(/\s+/)[0]

  const response = await fetch('https://api.resend.com/emails/batch', {
    method: 'POST',
    headers: { Authorization: `Bearer ${Deno.env.get('RESEND_API_KEY')}`, 'Content-Type': 'application/json' },
    body: JSON.stringify([
      {
        from,
        to: Deno.env.get('NOTIFY_EMAILS')!.split(',').map((address) => address.trim()),
        reply_to: submission.email,
        subject: `New inquiry from ${submission.yourName}`,
        text: details,
      },
      {
        from,
        to: submission.email,
        subject: 'Thanks for reaching out!',
        text: `Hi ${firstName},\n\nThank you so much for your message! I try to respond within 2 business days. Below is a copy of what you sent.\n\n— Payton\n\n${details}`,
      },
    ]),
  })
  if (!response.ok) throw new Error(`Sending emails failed: ${response.status} ${await response.text()}`)
}

function respond(status: number) {
  return new Response(null, { status, headers: corsHeaders })
}

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return respond(204)
  if (request.method !== 'POST') return respond(405)

  const body = await request.json().catch(() => null)
  if (typeof body !== 'object' || body === null) return respond(400)

  // Honeypot: the hidden `website` field is only ever filled in by bots. Pretend success so they move on.
  if (body.website) return respond(200)

  const submission = parseSubmission(body)
  if (!submission) return respond(400)

  try {
    await saveSubmission(submission)
    await sendEmails(submission)
    return respond(200)
  } catch (error) {
    console.error(error)
    return respond(500)
  }
})
