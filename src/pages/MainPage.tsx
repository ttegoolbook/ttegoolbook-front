import { useState } from "react";
import TabNavigation from "../components/TabNavigation";
import PlanetSection from "./PlanetSection";

const TABS = ["행성", "별", "통신", "깃발"];

export default function MainPage() {
    const [tab, setTab] = useState<string>(TABS[0]);

    return (
        <>
            <section className="bg-white p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row items-start gap-6 sm:gap-8">
                    <div className="h-40 w-40 rounded-full bg-gray-200" />
                    <div className="flex-1">
                        <div className="flex flex-wrap items-center">
                            <h1 className="text-xl sm:text-2xl font-semibold">프로필이름</h1>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:gap-8">
                            <p className="cursor-pointer">점령한 책 4</p>
                            <p>잡았다 4</p>
                            <p>잡혔다 4</p>
                        </div>
                        <p className="mt-2 text-base text-gray-800">프로필소개</p>
                        <div className="mt-8 flex flex-wrap gap-2">
                            <span className="inline-flex items-center px-2 py-1 text-sm bg-black text-white">
                                천선란 - 천 개의 파랑
                            </span>
                        </div>
                    </div>
                </div>
            </section>
            <TabNavigation
                tabs={TABS}
                activeTab={tab}
                onTabChange={setTab}
            />

            <section
                className="border bg-white mx-4 lg:mx-0 px-4 sm:px-8 py-6"
                role="tabpanel"
                aria-label={`${tab} 콘텐츠`}
            >
                {tab === TABS[0] && (
                    <PlanetSection />
                )}
                {tab === TABS[1] && (
                    <div className="text-base">별 탭 내용(더미)</div>
                )}
                {tab === TABS[2] && (
                    <div className="text-base">통신 탭 내용(더미)</div>
                )}
                {tab === TABS[3] && (
                    <div className="text-base">깃발을 꽂다 탭 내용(더미)</div>
                )}
            </section>
        </>
    );
}