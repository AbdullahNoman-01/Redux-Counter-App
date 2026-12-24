import {useSelector, useDispatch} from 'react-redux';
import {increment, decrement, reset} from './features/counter/counterSlice';

function App(){
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()
  
  return(
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
  <div className="bg-white p-10 rounded-xl shadow-md text-center">
    <h1 className="text-3xl font-bold text-blue-600 mb-6">
      Redux Counter App
    </h1>
    <h2 className="text-5xl font-bold mb-8">
      {count}
    </h2>
    <div className="flex gap-3 justify-center">
      <button
        onClick={() => dispatch(increment())}
        className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
      >
        +
      </button>
      <button
        onClick={() => dispatch(decrement())}
        className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600"
      >
        -
      </button>
      <button
        onClick={() => dispatch(reset())}
        className="bg-gray-500 text-white px-5 py-2 rounded-lg hover:bg-gray-600"
      >
        Reset
      </button>
    </div>
  </div>
</div>
  )
}
export default App