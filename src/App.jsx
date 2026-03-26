import './App.css'
import ToDo from './todo'
import Actor from './Actor';
import Actor2 from './Actor2'
import Library from './library';


function App() {
  const time = 50;
  // const actors = ['Hena', 'Bapparaj', 'Sohel']
  const actors = [
    { id: 1, name: "Mosharraf Karim", country: "Bangladesh" },
    { id: 2, name: "Afran Nisho", country: "Bangladesh" },
    { id: 3, name: "Chanchal Chowdhury", country: "India" }
];

const books = [
  {id: 1, name: 'Physics', price: 250},
  {id: 1, name: 'Chemistry', price: 240},
  {id: 1, name: 'Math', price: 300},
  {id: 1, name: 'Biology', price: 290},
  
]


  return (
    <>

      <h1>React Core Concepts</h1>
      <Library books={books}></Library>

      {/* <DisplayActors tvActors={actors} producure='bapparaj'></DisplayActors> */}
      <div>
        {actors.map(actor => <Actor key = {actor.id} actor={actor}></Actor>)}
      </div>

      {/* <div className='actor'>
        <Actor2 actors={actors}></Actor2>
      </div> */}

      {/* <ToDo
        task="Learn React"
        isDone={true}
      ></ToDo>
      <ToDo
        task="Revise React"
        isDone={false}
      >
      </ToDo>
      <ToDo
        task="Take a shower"
        isDone={true}
        time={time}></ToDo> */}
      {/* <Person></Person>
      <Person></Person>
      <Person></Person>
      <Sports></Sports>
      <Developer name="Mozumdar" tech="react"></Developer>
      <Developer name="Razon" tech="vue"></Developer>
      <Developer name="Shabana" tech="php"></Developer>
      <Player name="tamim" runs="5000"></Player>
      <Player name="zahir" runs="1500"></Player>
      <Salami event="Ed ul fitre" amount="2000"></Salami>
      <Salami event="Ed ul Azha" amount="500"></Salami>
      <Salami event="Pohela Baishakh" ></Salami> */}

    </>
  )
}

/* function DisplayActors({tvActors}){
  return(
    <ul className='actor'>
      {tvActors.map(tvActor => <li>{tvActor}</li>)}
    </ul>
  )
} */

function DisplayActors({ tvActors }) {
  return (
    <ul className='actor'>
      {tvActors.map(tvActor => {
        return <li>{tvActor}</li>
      })}
    </ul>
  )
}


/* function DisplayActors({ tvActors }) {
  const result = tvActors.map(tvActor => {
    return (
      <>
        <div className='actor'>
          <li>{tvActor}</li>
        </div>
      </>
    )
  })
  return result
}
 */
/* function DisplayActors({ tvActors }) {
  // ১. map এর রেজাল্ট একটি ভেরিয়েবলে রাখতে পারেন (যদি চান)
  const result = tvActors.map(tvActor => (
    <li key={tvActor}>{tvActor}</li>
  ));
 
  // ২. সেই ভেরিয়েবলটি প্যারেন্ট ডিভ (ফ্লেক্স কন্টেইনার) এর ভেতরে বসিয়ে দিন
  return (
    <div className='actor'>
       {result}
    </div>
  );
} */

/* function DisplayActors({ tvActors }) {
  return (
    <ul className='actor-container'>
      {tvActors.map((tvActor) => (
        <li key={tvActor} className='actor-item'>
          {tvActor}
        </li>
      ))}
    </ul>
  );
} */
/* function DisplayActors({ tvActors }) {

  return (
    <>
      <div className='actor'>
        {result = tvActors.map(tvActor => {
          <li>{tvActor}</li>
        })}
      </div>
    </>
  
  )

  return result
} */

function Salami({ event, amount = 0 }) {
  return (
    <div>
      <p>Salami for: {event}</p>
      <p>Amount: {amount}</p>
    </div>

  )
}

function Player({ name, runs }) {
  return (
    <div className='student'>
      <h3>Name: {name}</h3>
      <p>Runs: {runs}</p>
    </div>
  )
}

function Developer(props) {
  console.log(props)
  return (
    <div style={{
      border: '2px solid green',
      borderRadius: '20px',
      marginBottom: '10px'
    }}>
      <h3>Developer: {props.name}</h3>
      <p>Technology: {props.tech}</p>
    </div>
  )
}

function Person() {
  const name = 'Hasan'
  const age = 17
  return (
    <p className='sports'>I am person : {name} and my age is {age}</p>

  )
}

function Sports() {

  const sportStyle = {
    color: 'red',
    textAlign: 'right'
  }
  return (
    <div style={sportStyle}>
      <h3>Cricket</h3>
      <p>Playing and Losing</p>
    </div>

  )
}



export default App
