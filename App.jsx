import Header from './components/header'
import Footer from './components/Footer'
import Content from './components/Content'
import { createContext, useState } from 'react'

 export let userContext=createContext()
function App() { 

  let [user,setUser] =useState({
    uName:"Pinkman",
    age:20,
    email:"jane@gmail.com"
  });

 

  return(
    <userContext.Provider value={{user}}>
      <div className="app">
       <Header/>
       <Content/>
       <Footer/>
     </div>
    </userContext.Provider>
     
  )
}

export default App
