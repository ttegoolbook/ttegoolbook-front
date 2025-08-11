import { useRef } from "react";

function HorizontalScroller({ children }: { children: React.ReactNode }) {
    const ref = useRef<HTMLDivElement | null>(null);
    const scrollBy = (dir: -1 | 1) => {
        const el = ref.current;
        if (!el) return;
        const amount = Math.min(800, el.clientWidth * 0.9);
        el.scrollBy({ left: dir * amount, behavior: "smooth" });
    };

    return (
        <div className="flex">
            {/* 외계인 모양으로 바꾸기 */}
            {/* <button
                type="button"
                aria-label="왼쪽으로 이동"
                onClick={() => scrollBy(-1)}
                className="flex min-h-full w-10 bg-black"
            >
            </button> */}
            <div
                ref={ref}
                className="flex overflow-x-auto gap-4 snap-x snap-mandatory scrollbar-hide"
            >
                {children}
            </div>
            {/* <button
                type="button"
                aria-label="오른쪽으로 이동"
                onClick={() => scrollBy(1)}
                className="flex min-h-full w-10 bg-black"
            >
            </button> */}
        </div>
    );
}

export default HorizontalScroller;