import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, sendEmailVerification, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import { auth } from './firebase___auth';
import { MutatingDots } from 'react-loader-spinner';

const AuthProvider = ({children}) => {
    const [user, setUser] = useState({})
    const [loading, setLoading] = useState(true)
    const [sucessToast, setSucessToast] = useState(false)
    

    const createUser = (email, password)=>{
        setLoading(false)
       return createUserWithEmailAndPassword(auth, email, password)
    }

    const updateUserProfile = (updatedDetails)=>{
       return updateProfile(auth.currentUser, updatedDetails)
    }

    const logInUser = (email, password)=>{
        setLoading(false)
        return signInWithEmailAndPassword(auth, email, password)
    }

    const signOutUser = ()=>{
        setLoading(false)
        return signOut(auth)
    }

    const emailVerification = ()=>{
        setLoading(false)
        return sendEmailVerification(auth.currentUser)
    }

    const AllInformation = {
        createUser,
        updateUserProfile,
        setUser,
        user, 
        logInUser,
        signOutUser,
        emailVerification,
        setSucessToast,
        sucessToast
    }


    useEffect(()=>{
        const userInfo = onAuthStateChanged(auth, (user)=>{
            setUser(user)
            setLoading(false)
        })

        return ()=>{
            userInfo()
        }
    }, [])

    if(loading === true){
        return <div className='flex items-center justify-center min-h-screen'><MutatingDots
visible={true}
height="100"
width="100"
color="#1b11a7"
secondaryColor="#1b11a7"
radius="12.5"
ariaLabel="mutating-dots-loading"
wrapperStyle={{}}
wrapperClass=""
/></div>
    }

    return (
        <AuthContext value={AllInformation}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;