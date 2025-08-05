// import React, {useState} from "react";

// const App = () => {
//   const names = ["Narasimha", "Narasimh1", "Karthik", "Narasimh2", "Manoj"];
//   const [inputValue, setInputValue] = useState('');
//   const [suggestion, setSuggestion] = useState('');

//   const handleChange = (e) => {
//     const value = e.target.value;
//     setInputValue(value)
//     if(value == ''){
//       setSuggestion('')
//     }else{
//       setSuggestion(names.filter((name) => name.toLowerCase().startsWith(inputValue.toLowerCase())))
//     }
//   }
//   return(
//     <>
//      <div>
//       <label>Enter Label:</label>
//       <input 
//       type="text" 
//       placeholder="Enter Text"
//       value={inputValue}
//       onChange={handleChange}
//       />
//       </div> 
//       {
//         suggestion && (
//           <div>
//             {suggestion}
//           </div>
//         )
//       }
//     </>
//   )
// }
// export default App


import React, {useState, useEffect, useMemo} from 'react'

const App = () => {
    const [data, setData] = useState([]);
    const [sort, setSort] = useState('asc');
        
    useEffect(() => {
        const fetchData = async () => {
            try{
                const res = await fetch('https://jsonplaceholder.typicode.com/posts')
                const data = await res.json();
                setData(data)
            }catch(error){
                console.log(error)
            }
        }
        fetchData()
    }, [])

    const sortDetails = [
        {name: 'asc', value: 'asc'},
        {name: 'desc', value: 'desc'}
    ]

    const handleChange = (e) => {
        setSort(e.target.value)
    }


    const sortedData = useMemo(() => {
        if(!sort) return data
        const sorted = [...data].sort((a, b) => {
            return sort === 'asc' ? a.id - b.id : b.id - a.id
        })
        return sorted
    }, [sort])
    
    return(
        <>
            <select onChange={handleChange}>
                <option value="" disabled>select an item</option>
                {
                    sortDetails.map((item, index) => (
                       <option key={index} value={item.value}>{item.name}</option> 
                    ))
                }
            </select>
            <ul>
                {
                    sortedData.map((item) => (
                        <li>{item.id} ---- {item.title} ----- {item.body}</li>
                    ))
                }
            </ul>
        </>
    )
}
export default App