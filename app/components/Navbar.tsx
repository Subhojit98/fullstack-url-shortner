"use client"
import { Button } from "@/components/ui/button"
import { MoveRight } from "lucide-react"
import Image from "next/image"
import logo from "@/app/assets/images/logo-1.png"
import { useRouter } from "next/navigation"
const Navbar = () => {

    const router = useRouter()
    const handleLogin = () => {
        router.push("/login")
    }

    const handleGetStarted = () => {
        router.push("/signup")
    }
    return (
        <div>
            {/* Navbar */}

            <nav className="flex items-center justify-between w-full px-6 md:px-20 mt-5">
                <Image src={logo} alt="logo" className="w-20 h-20 object-contain" />

                <div className="flex items-center sm:gap-5">
                    <Button className="px-4 py-4 sm:px-6 sm:py-6 text-xs sm:text-sm border border-gray-600 text-white gradient-1 rounded-lg cursor-pointer hover:opacity-90 hover:border-white duration-200 ease-in-out" onClick={handleLogin}>Login</Button>
                    <Button className="hidden sm:inline-flex px-4 py-4 sm:px-6 sm:py-6 text-xs sm:text-sm  text-white gradient-2 rounded-lg items-center gap-2 cursor-pointer hover:opacity-90 group" onClick={handleGetStarted}>
                        <span>Get started</span>
                        <MoveRight className="group-hover:translate-x-1 transition-transform duration-200 ease-in-out" />
                    </Button>
                </div>
            </nav>

        </div>
    )
}

export default Navbar
