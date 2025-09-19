import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../init-firebase/init-firebase";



const AddData = () => {
    const [name, setName] = useState("");
    const [fname, setfname] = useState("");
    const [caste, setcaste] = useState("");
    const handleAddUser = async (e) => {
      e.preventDefault(); 
      
      try {
        const usersCollection = collection(db, 'users');
        await addDoc(usersCollection, {
          name: name,
          fname: fname,
          caste:caste
        });
  
        setName(""); 
        setfname(""); 
        setcaste("")
        alert("User added successfully!");
      } catch (error) {
        console.error("Error adding document: ", error);
        alert("Error adding document: " + error.message);
      }
    };
  
    return (
      <div>
        <h1>Add User</h1>
        
        <form onSubmit={handleAddUser}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Father Name "
            value={fname}
            onChange={(e) => setfname(e.target.value)}
            required
          />
           <input
            type="text"
            placeholder="text"
            value={caste}
            onChange={(e) => setcaste(e.target.value)}
            required
          />
          <button type="submit">Add User</button>
        </form>
      </div>
    );
  };
  
  export default AddData;