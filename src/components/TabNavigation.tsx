import type React from "react";

interface TabNavigationProps {
    tabs: string[];
    activeTab: string;
    onTabChange: (tab: string) => void;
}

const TabNavigation: React.FC<TabNavigationProps> = ({
    tabs,
    activeTab,
    onTabChange,
}) => (
    <nav
        className="mx-4 lg:mx-0 bg-white"
        role="tablist"
        aria-label="프로필 탭"
    >
        <div className="mx-auto max-w-screen-lg">
            <div className="flex w-fit overflow-x-auto border-x border-t">
                {tabs.map((tabName) => (
                    <button
                        key={tabName}
                        role="tab"
                        aria-selected={activeTab === tabName}
                        onClick={() => onTabChange(tabName)}
                        className={`tab-btn whitespace-nowrap ${activeTab === tabName
                            ? "bg-black text-white"
                            : "text-black hover:bg-black hover:text-white"
                            }`}
                    >
                        {tabName}
                    </button>
                ))}
            </div>
        </div>
    </nav>
);

export default TabNavigation;
export type { TabNavigationProps };