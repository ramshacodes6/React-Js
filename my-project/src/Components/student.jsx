import React from 'react'
  
function Student ({name , age , course , Id}){
    return (
        <>
        <h3>Student Info :- </h3>
        <p> Name : {name} </p>
        <p> Age : {age} </p>
        <p> Course : {course} </p>
        <p> Id : {Id} </p>
        </>
    );
}

export default Student 