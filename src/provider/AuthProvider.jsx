import React from 'react'
import { AuthContext } from './AuthContext'
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { app } from '../firebase/firebase.config';

const AuthProvider = ( {children}) => {

  const auth = getAuth(app)

    //  create user
   const createUser = (email, password) => {
    createUserWithEmailAndPassword(auth,email,password)
   }

    //   signin user
    const signinUser = (email, password) => {
        signInWithEmailAndPassword(auth, email, password)
    }


    const userInfo = {
        createUser,
        signinUser
    }

  return (
    <AuthContext.Provider value={userInfo} >
          {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider