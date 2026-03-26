export default function Tvshow({actors}){
    return (
        actors.map(actor => <li>New Actor: {actor}</li>)
    )
}