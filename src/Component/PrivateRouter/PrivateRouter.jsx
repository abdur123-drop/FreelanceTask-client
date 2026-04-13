import React, { use } from 'react';
import { AuthContext } from '../Auth/AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrivateRouter = ({children}) => {

    const {user} = use(AuthContext)
    const loader = useLocation()
        

    if(!user){
        return <Navigate state={loader?.pathname} to={'/signIn'}></Navigate>
    }

    return children
        
};

export default PrivateRouter;