export default function Footer(){
    return (
        <div className="flex flex-col h-85 bg-black text-white pt-10 max-md:pt-6">
            <div className="flex flex-row mx-25 mt-5 max-md:mx-10">
                <div className="flex flex-col w-[250px] gap-1 max-md:w-[150px]">
                    <div className="my-2 font-bold text-2xl" style={{fontFamily:"poppins"}}>Socials</div>
                    <a>Instagram</a>
                    <a>Twitter</a>
                    <a>Github</a>
                </div>
                <div className="flex flex-col w-[250px] gap-1 max-md:w-[150px]">
                    <div className="my-2 font-bold text-2xl" style={{fontFamily:"poppins"}}>Link</div>
                    <a>Home</a>
                    <a>Wallpapers</a>
                    <a>Contact</a>
                </div>
                <div className="flex justify-center text-5xl max-md:hidden">Haikei [ 背景 ]</div>
            </div>
            <div className="m-15 ml-24 max-md:m-8 max-md:ml-10">Made with ❤️ by Satyam <br /> All images remain property of their original owners.</div>
        </div>
    )
}