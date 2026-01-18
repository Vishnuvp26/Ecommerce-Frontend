import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useOnboarding } from '@/contexts/OnboardingContext'

export function Step2() {
    const { formData, updateStepData } = useOnboarding()

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="mobileNumber" className="text-foreground">
                    Mobile Number
                </Label>
                <Input
                    id="mobileNumber"
                    type="tel"
                    placeholder="Enter your mobile number"
                    value={formData.step2.mobileNumber}
                    onChange={(e) =>
                        updateStepData(2, { mobileNumber: e.target.value })
                    }
                    required
                    className="h-11 mt-2"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">
                    Email Address
                </Label>
                <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    value={formData.step2.email}
                    onChange={(e) =>
                        updateStepData(2, { email: e.target.value })
                    }
                    required
                    className="h-11 mt-2"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="country" className="text-foreground">
                    Country
                </Label>
                <Input
                    id="country"
                    type="text"
                    placeholder="Enter your country"
                    value={formData.step2.country}
                    onChange={(e) =>
                        updateStepData(2, { country: e.target.value })
                    }
                    required
                    className="h-11 mt-2"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="state" className="text-foreground">
                    State
                </Label>
                <Input
                    id="state"
                    type="text"
                    placeholder="Enter your state"
                    value={formData.step2.state}
                    onChange={(e) =>
                        updateStepData(2, { state: e.target.value })
                    }
                    required
                    className="h-11 mt-2"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="pincode" className="text-foreground">
                    Pincode
                </Label>
                <Input
                    id="pincode"
                    type="text"
                    placeholder="Enter your pincode"
                    value={formData.step2.pincode}
                    onChange={(e) =>
                        updateStepData(2, { pincode: e.target.value })
                    }
                    required
                    className="h-11 mt-2"
                />
            </div>
        </div>
    )
}
