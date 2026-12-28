export default function ErrorBox({ message }: { message: string }) {
    return (
        <>
            {(message) ? (<p className="my-2 rounded-lg border border-red-500 bg-red-100 text-red-700 p-3">{message}</p>) : (null)}
        </>
    )
}