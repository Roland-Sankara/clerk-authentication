import { SignInButton, SignedOut, SignedIn, UserButton } from '@clerk/clerk-react';
import './App.css';

function App(){
  return (
    <div>
      <header>
        <SignedOut>
          <SignInButton />
        </SignedOut>
        <SignedIn>
          <UserButton />
        </SignedIn>
      </header>
      <h1>Hello</h1>
    </div>
  )
}

export default App;