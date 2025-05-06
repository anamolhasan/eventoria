import React, { useContext } from 'react'
import { AuthContext } from './AuthContext'
import Loading from '../components/Loading'
import { Navigate, useLocation } from 'react-router'

const PrivateRoute = ({children}) => {
    const {user, loading}=useContext(AuthContext)
    const location = useLocation()
    console.log(location)

    if(loading){
        return <Loading />
    }
    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
      }
      
  return children
}

export default PrivateRoute