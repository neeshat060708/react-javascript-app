
import { BrowserRouter, Routes,Route} from 'react-router-dom';
import './App.css';
import UserList from './UserList';
import UserDetails from './UserDetails';
import { AuthProvider } from './AuthContext';
import Login from './Login';
import ProtectedRoute from './protectedRoute';





function App() {
  return (
    <AuthProvider>
    < BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login/>}/> 
        <Route path="/users" element={<ProtectedRoute><UserList/></ProtectedRoute>}  /> 
        <Route path="/users/:id" element={<UserDetails/>}/>
      </Routes>
    </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
