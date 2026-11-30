import Users from './Users';
import NewUser from './NewUser';
import UserProvider from './UseContextHook/UserContextApi'


const UserManagmentApp = () => {

   
    return (
        <>
            <h5>User Managment App | useContext Hook </h5>
            <UserProvider>
                <NewUser />
                <Users />
            </UserProvider>    
    
        </>
    )
}

export default UserManagmentApp;
