
type FavoriteButtonProps = {
    isFavorite: boolean,
    onToggle: () => void
}

export default function FavoriteButton(props: FavoriteButtonProps) {

    return (
        <button onClick={props.onToggle}>
            {props.isFavorite ? "❤️ Remove Favorite" : "♡ Add Favorite"}
        </button>
    )
}
