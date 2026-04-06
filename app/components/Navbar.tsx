import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function Navbar() {
    return (
        <div className="flex items-center justify-between px-24">
            <img className="h-18" src="https://press.asus.com/assets/w_640,h_640/4a83deef-f73a-44e9-a9d6-1ae062de6fb9/ROG%20logo_red.png" alt="" />
            <Input className="w-96" placeholder="Search 🔍" />
            <Button asChild>
                <Link href="/login">Login</Link>
            </Button>
        </div>
    )
}