import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../provider/AuthContext'
import { getAuth } from 'firebase/auth'
import { Helmet } from 'react-helmet'
import { toast } from 'react-toastify'

const Profile = () => {
  const {user,updateUser, setUser} = useContext(AuthContext)
  const [name, setName] = useState('')
  const [photo, setPhoto] = useState('') 

  useEffect(()=>{
    if(user){
      setName(user.displayName || '')
      setPhoto(user.photoURL || '')
    }
  },[user])

  const handleSubmit = (e) => {
    e.preventDefault();
  
    updateUser({
      displayName: name,
      photoURL: photo,
    })
      .then(() => {
        const auth = getAuth();
        return auth.currentUser.reload(); // 🔄 Reload user from Firebase
      })
      .then(() => {
        const auth = getAuth();
        const updatedUser = {
          ...auth.currentUser, // create a new object to trigger re-render
        };
        setUser(updatedUser); // 🔁 Force re-render
        toast.success("✅ Profile updated successfully!");
      })
      .catch(() => {
        toast.error("❌ Profile update failed.");
      });
  };
  
  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded-xl">
       <Helmet>
        <title>My Profile | Eventoria</title>
        <meta name="description" content="This is your profile page on Eventoria." />
      </Helmet>
      <h2 className="text-2xl font-bold mb-4 text-center">My Profile</h2>
      <div className="text-center mb-6">
        <img
          src={user?.photoURL}
          alt="Profile"
          className="w-24 h-24 rounded-full mx-auto mb-2"
        />
        <p><strong>Name:</strong> {user?.displayName}</p>
        <p><strong>Email:</strong> {user?.email}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full input input-bordered"
          placeholder="Update Name"
          required
        />
        <input
          type="text"
          value={photo}
          onChange={(e) => setPhoto(e.target.value)}
          className="w-full input input-bordered"
          placeholder="Update Photo URL"
          required
        />
        <button type="submit" className="btn btn-primary w-full">
          Update Profile
        </button>
      </form>
    </div>
  )
}

export default Profile