import { useReducer } from "react";

const reducer = (state, action) => {
    switch (action.type) {
        case "increment":
            return { count: state.count + 1 };
        case "decrement":
            return { count: state.count - 1 };
        default:
            return state;
    }
};

const UseReducerDemo = () => {
    const [state, dispatch] = useReducer(reducer, { count: 0 });

    return (
        <div className="card">
            <h2>useReducer</h2>

            <p>{state.count}</p>

            <button
                className="button"
                onClick={() => dispatch({ type: "increment" })}
            >
                +
            </button>

            <button
                className="button"
                onClick={() => dispatch({ type: "decrement" })}
            >
                -
            </button>
        </div>
    );
};

export default UseReducerDemo;