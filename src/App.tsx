import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <div className="flex min-h-screen items-center justify-center">
              <p className="text-espresso text-xl">Coffee shop landing page — coming up.</p>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
