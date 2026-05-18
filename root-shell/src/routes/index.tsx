import {createFileRoute} from '@tanstack/react-router'
import {lazy, Suspense} from "react";
const RemoteRavito = lazy(() => import('ravito/RavitoApp'))
const RemoteAthelete = lazy(() => import('athelete/AtheleteApp'))

export const Route = createFileRoute('/')({component: Home})

function Home() {
    return (
        <div className="min-h-screen bg-pink-50 p-8">
            <h1 className="text-3xl font-bold text-pink-700 mb-8 border-b-4 border-pink-600 pb-2">
                Marathon Live Tracker
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Suspense fallback={<div className="text-pink-600 p-4">Chargement du dashboard athlète...</div>}>
                    <RemoteAthelete/>
                </Suspense>
                <Suspense fallback={<div className="text-pink-600 p-4">Chargement de la station ravito...</div>}>
                    <RemoteRavito/>
                </Suspense>
            </div>
        </div>
    )
}
