
type RenderInfoProps = {
    label: string;
}

export default function RenderInfo({ label }: RenderInfoProps) {

    const currentTime = new Date().toISOString()

    return (
        <div className="border rounded-lg p-4 mb-4">

            <h2 className="text-xl font-bold">
                {label}
            </h2>

            <p>Rendered At: {currentTime}</p>

        </div>
    )
}