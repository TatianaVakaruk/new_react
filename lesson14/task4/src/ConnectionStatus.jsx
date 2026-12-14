import React from 'react';
import {useState, useEffect} from 'react';

const ConnectionStatus = () => {
  const [isConnect, setIsConnect] = useState(navigator.onLine);
  useEffect(() => {
    const hangleOnline = () => setIsConnect(true);
    const hangleOffline = () => setIsConnect(false);
    window.addEventListener('online', hangleOnline);
    window.addEventListener('offline', hangleOffline);
    return () => {
      window.removeEventListener('online', hangleOnline);
      window.removeEventListener('offline', hangleOffline);
    }
  }, []);
  let statusText = isConnect ? 'online' : 'offline';
  let addClass = isConnect ? 'status' : 'status status_offline';
  return <div className={addClass}>{statusText}</div>
}

// class ConnectionStatus extends Component {
//   state = {
//     isConnect: navigator.onLine
//   }
//   componentDidMount(){
//     window.addEventListener('online', this.hangleOnline);
//     window.addEventListener('offline', this.hangleOffline);

//   }
//   componentWillUnmount() {
//     window.removeEventListener('online', this.hangleOnline);
//     window.removeEventListener('offline', this.hangleOffline);
//   }
//    hangleOnline= () => {
//     this.setState({
//       isConnect: true
//     })
//    }
//    hangleOffline= () => {
//     this.setState({
//       isConnect: false
//     })
//    }
//  render(){
//   const {isConnect} = this.state;
//   let statusText = isConnect ? 'online' : 'offline';
//   let addClass = isConnect ? 'status' : 'status status_offline';
//   return <div className={addClass}>{statusText}</div>
//  }
// }
export default ConnectionStatus;