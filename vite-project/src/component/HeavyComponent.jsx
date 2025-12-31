import React from 'react';
const HeavyComponent = React.memo(() => {
  console.log("[Child] HeavyComponent rendered!");
  return (
    <div style={{
      marginTop: '20px',
      padding: '20px',
      border: '2px solid #4CAF50',
      borderRadius: '8px',
      backgroundColor: '#f9f9f9'
    }}>
      <h2>Heavy UI Section</h2>
      <p>This component is lazy-loaded and memoized.</p>
      <ul>
        {Array.from({ length: 5 }, (_, i) => (
          <li key={i}>Expensive Data Row #{i + 1}</li>
        ))}
      </ul>
    </div>
  );
});
HeavyComponent.displayName = 'HeavyComponent';
export default HeavyComponent;