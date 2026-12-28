export default function Button({ text, type = "button", variant = "primary", disabled, onClick }: {
    text: string,
    type?: "button" | "submit",
    variant?: "primary" | "secondary" | "danger",
    disabled?: boolean,
    onClick?: () => void
}) {
    const color = (variant === "primary") ? ("bg-brand hover:bg-brand-dark text-white")
        : (variant === "danger") ? ("bg-red-600 hover:bg-red-700 text-white")
            : ("bg-gray-200 hover:bg-gray-300 text-black dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white")

    return (
        <button type={type} disabled={disabled} onClick={onClick}
            className={`px-3 py-1 m-1 rounded-lg focus:ring-2 focus:ring-brand disabled:opacity-50 disabled:cursor-not-allowed ${color}`}>
            {text}
        </button>
    )
}