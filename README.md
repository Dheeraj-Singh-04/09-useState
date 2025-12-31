useState is a React Hook used to add state (data that can change) to a functional component.

useState stores data and updates the UI automatically

Syntax of useState=>

const [state, setState] = useState(initialValue);


state → current value/initial value

setState → function to update value

initialValue → starting value


Important Rules of useState

Only call Hooks at top level

Only call Hooks inside React components

State updates are asynchronous