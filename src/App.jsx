import './App.css'
import twiter1 from './assets/twitt.png'
import apple from './assets/download.png'
import google from './assets/google.png'
function App()
{
  return(
<div className='App'>
  <div className='logo-box'>
    <img src={twiter1} alt='Twiter logo' className='twiterlogo'/>
    <h2>Sign in to Twiter</h2>
<button>
  <img src={google} alt="google" />
  Sign in with Google
</button>
<button>
  <img src={apple} alt="google" />
  Sign in with Google
</button>
<hr></hr>
<span>Or</span>
<form>
    <input type="text" placeholder="Enter Email id or Phone no"/>
    <button>
  Ok
</button>
  </form>
  <button>
   Forget Password
</button>
<p>Don't have an Account <a>Sing up</a></p>
  
  
  </div>
  

</div>
  );
}
export default App;