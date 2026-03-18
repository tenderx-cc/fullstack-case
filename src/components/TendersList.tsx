import { useCallback, useEffect, useState } from "react"
import type { PostDecisionStatusRequestBody, PostTenderSearchRequestBody, PostTenderSearchResponse, Tender } from "../types"
import { TenderItem } from "./TenderItem"
import { getApiBaseUrl } from "../services/api"
import { useInView } from "react-intersection-observer"


const TendersList: React.FunctionComponent = () => {
    const [hasMoreData, setHasMoreData] = useState(true)
    const [loading, setLoading] = useState(false)
    const [pendingInteractionCount, setPendingInteractionCount] = useState<number | null>(null)
    const [tenders, setTenders] = useState<Tender[]>([])
    const { inView, ref } = useInView()
    const baseApiUrl = getApiBaseUrl()
    
    const fetchTenders = useCallback(async (): Promise<void> => {
        if (!inView || loading || !hasMoreData) {
            return
        }

        try {
            const apiUrl = `${baseApiUrl}/tenders/search`
            const take = 10
            const skip = tenders.length
            const body: PostTenderSearchRequestBody = { take, skip }
            const response = await fetch(apiUrl, {
                body: JSON.stringify(body),
                headers: { "Content-Type": "application/json" },
                method: 'POST'
            })
            
            if (!response.ok) {
                throw new Error('Failed to fetch data') // TODO: handle error state
            }

            const json = await response.json() as PostTenderSearchResponse
            const newTenders = json.results
            setPendingInteractionCount(json.pendingInteractionCount)

            if (newTenders.length === 0) {
                setHasMoreData(false)
                setLoading(false)
                return
            }
            
            if (tenders.length === 0) {
                setTenders(newTenders)
            } else {
                setTenders((state) => [...state, ...newTenders])
            }
        } catch (error) {
            console.log('handle errors', { error })
        } finally {
            setLoading(false)
        }
    }, [inView, loading, hasMoreData])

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
    
                await fetchTenders() // TODO: useOptimistic hook to improve UI
            } catch (error) {
                console.log('handle errors', { error })
            }
        }

    useEffect(() => {
        fetchTenders()
    }, [fetchTenders])

    return <div className="flex flex-col gap-y-4">
        <h2 className="text-blue-400 font-bold">Appels d'offres{pendingInteractionCount !== null ? `: ${pendingInteractionCount}` : ''}</h2>
        <div className="flex flex-col gap-y-4">
            {tenders.map((tender, index) => (
                <TenderItem key={tender.id} handleInteraction={handleInteraction} position={index + 1} tender={tender} />)
            )}
            
            {loading && <p>Loading...</p>}
            <div className='h-16' ref={ref} />
        </div>
    </div>
}

export { TendersList }