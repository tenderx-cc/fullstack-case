export type DataPointSources = {
    pageNumber: number
    docFilePath: string
    originalChunkExtract: string
}

export type Meta = {
    scrapedValue: null,
    dataPointSources: DataPointSources[]
    retreivedWithLLMValue: number,
}

export type BuyerSource = {
    seededAt: string,
    buyerName: string,
    matchType: string,
}

export type Cpv = {
    code: '45000000', // TODO: confirm list of codes
    title: string
}

export type Tender = 
{
        id: number
        title: string
        cpvAsString: string[]
        category: 'SERVICES' | 'SUPPLIES' | 'WORKS' // TODO: confirm possible values
        status: 'OPEN' | 'WAITING' // TODO: confirm possible values
        publicationDate: string
        responseDeadline: string
        executionLocation: { postalCode: string | null } | null,
        buyerContact: {
            location: {
                city: string
                postalCode: string,
            },
        },
        estimatedValueInEur: number,
        durationInMonth: number | null,
        durationInMonthMeta: Meta,
        estimatedValueInEurMeta: Meta,
        buyer: {
            id: number,
            originalName: string,
            normalizedName: string,
            normalizedAliases: string[],
            postalCode: string,
            domainURL: string,
            logoURL: string | null,
            sources: BuyerSource[],
            createdAt: string,
            updatedAt: string,
        },
        buyerName: string,
        dceRequestStatus: 'WAITING', // TODO: confirm possible values
        isRenewal: boolean,
        markedAsRenewalAt: null, // TODO: confirm possible values
        lots: string[], // TODO: confirm type
        interaction: null, // TODO: confirm possible values
        isDurationInMonthLLMEnriched: boolean,
        isEstimatedValueInEurLLMEnriched: boolean,
        cpvs: Cpv[], // TODO: confirm type
        ragGenerability: {
            isGeneratable: boolean,
        },
        affectedStreamIds: number[]
    }


export type PostTenderSearchRequestBody = {
    skip?: number
    take?: number
}

export type PostTenderSearchResponse = {
    pagination: {
        skip: number
        take: number
    }
    pendingInteractionCount: number
    results: Tender[]
}

export type DecisionStatus = 'TO_ANALYZE' | 'REJECTED'

export type PostDecisionStatusRequestBody = {
    tenderId: number
    decisionStatus: DecisionStatus
}