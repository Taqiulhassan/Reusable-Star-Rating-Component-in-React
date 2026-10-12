import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App copy.jsx';
// import StarRating from './StarRating.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <StarRating
      maxRating={'sss'}
      messages={['Terrible', 'Bad', 'Okay', 'Good', 'Amazing']}
    />
    <StarRating size={24} color="red" className="test" defaultRating={3} /> */}
  </StrictMode>,
);
