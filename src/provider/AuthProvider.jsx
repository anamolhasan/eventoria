import React, { useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'
import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import { app } from '../firebase/firebase.config';

const AuthProvider = ( {children}) => {
   const [user, setUser] = useState(null)
   const [loading, setLoading] = useState(true)

   const provider = new GoogleAuthProvider()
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

    // sign in google
    const signinGoogle = () => {
      setLoading(true)
      return signInWithPopup(auth,provider)
    }

    // update user
    const updateUser = (updateData) => {
      setLoading(true);
      return updateProfile(auth.currentUser, updateData)
        .finally(() => {
          setLoading(false); // ✅ লোডিং বন্ধ করা হচ্ছে
        });
    };

    // reset password
    const resetPassword = (email) => {
      setLoading(true);
      return sendPasswordResetEmail(auth, email)
    }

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
        signinGoogle,
        updateUser,
        resetPassword,
        signOutUser
    }

  return (
    <AuthContext.Provider value={userInfo} >
          {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider