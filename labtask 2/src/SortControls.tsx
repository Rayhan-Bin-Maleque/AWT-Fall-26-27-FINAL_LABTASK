
type SortControlsProps = {
    onSort: (value: string) => void
}

export default function SortControls(props: SortControlsProps) {

    return (
        <div>
            <button onClick={() => props.onSort("default")}>
                Default
            </button>

            <button onClick={() => props.onSort("name")}>
                Name A-Z
            </button>

            <button onClick={() => props.onSort("gpa")}>
                GPA High-Low
            </button>
        </div>
    )
}
