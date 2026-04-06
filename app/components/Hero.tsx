import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Hero() {
    return(
        <div className="flex mt-24">
            <div >
                <h1 className="text-5xl font-bold mt-12  text-yellow-600">Rolls Royce</h1>
                <h1 className="text-9xl font-black font-sans bg-gradient-to-br from-yellow-600 to-black bg-clip-text text-transparent">GHOST</h1>
                <p className="text-sm text-gray-600 pb-12">Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis corporis minima temporibus ipsum saepe cupiditate porro nemo ab officiis doloremque, aperiam quo in excepturi, vero ducimus ipsa, suscipit expedita delectus?</p>
                <Link href={'/cars'}><Button>Buy now</Button></Link>
            </div>
            <div>
                <img src="https://i.pinimg.com/originals/d4/3d/26/d43d26c22113c5da67679bf729b63a50.png" alt="" />
            </div>
        </div>
    )
}