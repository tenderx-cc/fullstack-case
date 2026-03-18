import { FaCheck, FaXmark } from "react-icons/fa6"
import type { PostDecisionStatusRequestBody, Tender } from "../types"
import { formatCurrency, formatDate } from "../utils/format"
import { useCallback } from "react"

type TenderProps = {
    handleInteraction: (requestBody: PostDecisionStatusRequestBody) => Promise<void>
    position: number
    tender: Tender
}

const TenderItem: React.FunctionComponent<TenderProps> = ({ handleInteraction, position, tender }) => {
    const { 
        buyerName, 
        cpvs, 
        durationInMonth, 
        estimatedValueInEur, 
        executionLocation,
        id: tenderId,
        lots,
        publicationDate,
        responseDeadline,
        title
    } = tender

    const analyze = useCallback(() => {
        handleInteraction({ decisionStatus: 'TO_ANALYZE', tenderId })
    }, [tenderId])

    const reject = useCallback(() => {
        handleInteraction({ decisionStatus: 'REJECTED', tenderId })
    }, [tenderId])

    return (
        <div className="p-5 bg-gray-100 border border-gray-400 rounded-2xl flex items-start justify-between gap-x-6">
            <div  className="flex flex-col gap-y-4">
                <div className="flex flex-col items-start">
                    <p className="text-sm text-blue-400 font-bold">{position}. {buyerName}</p>
                    <p className="text-left">{title}</p>
                </div>

                <div className="flex gap-8">
                    <div className="flex flex-col items-start">
                        <p>Dates</p>
                        <p><span>{formatDate(publicationDate)}</span> to {formatDate(responseDeadline)}</p>
                    </div>

                    <div className="flex flex-col items-start">
                        <p>Montant</p>
                        <p>{estimatedValueInEur > 0 ? formatCurrency(estimatedValueInEur) : '-'}</p>
                    </div>

                    <div className="flex flex-col items-start">
                        <p>Durée</p>
                        <p>{durationInMonth !== null ? `${durationInMonth} mois` : '-'}</p>
                    </div>

                    <div className="flex flex-col items-start">
                        <p>Lieu d'exec.</p>
                        <p>{executionLocation !== null && executionLocation.postalCode ? executionLocation.postalCode : '-' }</p>
                    </div>

                    <div className="flex flex-col items-start">
                        <p>Lots</p>
                        <p>{lots.length > 0 ? lots.length : 1}</p> 
                    </div>
                </div>

                {cpvs.length > 0 && (
                    <p>
                        {cpvs.map((cpv, index) => (
                            <span key={cpv.code}>{cpv.title}{index < cpvs.length -1 ? ',' : ''}</span>
                        ))}
                    </p>
                )}
            </div>

            <div className="flex items-center gap-x-2 shrink-0">
                <button className="text-red-600 flex items-center gap-x-1" onClick={reject}>
                    <FaXmark /> Rejeter
                </button>

                <button className="text-blue-600 flex items-center gap-x-1" onClick={analyze}>
                    <FaCheck /> À Analyser
                </button>
            </div>
        </div>
    )
}

export { TenderItem }