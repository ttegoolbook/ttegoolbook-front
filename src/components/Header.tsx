export default function Header() {

    const tabs = [
        '소개',
        '외계인',
        '문의',
    ];

    return (
        <header className="sticky top-0 z-10 bg-gray-100 select-none">
            <div className="flex mx-auto max-w-screen-lg items-center">
                <div className="flex text-sm">
                    {tabs.map((tab => (
                        <button
                            key={tab}
                            className="tab-btn bg-lime-300 hover:bg-red-300"
                        >
                            {tab}
                        </button>
                    )))}
                </div>
                <div className="flex flex-1 w-full text-sm sm:text-base overflow-hidden">
                    <span className="flex mx-auto whitespace-nowrap cursor-pointer animate-[roll_40s_linear_infinite]">
                        ~ttegoolbook~ ✦ 떼굴 북이 굴러가는 중 ⋆｡˚ ꕥ ₍ᐡᖛ⥿ᖛᐡ₎꜆
                    </span>
                    <style jsx>{`
        @keyframes roll {
          0% {
            transform: translateX(200%);
          }
          100% {
            transform: translateX(-200%);
          }
        }
      `}</style>
                </div>
                <div className="flex sm:flex-col text-sm ">
                    <button className="tab-btn bg-sky-300 hover:bg-violet-300"
                    >
                        로그인
                    </button>
                </div>
            </div>

        </header>
    )
}