export const Header = () => {
    return (
        <header className={"flex justify-between items-center"}>
            <div className={"flex gap-18 items-center"}>
                <div
                    className={"w-[3.2rem] h-[3.2rem] text-2xl rounded-full bg-primary text-white flex justify-center items-center"}
                    style={{
                        lineHeight: "100%",
                        letterSpacing: "0%",
                    }}>D
                </div>

                <div className={"text-large"}>
                    <span>Delizi</span><span className={"text-primary"}>oso</span>
                </div>
            </div>

            <div className={"flex gap-18"}>
                <button className={"w-10 h-10 bg-back/10 rounded-full flex justify-center items-center relative"}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M5.5 5.92H19.7558C20.3947 5.92 20.8698 6.51108 20.7324 7.13511L19.6915 11.8604C19.2876 13.6941 17.6628 15 15.7852 15H9.54507C8.07693 15 6.82447 13.9375 6.58518 12.489L5.5 5.92ZM5.5 5.92L4.96302 4.35201C4.68606 3.54329 3.92573 3 3.0709 3H3"
                            stroke="#311F09" stroke-width="1.5" stroke-linecap="round"/>
                        <path d="M18 18H7.5C6.67157 18 6 17.3284 6 16.5C6 15.6716 6.67157 15 7.5 15H10" stroke="#311F09"
                              stroke-width="1.5" stroke-linecap="round"/>
                        <circle cx="8" cy="20" r="1.25" stroke="#311F09" stroke-width="1.5"/>
                        <circle cx="16" cy="20" r="1.25" stroke="#311F09" stroke-width="1.5"/>
                    </svg>

                    <div className={"absolute top-0 right-0 w-4 h-4 bg-[#FF3838] font-medium rounded-full flex justify-center items-center text-small text-white"}>3</div>
                </button>

                <button className={"flex justify-center items-center"}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="2.75" y="2.75" width="7.5" height="7.5" rx="2.25" stroke="#311F09" stroke-width="1.5"/>
                        <rect x="13.75" y="2.75" width="7.5" height="7.5" rx="2.25" stroke="#311F09"
                              stroke-width="1.5"/>
                        <rect x="2.75" y="13.75" width="7.5" height="7.5" rx="2.25" stroke="#311F09"
                              stroke-width="1.5"/>
                        <rect x="13.75" y="13.75" width="7.5" height="7.5" rx="3.75" stroke="#FF8A00"
                              stroke-width="1.5"/>
                    </svg>

                </button>

            </div>
        </header>
    )
}