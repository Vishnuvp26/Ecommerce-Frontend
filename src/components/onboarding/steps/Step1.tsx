import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useOnboarding } from '@/contexts/OnboardingContext'

export function Step1() {
    const { formData, updateStepData } = useOnboarding()

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="firstName" className="text-foreground">
                    First Name
                </Label>
                <Input
                    id="firstName"
                    type="text"
                    placeholder="Enter your first name"
                    value={formData.step1.firstName}
                    onChange={(e) =>
                        updateStepData(1, { firstName: e.target.value })
                    }
                    required
                    className="h-11 mt-2"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="lastName" className="text-foreground">
                    Last Name
                </Label>
                <Input
                    id="lastName"
                    type="text"
                    placeholder="Enter your last name"
                    value={formData.step1.lastName}
                    onChange={(e) =>
                        updateStepData(1, { lastName: e.target.value })
                    }
                    required
                    className="h-11 mt-2"
                />
            </div>
        </div>
    )
}
