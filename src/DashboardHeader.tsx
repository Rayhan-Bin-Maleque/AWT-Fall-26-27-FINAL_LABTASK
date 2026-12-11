
type Header = {
    title: string,
    favoriteCount: number
}

export default function DashboardHeader(props: Header) {

    return (
        <div className="dashboard-header">
            <h1>{props.title}</h1>

            <p>❤️ Favorites: {props.favoriteCount}</p>

        </div>
    )
}
