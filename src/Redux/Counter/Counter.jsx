import {useSelector,useDispatch} from "react-redux";
import {INC, DEC} from "./CounterSlice"
 
export const Counter = () => {

    const count = useSelector((state) => state.counter)
    const dispatch = useDispatch();

    return (
        <>
            <center>
                <h1>Counter:{count}</h1>
                <button className="btn btn-primary" onClick={() => dispatch(INC())}>Increment</button>
                <button className="btn btn-primary" onClick={() => dispatch(DEC())}>Decrement</button>
            </center>
        </>
    )
}