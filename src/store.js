export const initialStore = () => {
  return {
    agenda: [],
    contacts: [],
    message: null,
    todos: [
      {
        id: 1,
        title: "Make the bed",
        background: null,
      },
      {
        id: 2,
        title: "Do my homework",
        background: null,
      }
    ]
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {

    case "UPDATE_CONTACT":
      return {
        ...store,
        agenda: store.agenda.map(contact =>
          contact.id === action.payload.id ? action.payload : contact
        )
      };


    case "DELETE_CONTACT":
      return {
        ...store,
        agenda: store.agenda.filter(contact => contact.id !== action.payload)
      };


    case "SET_AGENDA":
      return { ...store, agenda: action.payload };

    case "ADD_CONTACT":
      return {
        ...store,
        agenda: [...store.agenda, action.payload]
      };


    case 'saveAgendas':
      return {
        ...store,
        agenda: action.payload.agendas
      }

    case 'add_task':

      const { id, color } = action.payload

      return {
        ...store,
        todos: store.todos.map((todo) => (todo.id === id ? { ...todo, background: color } : todo))
      };
    default:
      throw Error('Unknown action.');
  }
}
