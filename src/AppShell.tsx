import Header from "./components/Header";

export default function AppShell({ children }: { children: React.ReactNode }) {
    return (
        <div className="w-full min-h-screen">

            <div className="mx-auto max-w-screen-lg">
                <Header />
            </div>

            <main className="mx-auto max-w-screen-lg">
                {children}
            </main>


            <footer className="mx-auto max-w-screen-lg px-4 md:px-6 py-8 text-sm text-gray-500">
            </footer>
        </div>
    );
}