"use client"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import { useState } from "react"
import Spinner from "@/components/ui/spinner"
import Navbar from "./Navbar"
const Hero = () => {

    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)

    const handleShorten = () => {
        setIsLoading(true)
        setTimeout(() => {
            setIsLoading(false)
            router.push("/dashboard")
        }, 5000)
    }
    return (
        <div className="w-full h-screen relative">
            {/* grid background */}
            <div className="absolute grid_background m-auto -z-20 w-full left-0 right-0 h-full"></div>
            <Navbar />

            <h1 className="text-[#CCCFDE] text-4xl sm:text-5xl md:text-6xl font-semibold text-center mt-24 leading-12 sm:leading-16 md:leading-20">
                <span>The Only URL Shortener</span>
                <br />
                <span>You’ll Ever Need!</span>
            </h1>
            <p className="text-[#CCCFDE] w-3/4 md:w-[30%] text-center mx-auto mt-10 text-xs sm:text-sm">Create short, memorable links, gain valuable insights, and maximize your online impact with our comprehensive, user-friendly solution</p>

            <div className="flex flex-col items-center mt-20 mx-auto">
                <Input type="text" className="w-3/4 md:w-[40%] p-7 text-[#CCCFDE] gradient-1" placeholder="Eg:  https://myexampledomainname.com" />

                <button className="relative cursor-pointer mt-10 inline-flex bg-background items-center px-12 py-3 overflow-hidden text-sm sm:text-lg font-medium border-2 border-indigo-600 rounded-lg text-white group" onClick={handleShorten}>
                    <span className="absolute left-0 block w-full h-0 transition-all bg-[#3b47e0] opacity-100 group-hover:h-full top-1/2 group-hover:top-0 duration-400 ease"></span>
                    {
                        isLoading ? <Spinner /> : <>  <span className="absolute right-0 flex items-center justify-start w-10 h-10 duration-300 transform translate-x-full group-hover:translate-x-0 ease">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                        </span>
                            <span className="relative">Get Now</span></>
                    }
                </button>
            </div>


        </div>
    )
}

export default Hero
