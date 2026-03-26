// export default function Actor({actor}){
//     console.log(actor)
//     return <li>Actor Name:{actor}</li>
// }
export default function Actor({actor}){
    const {name, country} = actor
    return <li>Actor Name:{name}, Country: {country}</li>
    
}