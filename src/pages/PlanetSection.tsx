import { useMemo } from "react";
import HorizontalScroller from "../components/HorizontalScroller";

// ---------------------------------------------
// 더미 데이터
// ---------------------------------------------
const lifeBooks = Array.from({ length: 18 }).map((_, i) => ({
  id: `bk-${i + 1}`,
  title: `인생책 ${i + 1}`,
  cover: `https://picsum.photos/seed/life-${i + 1}/300/420`,
}));

// day(1~31) => cover url 매핑 (샘플)
const bookByDate: Record<number, string> = {
  1: "https://picsum.photos/seed/day1/300/420",
  5: "https://picsum.photos/seed/day5/300/420",
  9: "https://picsum.photos/seed/day9/300/420",
  12: "https://picsum.photos/seed/day12/300/420",
  17: "https://picsum.photos/seed/day17/300/420",
  23: "https://picsum.photos/seed/day23/300/420",
  28: "https://picsum.photos/seed/day28/300/420",
};

// 이번 달 별 찾기 더미값
const foundThisMonth = 13;
function getMonthMatrix(base = new Date()) {
    const year = base.getFullYear();
    const month = base.getMonth();

    const first = new Date(year, month, 1);
    const startDow = first.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells = [
        ...Array.from({ length: startDow }, () => null),
        ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ];

    return {
        year,
        month,
        startDow,
        daysInMonth,
        cells,
    };
}

export default function PlanetSection() {
    const month = useMemo(() => getMonthMatrix(new Date()), []);
    const monthLabel = useMemo(() => {
        const day = new Date(month.year, month.month, 1);
        return day.toLocaleDateString(undefined, { year: "numeric", month: "long" });
    }, [month]);

    return (
        <div className="space-y-10">
            <section className="bg-white">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="border px-3 py-1 text-xl sm:text-2xl tracking-tight font-black">인생 별</h2>
                    <div className="text-base text-gray-800 tracking-tight">총 {lifeBooks.length}권</div>
                </div>
                <HorizontalScroller>
                    {lifeBooks.map((b) => (
                        <div key={b.id} className="snap-start shrink-0 w-[150px] sm:w-[180px]">
                            <div className="aspect-[3/4] w-full rounded-sm overflow-hidden">
                                <img
                                    src={b.cover}
                                    alt={b.title}
                                    className="border h-full w-full object-cover"
                                    onError={(e) => {
                                        (e.currentTarget as HTMLImageElement).src = `https://picsum.photos/seed/${encodeURIComponent(
                                            b.title
                                        )}/300/420`;
                                    }}
                                />
                            </div>
                        </div>
                    ))}
                </HorizontalScroller>
            </section>

            <section className="rounded-2xl bg-white p-5">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">캘린더</h2>
                    <button className="inline-flex items-center gap-1 text-xs sm:text-sm text-gray-500 hover:text-gray-700">
                        전체보기 
                    </button>
                </div>

                <div className="grid grid-cols-7 text-xs sm:text-sm text-gray-500 mb-2">
                    {"일월화수목금토".split("").map((d) => (
                        <div key={d} className="text-center py-1">
                            {d}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-7 gap-1 sm:gap-2">
                    {month.cells.map((cell, idx) => {
                        if (cell === null) return <div key={`empty-${idx}`} className="min-h-[72px] sm:min-h-[110px]" />;
                        const cover = bookByDate[cell];
                        return (
                            <div
                                key={cell}
                                className="relative min-h-[72px] sm:min-h-[110px] rounded-md border bg-white overflow-hidden group"
                            >
                                <div className="absolute top-1 left-1 text-[10px] sm:text-[11px] text-gray-500 z-10">
                                    {cell}
                                </div>
                                {cover ? (
                                    <>
                                        <img
                                            src={cover}
                                            alt={`day-${cell}`}
                                            className="absolute inset-0 h-full w-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition" />
                                    </>
                                ) : (
                                    <div className="absolute inset-0 p-2 text-[10px] text-gray-400">
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}