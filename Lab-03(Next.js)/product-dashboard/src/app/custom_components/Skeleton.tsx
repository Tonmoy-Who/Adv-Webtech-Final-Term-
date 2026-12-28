export default function Skeleton() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="h-40 rounded-xl bg-gray-300 dark:bg-gray-700 animate-pulse"></div>
            ))}
        </div>
    )
}