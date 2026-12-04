







type Header = {
    title: string,

}

export default function DashboardHeader(props: Header) {

    return (
        <div className="dashboard-header">
            <h1>{props.title}</h1>
            <p>{props.tagline}</p>

        </div>
    )
}
