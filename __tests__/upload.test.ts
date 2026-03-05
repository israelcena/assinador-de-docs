import { describe, it, expect, vi } from 'vitest'
import { POST } from '@/app/api/upload/route'

// Mock the auth hook
vi.mock('@/auth', () => ({
    auth: vi.fn(),
}))

describe('Upload API Route', () => {
    it('should return 401 if user is not authenticated', async () => {
        const { auth } = await import('@/auth')
        // @ts-ignore
        auth.mockResolvedValueOnce(null)

        const request = new Request('http://localhost:3000/api/upload', {
            method: 'POST',
        })

        const response = await POST(request)
        expect(response.status).toBe(401)
    })

    it('should return 400 if no file is provided', async () => {
        const { auth } = await import('@/auth')
        // @ts-ignore
        auth.mockResolvedValueOnce({ user: { email: 'test@example.com' } })

        const formData = new FormData()
        const request = new Request('http://localhost:3000/api/upload', {
            method: 'POST',
            body: formData,
        })

        const response = await POST(request)
        expect(response.status).toBe(400)
    })
})
