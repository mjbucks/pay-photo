import { useState, type FormEvent } from 'react'
import { ArrowRightIcon } from '../../components/icons/ArrowRightIcon'
import { inquiryImages } from '../../content/images/contact'
import * as S from './InquirySection.styled'

interface TextFieldProps {
  id: string
  label: string
  placeholder: string
  required?: boolean
  type?: string
}

function TextField({ id, label, placeholder, required, type = 'text' }: TextFieldProps) {
  return (
    <S.Field>
      <S.Label htmlFor={id}>
        {label}
        {required && ' *'}
      </S.Label>
      <S.Input id={id} name={id} type={type} placeholder={placeholder} required={required} />
    </S.Field>
  )
}

interface TextAreaFieldProps {
  id: string
  label: string
  placeholder: string
  required?: boolean
  rows?: number
}

function TextAreaField({ id, label, placeholder, required, rows = 2 }: TextAreaFieldProps) {
  return (
    <S.Field>
      <S.Label htmlFor={id}>
        {label}
        {required && ' *'}
      </S.Label>
      <S.TextArea id={id} name={id} placeholder={placeholder} required={required} rows={rows} />
    </S.Field>
  )
}

type SubmitStatus = 'idle' | 'sending' | 'success' | 'error'

const statusMessages: Record<SubmitStatus, string> = {
  idle: '',
  sending: '',
  success: 'Thank you! Your message is on its way — check your inbox for a confirmation.',
  error: 'Something went wrong sending your message. Please try again.',
}

/** The inquiry form section on the Contact page: a dark form panel flanked by scattered client photos. */
export function InquirySection() {
  const [status, setStatus] = useState<SubmitStatus>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')

    const response = await fetch(import.meta.env.VITE_CONTACT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    }).catch(() => null)

    if (response?.ok) {
      form.reset()
      setStatus('success')
    } else {
      setStatus('error')
    }
  }

  return (
    <S.Section>
      <S.Frame>
        <S.Intro>I&rsquo;d love to hear what you&rsquo;re dreaming up</S.Intro>

        <S.PhotosWrap>
          <S.PhotoRunning picture={inquiryImages.running.picture} alt={inquiryImages.running.alt} sizes="20vw" />
          <S.PhotoShoes picture={inquiryImages.shoes.picture} alt={inquiryImages.shoes.alt} sizes="17vw" />
          <S.PhotoProposal picture={inquiryImages.proposal.picture} alt={inquiryImages.proposal.alt} sizes="23vw" />
          <S.PhotoTraf picture={inquiryImages.traf.picture} alt={inquiryImages.traf.alt} sizes="14vw" />
          <S.PhotoRing picture={inquiryImages.ring.picture} alt={inquiryImages.ring.alt} sizes="20vw" />
          <S.PhotoFlowers picture={inquiryImages.flowers.picture} alt={inquiryImages.flowers.alt} sizes="14vw" />
          <S.PhotoHands picture={inquiryImages.hands.picture} alt={inquiryImages.hands.alt} sizes="20vw" />
          <S.PhotoSnow picture={inquiryImages.snow.picture} alt={inquiryImages.snow.alt} sizes="18vw" />
        </S.PhotosWrap>

        <S.Panel>
          <S.PanelHeading>tell me everything!</S.PanelHeading>
          <S.PanelText>
            Whether you are planning an intimate celebration, in search of fun senior photos, looking for the
            perfect anniversary gift or wanting to say hi , send me a message!
          </S.PanelText>

          <S.Form onSubmit={handleSubmit}>
            <S.Row>
              <TextField id="yourName" label="Your Name" placeholder="First & Last" required />
              <TextField id="partnerName" label="Your Partner’s Name" placeholder="First & Last" />
            </S.Row>

            <S.Row>
              <TextField
                id="phone"
                label="Phone Number"
                placeholder="Please enter your full name and any others"
                type="tel"
                required
              />
              <TextField id="email" label="Email Address" placeholder="hello@example.com" type="email" required />
            </S.Row>

            <S.Row>
              <TextField id="preferredDate" label="Preferred Date" placeholder="Autumn 2026, etc." />
              <TextField id="place" label="Place" placeholder="Optional" />
            </S.Row>

            <TextAreaField
              id="celebrating"
              label="What Are We Celebrating?"
              placeholder="A backyard wedding, senior photos, a positive pregnancy test..."
              required
            />

            <TextAreaField
              id="aboutYou"
              label="Tell Me About You"
              placeholder="As a story photographer, it helps if I know who I’m chatting with !"
            />

            <TextAreaField
              id="vision"
              label="What’s Your Vision?"
              placeholder="What are you planning? Send me the Pinterest board (if you have one), all the details you’ve gathered... I want to hear it all!"
              required
              rows={3}
            />

            <TextAreaField
              id="photographerSearch"
              label="Where Are You In The Photographer Search?"
              placeholder="I’m ready to book with you! I think you’re my girl, but have a few questions! Still looking around & gathering info! Just starting my search..."
              required
              rows={3}
            />

            <TextAreaField
              id="howDidYouFindMe"
              label="How Did You Find Me?"
              placeholder="Who or what am I to thank for sending you my way?"
              required
            />

            <S.Honeypot type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            <S.Actions>
              <S.SubmitButton type="submit" disabled={status === 'sending'}>
                Send it my way <ArrowRightIcon />
              </S.SubmitButton>
              <S.Status role="status">{statusMessages[status]}</S.Status>
            </S.Actions>

            <S.Note>BIG thank you in advance! I try to respond within 2-business days</S.Note>
          </S.Form>
        </S.Panel>
      </S.Frame>
    </S.Section>
  )
}
