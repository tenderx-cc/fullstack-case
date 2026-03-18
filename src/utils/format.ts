const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", notation: 'compact' }).format(value)
}

const formatDate = (dateInISOFormat: string): string => {
    const dateToFormat = new Date(dateInISOFormat)
    return new Intl.DateTimeFormat('fr-FR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    }).format(dateToFormat)
}

export { formatCurrency, formatDate }