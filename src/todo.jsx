import './App.css'
// export default function ToDo({task, isDone}){
//     return(
//         <li className='sports'>Task: {task}, isDone: {isDone}</li>
//     )
// }

// Conditional rendering if/else : 1
/* export default function ToDo({task, isDone}){
    
        if(isDone){
            return <li>Done: {task}</li>
        }
        else{
            return <li>Pending: {task}</li>
        }
    
}  */

/* export default function ToDo({task, isDone, time}){
    
        if(isDone){
            return null
        }
        return <li>Pending: {task}</li>

} */
// Conditional rendering if : 2

// Conditional rendering ternary Operator : 3      
/* export default function ToDo({ task, isDone, time = 0 }) {
    return isDone ? <li>Done: {task}, Duration: {time}</li> : <li>Pending: {task}</li>
}
 */

// Conditional rendering && : 4
/* export default function ToDo({task, isDone, time}){
   return isDone && <li>Done: {task}, Duration: {time}</li> 
} */

// Conditional rendering || : 5
/* export default function ToDo({task, isDone, time = 0}){
   return isDone || <li>Pending: {task}, Duration: {time}</li> 
}
*/

// Conditional rendering use Variable : 6
/* export default function ToDo({task, isDone, time}){
        const displayTime = time ? time : 100
        let listItem;

        if(isDone){
            listItem = <li>Done: {task}, Duration: {displayTime}</li>
        }
        else{
            listItem = <li>Pending: {task}</li>
        }

        return listItem
    
}  */
export default function ToDo({task, isDone, time}){
        
        let listItem;

        if(isDone){
            listItem = <li>Done: {task} Duration: {time ? 'I am done' : 'Not Done Yet'}</li>
        }
        else{
            listItem = <li>Pending: {task}</li>
        }

        return listItem
    
} 



