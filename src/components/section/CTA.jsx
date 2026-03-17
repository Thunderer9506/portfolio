import { ArrowDownIcon, ArrowUpIcon, Handshake, Gamepad } from "lucide-react";
import { Button } from "../ui/button";


export default function Cta() {
    return (
        <section className="py-10 flex flex-col items-center justify-center gap-6">
            <h2 className="text-3xl font-bold">Call to Action</h2>
            <p className="text-lg text-gray-500 text-center w-[60%]">
                Got something interesting to build, or just want to talk
                
                about why most software is held together with duct tape? 
                
                Let's connect.
            </p>
            <div className="flex items-center justify-center gap-4">
                <Button className="text-base font-medium p-5"><ArrowDownIcon /> Resume</Button>
                <Button variant="secondary" className="text-base font-medium p-5">Contact Me</Button>
            </div>
            <hr className="my-5 w-[70%]"></hr>
            <div className="grid w-[70%] grid-cols-1 gap-3 h-22 md:grid-cols-3">
                <Button className=" cursor-pointer text-base font-medium p-5 h-full  w-full flex flex-col items-center justify-center gap-1">
                    <span className="inline-flex items-center gap-1" ><ArrowUpIcon />Back<ArrowUpIcon /></span>
                    <span>to Top</span>
                </Button>
                <Button variant="secondary" className="text-base font-medium p-5 h-full w-full flex flex-col items-center justify-center gap-1">
                    <span>Appreciate</span>
                    <span className="inline-flex items-center gap-1">30000 <Handshake className="h-4 w-4" /></span>
                </Button>
                <Button className="text-base font-medium p-5 h-full w-full flex flex-col items-center justify-center gap-1">
                    <span>Gaming</span>
                    <span className="inline-flex items-center gap-1">Section <Gamepad className="h-4 w-4" /></span>
                </Button>
            </div>
        </section>
    )
}