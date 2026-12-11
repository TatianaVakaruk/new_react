import React, {Component} from 'react';

class User extends Component {
  state = {
    userName: this.props.match.params.userId,
    location: '',
    avatarUrl: '',
  }
  componentDidMount(){
    this.fetchUserData();
  }
     componentDidUpdate(prevProps) {
    if (prevProps.match.params.userId !== this.props.match.params.userId) {
      this.fetchUserData();
    }
  }
  fetchUserData() {
    fetch(`https://api.github.com/users/${this.props.match.params.userId}`)
      .then(response => response.json())
      .then(data => {
        this.setState({
          userName: data.name || this.props.match.params.userId,
          location: data.location || '',
          avatarUrl: data.avatar_url || '',
        });
      });
  }
  render() {
    return (
        <>
    <div className="user">
      <img
        alt="User Avatar"
        src={this.state.avatarUrl}
        className="user__avatar"
      />
      <div className="user__info">
        <span className="user__name">{this.state.userName}</span>
        <span className="user__location">{this.state.location}</span>
      </div>
    </div>
    </>
    )
  }
       
}
export default User;