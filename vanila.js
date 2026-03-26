const actors = [
    { id: 1, name: "Mosharraf Karim", country: "Bangladesh" },
    { id: 2, name: "Afran Nisho", country: "Bangladesh" },
    { id: 3, name: "Chanchal Chowdhury", country: "Bangladesh" }
  ];

const result = actors.map(actor =>{
    return `
    <ul>
        <li>${actor}</li>
    </ul>    
    `
}) 
console.log(result) 