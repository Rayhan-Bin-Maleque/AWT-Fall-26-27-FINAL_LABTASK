






type Stat = {
    label: string,
    value: string | number
}

export default function StatBadge(props: Stat) {

    return (
        <div>
            <p>{props.label}: {props.value}</p>
        </div>
    )
}
