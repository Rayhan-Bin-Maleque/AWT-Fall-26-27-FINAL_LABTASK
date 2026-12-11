
type SearchBarProps = {
    searchTerm: string,
    onSearch: (value: string) => void
}

export default function SearchBar(props: SearchBarProps) {

    return (
        <div>
            <input
                type="text"
                placeholder="Search students..."
                value={props.searchTerm}
                onInput={(e) => props.onSearch(e.currentTarget.value)}
            />
        </div>
    )
}
