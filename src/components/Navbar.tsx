import { IoReorderThree } from "react-icons/io5";

function Navbar() {
    return (
        <div className="bg-[#cbe7fb] py-5" id="home">
            <div className="hidden justify-center gap-32 font-semibold md:flex">
                <a href="#home">Home</a>
                <a href="#portfolio">Portfolio</a>
                <a href="#about">About Me</a>
            </div>
            <div className="mx-7 flex justify-end md:hidden">
                <IoReorderThree className="text-3xl md:hidden" />
            </div>
        </div>
    );
}

export default Navbar;
