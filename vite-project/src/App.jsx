import React, {useState,Suspense,lazy} from 'react';
const HeavyComponent = lazy(() => import('./component/HeavyComponent'));
function App() {
  const [count, setCount] = useState(0);
  console.log("[Parent] App rendered!");
  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h1>React Performance Demo</h1>
      
      <div style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ddd' }}>
        <h3>Counter: {count}</h3>
        <button 
          onClick={() => setCount(prev => prev + 1)}
          style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
        >
          Increment Counter
        </button>
        <p>Updating this state will NOT re-render the heavy component below.</p>
      </div>
      <Suspense fallback={<div style={{ color: 'blue' }}>Loading Heavy Section...</div>}>
        <HeavyComponent />
      </Suspense>
    </div>
  );
}
export default App;