import type { Metadata } from "next";
import RentalForm from "@/components/RentalForm"

export const metadata: Metadata = { title: "Rental Request | ATL Thrones", robots: { index: false, follow: true } };

export default function Page() {


    return (
        <main className=" min-h-screen flex flex-col bg-gradient-to-b from-black to-indigo-800 items-center justify-center">
            <div className="flex w-11/12 sm:w-4/5 md:w-7/12 lg:w-5/12">
                <RentalForm/>
            </div>
        </main>
    )
}