import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

export interface OnboardingData {
    step1: {
        firstName: string
        lastName: string
    }
    step2: {
        mobileNumber: string
        email: string
        country: string
        state: string
        pincode: string
    }
    step3: {
        password: string
        confirmPassword: string
        agreeToTerms: boolean
    }
}

interface OnboardingContextType {
    currentStep: number
    formData: OnboardingData
    updateStepData: (step: 1 | 2 | 3, data: Partial<OnboardingData[`step${1 | 2 | 3}`]>) => void
    goToStep: (step: number) => void
    nextStep: () => void
    prevStep: () => void
    clearData: () => void
    submitForm: () => Promise<void>
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined)

const initialData: OnboardingData = {
    step1: {
        firstName: '',
        lastName: '',
    },
    step2: {
        mobileNumber: '',
        email: '',
        country: '',
        state: '',
        pincode: '',
    },
    step3: {
        password: '',
        confirmPassword: '',
        agreeToTerms: false,
    },
}

export function OnboardingProvider({ children }: { children: ReactNode }) {
    const [currentStep, setCurrentStep] = useState<number>(1)
    const [formData, setFormData] = useState<OnboardingData>(initialData)

    const updateStepData = (
        step: 1 | 2 | 3,
        data: Partial<OnboardingData[`step${1 | 2 | 3}`]>
    ) => {
        setFormData((prev) => ({
            ...prev,
            [`step${step}`]: {
                ...prev[`step${step}`],
                ...data,
            },
        }))
    }

    const goToStep = (step: number) => {
        if (step >= 1 && step <= 3) {
            setCurrentStep(step)
        }
    }

    const nextStep = () => {
        if (currentStep < 3) {
            setCurrentStep((prev) => prev + 1)
        }
    }

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep((prev) => prev - 1)
        }
    }

    const clearData = () => {
        setFormData(initialData)
        setCurrentStep(1)
    }

    const submitForm = async () => {
        // Here you would typically send the data to your API
        console.log('Submitting form data:', formData)

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Clear data after successful submission
        clearData()
    }

    return (
        <OnboardingContext.Provider
            value={{
                currentStep,
                formData,
                updateStepData,
                goToStep,
                nextStep,
                prevStep,
                clearData,
                submitForm,
            }}
        >
            {children}
        </OnboardingContext.Provider>
    )
}

export function useOnboarding() {
    const context = useContext(OnboardingContext)
    if (context === undefined) {
        throw new Error('useOnboarding must be used within an OnboardingProvider')
    }
    return context
}
