import React from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import AppName from './components/AppName';
import AddToDo from './components/AddToDo';
import ToDoItem from './components/ToDoItem';
import './App.css';

function App(props) {
return (
    <center>      
      <AppName/>
      <div className="container">
        <AddToDo/>
        <ToDoItem/>
        <ToDoItem/>       
        
      </div>
    </center>

  );

}
export default App;

// Log to console
console.log('Hello console')