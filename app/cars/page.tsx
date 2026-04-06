import Cardss from "../components/Cardss";
import Navbar from "../components/Navbar";

export default function Home() {
    return(
        <div className="px-42">
            <Navbar/>
            <div className="border-2 px-8 py-4 rounded-3xl shadow-xl mt-12">
                <h1 className="text-2xl font-bold pb-3">All cars created by Rolls Royce</h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab quasi soluta nam pariatur placeat magnam mollitia aut rem libero similique nostrum debitis maxime magni, odio repellendus velit distinctio, quia nemo.</p>
            </div>

            {/* kartalar */}
            <div>
                <Cardss/>
            </div>
        </div>
    )
}