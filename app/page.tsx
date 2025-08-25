"use client"
import { collection, getDocs, onSnapshot, addDoc, updateDoc, doc, deleteDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "./firebase-config"
import { User } from "./types/User";



export default function Home() {
  const [users, setUsers] = useState<User[]>([]);
  const [newName, setNewName] = useState<string>("");
  const [newAge, setNewAge] = useState<number>(0);
  const usersCollectionRef = collection(db, "users")

  useEffect(() => {
    const unsubscribe = onSnapshot(usersCollectionRef, (snapshot) => {
      setUsers(snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id })) as User[]);
    });
  
    return () => unsubscribe();
  }, []);

  const createUser = async () => {
    await addDoc(usersCollectionRef, {name: newName, age: newAge})
  }
  
  const updateUser = async (id: User["id"], age: User["age"]) => {
    const userDoc = doc(db, "users", id)
    const newFields = {age: age + 1}
    await updateDoc(userDoc, newFields)
  }

  const deleteUser = async (id: string) => {
    const userDoc = doc(db, "users", id)
    await deleteDoc(userDoc)
  }
  return (
    <>
     
      <section className="  flex flex-col items-center justify-center">
        <input 
          type="text" 
          placeholder="Enter Name"
          onChange={(e) => {
            setNewName(e.target.value)
          } }
        />
          <input 
          type="number" 
          placeholder="Enter Age"
          onChange={(e) => {
            setNewAge(Number(e.target.value))
          } }
        />  
        <button onClick={createUser}>Save</button>
        <div className="h-screen flex justify-center items-center space-x-6">
       {users.map((user) => {
        return (
          <div className="" key={user.id}>
            <h1>Name: {user.name}</h1>
            <h2>Last Name: {user.lname}</h2>
            <h3>Age: {user.age}</h3>
            <button onClick={() => {updateUser(user.id, user.age)}}>increase Age</button>
            <button onClick={() => {deleteUser(user.id)}}>Delete User</button>
          </div>
        )
       })}
       </div>
      </section>
    </>
  );
}
