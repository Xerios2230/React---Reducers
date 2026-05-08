import { useReducer } from 'react';

const initialState = { value: '0', first: null, operator: null, clear: false };

function count(a, b, operator) {
  if (operator === '+') return a + b;
  if (operator === '-') return a - b;
  if (operator === '*') return a * b;
  if (operator === '/') return b === 0 ? 'Error' : a / b;
  return b;
}

function reducer(state, action) {
  if (action.type === 'number') {
    return {
      ...state,
      value: state.value === '0' || state.clear ? action.value : state.value + action.value,
      clear: false,
    };
  }

  if (action.type === 'operator') {
    return {
      ...state,
      first: Number(state.value),
      operator: action.value,
      clear: true,
    };
  }

  if (action.type === 'equal') {
    return {
      value: String(count(state.first, Number(state.value), state.operator)),
      first: null,
      operator: null,
      clear: true,
    };
  }

  if (action.type === 'clear') {
    return initialState;
  }

  return state;
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const buttons = ['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', 'C', '=', '+'];

  return (
    <div className="calculator">
      <div className="display">{state.value}</div>
      {buttons.map((button) => (
        <button
          key={button}
          onClick={() => {
            if (button === 'C') dispatch({ type: 'clear' });
            else if (button === '=') dispatch({ type: 'equal' });
            else if ('+-*/'.includes(button)) dispatch({ type: 'operator', value: button });
            else dispatch({ type: 'number', value: button });
          }}
        >
          {button}
        </button>
      ))}
    </div>
  );
}

export default App;
