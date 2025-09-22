import React, { useState, useEffect } from 'react';
import { collection, query, where, getDocs, orderBy, doc, getDoc } from 'firebase/firestore';
import { useUser } from '../UserContext';
import { db } from '../Firebase';
import { useNavigate } from 'react-router-dom';
function Debug() {
    const {currentUser}=useUser()
    const [data,setData]=useState([])
    useEffect(()=>{
        const fetchCards = async () => {
            
            try {
                const usersRef = collection(db, 'quizSessions');
                const querySnapshot = await getDocs(usersRef);
                const cards = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));

                cards.sort((a, b) => b.createdAt.seconds - a.createdAt.seconds);

                const filteredData = cards.filter(data => data.userId === currentUser?.uid);
                setData(filteredData)
                console.log(filteredData)

            } catch (error) {
                console.error('Error fetching messages:', error);
            } 
        };

       
            fetchCards();
    },[currentUser?.uid])
  return (
    <div>
        {data.map((allData)=>{
            <div>
                <h2>{allData.percentage}</h2>
            </div>
        })}
    </div>
  )
}

export default Debug