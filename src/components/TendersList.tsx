import { useEffect, useState } from "react"
import type { PostDecisionStatusRequestBody, PostTenderSearchRequestBody, PostTenderSearchResponse, Tender } from "../types"
import { TenderItem } from "./TenderItem"
import { getApiBaseUrl } from "../services/api"

type TendersListProps = {

}

const TendersList: React.FunctionComponent<TendersListProps> = ({   }) => {
    const [loading, setLoading] = useState(true)
    const [pendingInteractionCount, setPendingInteractionCount] = useState<number | null>(null)
    const [tenders, setTenders] = useState<Tender[]>([])
    const baseApiUrl = getApiBaseUrl()
    
    const getTenders = async (requestBody: PostTenderSearchRequestBody = {}): Promise<void> => {
        try {
            const res = await fetch(`${baseApiUrl}/tenders/search`, { body: JSON.stringify(requestBody), headers: {"Content-Type": "application/json", }, method: 'POST' })
            
            if (!res.ok) {
                console.log('Handle api response errors here')
            }

            const json = await res.json() as PostTenderSearchResponse
            setPendingInteractionCount(json.pendingInteractionCount)
            setTenders((state) => [...state, ...json.results])
        } catch (error) {
            console.log('handle errors', { error })
        } finally {
            setLoading(false)
        }
    }

    const handleInteraction = async (requestBody: PostDecisionStatusRequestBody): Promise<void> => {
            try {
                const res = await fetch(`${baseApiUrl}/interactions/decisionStatus`, { 
                    body: JSON.stringify(requestBody),
                    headers: {"Content-Type": "application/json", },
                    method: 'POST'
                })
                
                if (!res.ok) {
                    console.log('Handle api response errors here')
                }
    
                await getTenders() // TODO: useOptimistic hook to improve UI
            } catch (error) {
                console.log('handle errors', { error })
            }
        }

    useEffect(() => {
        getTenders()
    }, [])

    return <div className="flex flex-col gap-y-4">
        {loading && <p>Loading...</p>}
        {!loading && (
            <>
                <h2 className="text-blue-400 font-bold">Appels d'offres{pendingInteractionCount !== null ? `: ${pendingInteractionCount}` : ''}</h2>
                <div className="flex flex-col gap-y-4">
                    {tenders.map((tender, index) => (
                        <TenderItem key={tender.id} handleInteraction={handleInteraction} position={index + 1} tender={tender} />)
                    )}
                </div>
                {pendingInteractionCount && tenders.length < pendingInteractionCount && (
                    <button onClick={() => getTenders({ skip: tenders.length, take: 10, })}>Load more</button>
                )}
            </>
        )}
    </div>
}

export { TendersList }