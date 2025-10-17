import { GithubAuthProvider, GoogleAuthProvider, signInWithPopup, } from 'firebase/auth';
import { auth } from '../../firebase/firebase.init'
import React, { useState } from 'react';



// const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const provider = new GithubAuthProvider();
// provider.addScope('user:email');

const Login = () => {
    const [user, setuser] = useState(null)
    const handleSignInWithGoogle = () => {
        signInWithPopup(auth, googleProvider)
            .then(result => setuser(result.user))
            .catch(error => console.log(error))
    }
    const handleSignInWithGithub = () => {
        signInWithPopup(auth, provider)
            .then(result => {
                console.log(result.user)
                const loggedInUser = result.user;
                if(!loggedInUser.email) {
                    if(loggedInUser.providerData){
                        const gitProvider = loggedInUser
                        .providerData.find(p => p.providerId==="github.com")
                        if(gitProvider && gitProvider.email) {
                            // console.log(gitProvider.email)
                            loggedInUser.email =  gitProvider.email;
                        }
                    }
                }
                setuser(result.user)
            })
            .catch(error => console.log(error))
    }

    const handleSignOut = () => {
        setuser(null)
    }

    console.log(user)
    return (
        <div>
            <h2>Please Log In</h2>
            {
                user ?
                    <button onClick={handleSignOut}>Sign Out</button> :
                    <div>
                        <button onClick={handleSignInWithGoogle}>Sign in with google</button>
                        <button onClick={handleSignInWithGithub}>Sign in with Github</button>
                    </div>
            }


            {
                user &&
                <div>
                    <h3>{user.displayName}</h3>
                    <p>Email: {user.email}</p>
                    <img src={user.photoURL} alt="" />
                </div>
            }
        </div>
    );
};

export default Login;