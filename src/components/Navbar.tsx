import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from './ThemeToggle'
import { Menu, X } from 'lucide-react'
import { navLinks } from '@/constants/Navbar'

export function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen)
    }

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false)
    }

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b bg-background/80 backdrop-blur-sm">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo/Brand - Left side */}
                    <div className="flex-shrink-0">
                        <Link to="/" className="text-xl font-bold" onClick={closeMobileMenu}>
                            Ecommerce
                        </Link>
                    </div>

                    {/* Centered Navigation Links - Desktop */}
                    <div className="hidden md:flex flex-1 items-center justify-center gap-6 lg:gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                to={link.href}
                                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Right side - Actions */}
                    <div className="flex items-center gap-3">
                        <ThemeToggle />
                        <div className="hidden sm:flex items-center gap-2">
                            <Link to="/login">
                                <Button variant="ghost" size="sm">
                                    Login
                                </Button>
                            </Link>
                            <Link to="/signup">
                                <Button variant="purple" size="sm">
                                    Sign Up
                                </Button>
                            </Link>
                        </div>
                        {/* Mobile menu button */}
                        <div className="sm:hidden">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-9 w-9"
                                onClick={toggleMobileMenu}
                                aria-label="Toggle menu"
                            >
                                {isMobileMenuOpen ? (
                                    <X className="h-5 w-5" />
                                ) : (
                                    <Menu className="h-5 w-5" />
                                )}
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="sm:hidden border-t bg-background">
                        <div className="px-4 pt-4 pb-6 space-y-4">
                            {/* Mobile Navigation Links */}
                            <div className="flex flex-col space-y-3">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        to={link.href}
                                        onClick={closeMobileMenu}
                                        className="text-base font-medium text-foreground/80 hover:text-foreground transition-colors py-2"
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </div>

                            {/* Mobile Login/Signup Buttons */}
                            <div className="flex flex-col gap-2 pt-4 border-t">
                                <Link to="/login" className="w-full" onClick={closeMobileMenu}>
                                    <Button variant="ghost" className="w-full justify-start text">
                                        Login
                                    </Button>
                                </Link>
                                <Link to="/signup" className="w-full" onClick={closeMobileMenu}>
                                    <Button variant="purple" className="w-full">
                                        Sign Up
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    )
}