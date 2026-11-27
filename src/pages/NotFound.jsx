import { Button, Container } from '../components/ui'

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-28 text-center">
      <p className="font-display text-7xl font-extrabold text-brand-100">404</p>
      <h1 className="mt-4 font-display text-3xl font-bold text-navy">Page not found</h1>
      <p className="mt-3 max-w-md text-slate-600">Sorry, we couldn’t find the page you’re looking for. It may have moved or no longer exists.</p>
      <div className="mt-8 flex gap-3">
        <Button to="/">Back to home</Button>
        <Button to="/courses" variant="outline">Browse courses</Button>
      </div>
    </Container>
  )
}
