export default function RenderInfo({ label }: { label: string }) {
    return <p className="font-bold">{label}: 
    {new Date().toLocaleTimeString()}</p>
}