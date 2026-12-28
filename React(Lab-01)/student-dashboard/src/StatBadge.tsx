interface StatBadgeProps {
    label: string,
    value: string | number
}

export default function StatBadge({ label, value }: StatBadgeProps) {
    return (
        <div className="stat-badge">
            <span>{label}: </span>
            <strong>{value}</strong>
        </div>
    )
}
