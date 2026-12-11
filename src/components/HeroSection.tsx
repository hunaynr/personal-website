function HeroSection() {
    return (
        <div className="bg-[#E3F2FD]">
            <div className="container mx-auto grid min-h-screen grid-cols-1 px-8 md:grid-cols-12 md:px-0">
                <div className="flex flex-col justify-center space-y-8 py-20 md:col-span-7">
                    <p className="font-bree-serif -mt-16 text-5xl md:-mt-40 md:text-7xl">
                        Hi, I'm Hunayn R!
                    </p>
                    <p className="font-bree-serif -mt-5 text-4xl md:-mt-2">
                        Web Developer
                    </p>
                    <p className="font-manrope text-xl tracking-wide">
                        I like to make modern responsive web app focused on UI
                        design that satisfy client needs
                    </p>
                    <a
                        className="w-fit rounded-sm bg-black p-2 px-4 text-white"
                        href="#portfolio"
                    >
                        see my work
                    </a>
                </div>
                <div className="flex items-end justify-center md:col-span-5">
                    <img
                        src="/photo-profile.png"
                        className="w-auto rounded-t-md bg-[#C9E7FD] object-cover md:ml-20 md:h-[400px] md:h-auto md:w-[350px]"
                    />
                </div>
            </div>
        </div>
    );
}

export default HeroSection;
