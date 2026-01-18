import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ProgressBar } from '@/components/ProgressBar'
import { useOnboarding } from '@/contexts/OnboardingContext'
import { Step1 } from './steps/Step1'
import { Step2 } from './steps/Step2'
import { Step3 } from './steps/Step3'

export function MultiStepSignup() {
    const {
        currentStep,
        formData,
        nextStep,
        prevStep,
        submitForm,
        goToStep,
    } = useOnboarding()
    const [isSubmitting, setIsSubmitting] = useState(false)

    const validateStep = (step: number): boolean => {
        switch (step) {
            case 1:
                return (
                    formData.step1.firstName.trim() !== '' &&
                    formData.step1.lastName.trim() !== ''
                )
            case 2:
                return (
                    formData.step2.mobileNumber.trim() !== '' &&
                    formData.step2.email.trim() !== '' &&
                    formData.step2.email.includes('@') &&
                    formData.step2.country.trim() !== '' &&
                    formData.step2.state.trim() !== '' &&
                    formData.step2.pincode.trim() !== ''
                )
            case 3:
                return (
                    formData.step3.password.trim() !== '' &&
                    formData.step3.password.length >= 6 &&
                    formData.step3.password === formData.step3.confirmPassword &&
                    formData.step3.agreeToTerms
                )
            default:
                return false
        }
    }

    const handleNext = () => {
        if (validateStep(currentStep)) {
            nextStep()
        }
    }

    const handleSubmit = async () => {
        if (validateStep(3)) {
            setIsSubmitting(true)
            try {
                await submitForm()
                // You can redirect or show success message here
                console.log('Signup successful!')
            } catch (error) {
                console.error('Signup error:', error)
            } finally {
                setIsSubmitting(false)
            }
        }
    }

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return <Step1 />
            case 2:
                return <Step2 />
            case 3:
                return <Step3 />
            default:
                return null
        }
    }

    return (
        <div className="w-full max-w-2xl mx-auto">
            {/* Progress Bar */}
            <div className="mb-8">
                <ProgressBar currentStep={currentStep} onStepClick={goToStep} />
            </div>

            {/* Step Content */}
            <div className="bg-card border border-border rounded-2xl p-8 sm:p-10">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-foreground mb-2">
                        {currentStep === 1 && 'Personal Information'}
                        {currentStep === 2 && 'Contact Details'}
                        {currentStep === 3 && 'Security & Terms'}
                    </h2>
                    <p className="text-muted-foreground text-sm">
                        {currentStep === 1 && 'Please provide your basic information'}
                        {currentStep === 2 && 'Enter your contact and location details'}
                        {currentStep === 3 && 'Set up your password and accept terms'}
                    </p>
                </div>

                <form
                    onSubmit={(e) => {
                        e.preventDefault()
                        if (currentStep < 3) {
                            handleNext()
                        } else {
                            handleSubmit()
                        }
                    }}
                >
                    <div className="space-y-6">{renderStep()}</div>

                    {/* Navigation Buttons */}
                    <div className="flex items-center justify-between mt-8 pt-6 border-t">
                        <div>
                            {currentStep > 1 && (
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={prevStep}
                                    className="min-w-[100px]"
                                >
                                    Previous
                                </Button>
                            )}
                        </div>
                        <div>
                            {currentStep < 3 ? (
                                <Button
                                    type="submit"
                                    variant="purple"
                                    disabled={!validateStep(currentStep)}
                                    className="min-w-[100px]"
                                >
                                    Next
                                </Button>
                            ) : (
                                <Button
                                    type="submit"
                                    variant="purple"
                                    disabled={!validateStep(3) || isSubmitting}
                                    className="min-w-[100px]"
                                >
                                    {isSubmitting ? 'Submitting...' : 'Submit'}
                                </Button>
                            )}
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}
