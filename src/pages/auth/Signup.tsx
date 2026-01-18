import { Link } from 'react-router-dom'
import { OnboardingProvider } from '@/contexts/OnboardingContext'
import { MultiStepSignup } from '@/components/onboarding/MultiStepSignup'

export function Signup() {
    return (
        <OnboardingProvider>
            <div className="min-h-screen bg-background">
                <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-12 sm:px-6 lg:px-8">
                    <MultiStepSignup />
                </div>

                {/* Login Link */}
                <div className="text-center pb-8">
                    <p className="text-sm text-muted-foreground">
                        Already have an account?{' '}
                        <Link
                            to="/login"
                            className="text-primary font-medium hover:underline transition-colors"
                        >
                            Login
                        </Link>
                    </p>
                </div>
            </div>
        </OnboardingProvider>
    )
}
