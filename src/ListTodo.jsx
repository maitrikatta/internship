function ListToDo(props) {
  const { list, handleTaskDelete } = props;
  return (
    <>
      {list.map((taskName, index) => {
        return (
          <ListItem
            handleTaskDelete={handleTaskDelete}
            key={index}
            taskName={taskName}
          />
        );
      })}
    </>
  );
}

function ListItem(props) {
  const { taskName, handleTaskDelete } = props;
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <h5
        style={{
          margin: '4px',
        }}
      >
        {taskName}
      </h5>
      <button style={{ marginRight: '8px' }}>Edit</button>
      <button
        onClick={() => {
          handleTaskDelete(taskName);
        }}
      >
        Delete
      </button>
    </div>
  );
}

export default ListToDo;
