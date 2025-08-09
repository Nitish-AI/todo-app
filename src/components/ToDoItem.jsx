function ToDoItem(){
  let butitem="Buy Milk";
  let adddate="date"
  return (<div className="row item-row ">
          <div className="col-6">
          buy milk</div>
          <div className="col-4">
          date</div>
          <div className="col-2"><button type="button" className="btn btn-danger">Delete</button></div>
        </div>);
}
export default ToDoItem;