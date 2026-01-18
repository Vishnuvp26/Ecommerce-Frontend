import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Eye, EyeOff } from 'lucide-react'
import { useOnboarding } from '@/contexts/OnboardingContext'

export function Step3() {
    const { formData, updateStepData } = useOnboarding()
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const passwordsMatch = formData.step3.password === formData.step3.confirmPassword
    const passwordError = formData.step3.confirmPassword && !passwordsMatch

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground">
                    Password
                </Label>
                <div className="relative">
                    <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter your password"
                        value={formData.step3.password}
                        onChange={(e) =>
                            updateStepData(3, { password: e.target.value })
                        }
                        required
                        className="h-11 pr-10 mt-2"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                        {showPassword ? (
                            <EyeOff className="h-5 w-5" />
                        ) : (
                            <Eye className="h-5 w-5" />
                        )}
                    </button>
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-foreground">
                    Confirm Password
                </Label>
                <div className="relative">
                    <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="Confirm your password"
                        value={formData.step3.confirmPassword}
                        onChange={(e) =>
                            updateStepData(3, { confirmPassword: e.target.value })
                        }
                        required
                        className={passwordError ? 'h-11 pr-10 border-destructive mt-2' : 'h-11 pr-10 mt-2'}
                    />
                    <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                    >
                        {showConfirmPassword ? (
                            <EyeOff className="h-5 w-5" />
                        ) : (
                            <Eye className="h-5 w-5" />
                        )}
                    </button>
                </div>
                {passwordError && (
                    <p className="text-sm text-destructive text-red-500">Passwords do not match</p>
                )}
            </div>

            <div className="flex items-start space-x-2 pt-2">
                <Checkbox
                    id="agree"
                    checked={formData.step3.agreeToTerms}
                    onCheckedChange={(checked) =>
                        updateStepData(3, { agreeToTerms: checked === true })
                    }
                />
                <Label
                    htmlFor="agree"
                    className="text-sm font-normal leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                    I agree to the terms and conditions
                </Label>
            </div>
        </div>
    )
}
