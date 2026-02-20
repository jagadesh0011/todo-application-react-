import React, { useState } from "react";
import Shop from "./Shop";
import { FaTrash } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
import { MdSaveAlt } from "react-icons/md";
import { IoMdAdd } from "react-icons/io";

const Content=()=>{
  let[newitem,setnewitem] = useState(" ");
  let[isedit,setedit] =useState(false);
  let[currentid,setcurrentid] = useState(null)
  let [items,setItems]= useState( 
    [
      {id:1,label:"Html & css",checked: true},
      {id:2,label:"JavaScript",checked: true},
      {id:3,label:"React js",checked: false},
    ]
   );
   let handlecheck = (id)=>{
      let newlistcheck = items.map((item)=>{
        return id===item.id? {...item,checked:!item.checked} : item;
      });
      setItems(newlistcheck);
   };

   let handleaddorsave = ()=>{
      if(isedit){
         let newlist = items.map((item)=>{
            return item.id===currentid ? {...item,label : newitem} : item   
         })
         setItems(newlist)
         setcurrentid(null)
         setnewitem("")
         setedit(false)
      }
      else{
        setItems([...items,{id:items.length+1,label:newitem,checked:false}])
        setnewitem("")
      }
      

   }

   let handleupdate=(id)=>{
    let listItem = items.find(item=>item.id==id)
    setnewitem(listItem.label)
    setedit(true);
    setcurrentid(id)
   }
   let handledelete= (id)=>{
      let newdelete = items.filter((item) => item.id !==id)
      .map((item,index)=>{
          return {...item,id:index+1}
      }
       );
      setItems(newdelete)
   };
   
   
  return (
    <main>
      <div>
        <input type="text" 
        value={newitem} 
        placeholder="add new item"
        onChange={(e)=>{setnewitem(e.target.value)}}
        />
        <button onClick={handleaddorsave}> {isedit ? <MdSaveAlt /> : <IoMdAdd />} </button>
      </div>
       <ul>
          {
            items.map( (item)=>{
             return(
              <li key={item.id} className="item">
                 <input type="checkbox" 
                 checked={item.checked} 
                 onChange={()=>{handlecheck(item.id)}}/>
                 <label >{item.label}</label>
                 <FaEdit id="edit" role="button" tabIndex={0} onClick={()=>handleupdate(item.id)}/>
                 <FaTrash id="delete" role="button" tabIndex={0} onClick={()=>handledelete(item.id)}/>
              </li>
             ) 
            }
            )
          }
       </ul>
    </main>
  );
}

export default Content;



