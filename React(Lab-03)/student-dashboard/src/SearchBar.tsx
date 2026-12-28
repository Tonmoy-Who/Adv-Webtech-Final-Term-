interface SearchBarProps {
    query: string,
    onSearch: (value: string) => void
}

export default function SearchBar({ query, onSearch }: SearchBarProps) {
    return (
        <input className="search" type="text" placeholder="Search by name or major"
            value={query} onChange={(e) => onSearch(e.target.value)} />
    )
}
