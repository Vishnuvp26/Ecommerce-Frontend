import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ProgressBarProps {
    currentStep: number
    totalSteps?: number
    onStepClick?: (step: number) => void
}

export function ProgressBar({ currentStep, onStepClick }: ProgressBarProps) {
    const steps = [
        { number: 1, label: 'Personal Info' },
        { number: 2, label: 'Contact Details' },
        { number: 3, label: 'Security' },
    ]

    return (
        <div className="w-full">
            <div className="flex items-center justify-between">
                {steps.map((step, index) => {
                    const isCompleted = step.number < currentStep
                    const isActive = step.number === currentStep
                    const isClickable = onStepClick && (isCompleted || isActive)

                    return (
                        <div key={step.number} className="flex items-center flex-1">
                            {/* Step Circle */}
                            <div className="flex flex-col items-center flex-1">
                                <button
                                    type="button"
                                    onClick={() => isClickable && onStepClick?.(step.number)}
                                    disabled={!isClickable}
                                    className={cn(
                                        'relative flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300',
                                        isCompleted
                                            ? 'border-primary bg-primary text-primary-foreground'
                                            : isActive
                                                ? 'border-primary bg-primary text-primary-foreground ring-1 ring-primary/20'
                                                : 'border-muted bg-background text-muted-foreground',
                                        isClickable && 'cursor-pointer hover:scale-110',
                                        !isClickable && 'cursor-default'
                                    )}
                                >
                                    {isCompleted ? (
                                        <Check className="h-5 w-5" />
                                    ) : (
                                        <span className="text-sm font-semibold">{step.number}</span>
                                    )}
                                </button>
                                <span
                                    className={cn(
                                        'mt-2 text-xs font-medium transition-colors',
                                        isActive || isCompleted
                                            ? 'text-foreground'
                                            : 'text-muted-foreground'
                                    )}
                                >
                                    {step.label}
                                </span>
                            </div>

                            {/* Connector Line */}
                            {index < steps.length - 1 && (
                                <div
                                    className={cn(
                                        'h-0.5 flex-1 mx-2 transition-colors duration-300',
                                        step.number < currentStep ? 'bg-primary' : 'bg-muted'
                                    )}
                                />
                            )}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
