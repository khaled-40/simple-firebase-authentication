import { GoogleAuthProvider, signInWithPopup, } from 'firebase/auth';
import { auth} from '../../firebase/firebase.init'
import React from 'react';



// const auth = getAuth(app);
const provider = new GoogleAuthProvider();

const Login = () => {
    const handleSignInWithGoogle = () => {
        signInWithPopup(auth, provider)
            .then(result => console.log(result.user))
            .catch(error => console.log(error))
    }


    return (
        <div>
            <h2>Please Log In</h2>
            <button onClick={handleSignInWithGoogle}>Sign in with google</button>
        </div>
    );
};

export default Login;