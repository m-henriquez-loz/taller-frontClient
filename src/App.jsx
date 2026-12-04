import { Navigate, Route, Routes } from 'react-router-dom';
import NavigationBar from './components/NavigationBar';
import HomeContainer from './containers/HomeContainer';
import ImplementationContainer from './containers/ImplementationContainer';

export default function App() {
  return <><NavigationBar/><Routes><Route path="/" element={<HomeContainer/>}/>
    <Route path="/implementacion" element={<ImplementationContainer/>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/></Routes></>;
}
