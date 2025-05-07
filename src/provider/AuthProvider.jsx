import React, { useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";
import { app } from '../firebase/firebase.config';

const AuthProvider = ( {children}) => {
   const [user, setUser] = useState(null)
   const [loading, setLoading] = useState(true)

  const auth = getAuth(app)

    //  create user
   const createUser = (email, password) => {
    setLoading(true)
      return createUserWithEmailAndPassword(auth,email,password)
   }

    //   signin user
    const signinUser = (email, password) => {
        setLoading(true)
       return signInWithEmailAndPassword(auth, email, password)
    }

    // update user
    const updateUser = (updateData) => {
      setLoading(true);
      return updateProfile(auth.currentUser, updateData)
        .finally(() => {
          setLoading(false); // ✅ লোডিং বন্ধ করা হচ্ছে
        });
    };

    // update profile
    // const updateProfiles = () => {
    //   updatePr
    // }

    // sign out user
    const signOutUser = () => {
        setLoading(true)
      return  signOut(auth)
    }


    // -------------------
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
          setUser(currentUser);
          setLoading(false);
        });
        return () => {
          unsubscribe();
        };
      }, []);
    // ------------------

    const userInfo = {
        user,
        setUser,
        loading,
        setLoading,
        createUser,
        signinUser,
        updateUser,
        signOutUser
    }

  return (
    <AuthContext.Provider value={userInfo} >
          {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider