import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function ForgotPassword() {
    const [email, setEmail] = useState('')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log('Forgot Password:', { email })
    }

    return (
        <div className="min-h-screen bg-background">
            <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-12 sm:px-6 lg:px-8">
                <div className="w-full max-w-md">
                    {/* Forgot Password Card */}
                    <div className="bg-card border border-border rounded-2xl p-8 sm:p-10">
                        {/* Header */}
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-bold text-foreground mb-2">
                                Forgot Password
                            </h1>
                            <p className="text-muted-foreground text-sm">
                                Enter your email address and we'll send you a link to reset your password
                            </p>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Email Field */}
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-foreground">
                                    Email
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="Enter your email address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="h-11 mt-2"
                                />
                            </div>

                            {/* Submit Button */}
                            <Button
                                type="submit"
                                variant="purple"
                                className="w-full h-11 text-base font-semibold"
                                size="lg"
                            >
                                Send Reset Link
                            </Button>
                        </form>

                        {/* Back to Login Link */}
                        <div className="mt-6 text-center">
                            <p className="text-sm text-muted-foreground">
                                Remember your password?{' '}
                                <Link
                                    to="/login"
                                    className="text-primary font-medium hover:underline transition-colors"
                                >
                                    Back to Login
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
