import styled from 'styled-components'

const Wrapper = styled.div`
  min-height: 100svh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 2rem;
`

// Shown on routes whose page design hasn't been provided yet.
export function NotBuiltNotice() {
  return (
    <Wrapper>
      <p>Page not built yet.</p>
    </Wrapper>
  )
}
