export default function Book({book}){
    const {name, price} = book
    return (
        <li>Book Name{name}, & Price: {price}</li>
    )
}