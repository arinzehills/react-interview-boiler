import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Landing } from '@modules/landing';
import { Detail } from '@modules/detail';
import { ErrorBoundary } from '@components';

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          <Route path='/' element={<Landing />} />
          <Route path='/detail' element={<Detail />} />
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}

export default App;