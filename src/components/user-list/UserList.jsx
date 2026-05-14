import {useEffect, useState} from "react";
import {fetchUsers} from "../../api/users-api.js";
import "./UserList.css";
import {UserCard} from "../user-card/UserCard.jsx";

export const UserList = () => {

    const [users, setUsers] = useState([])

    useEffect(() => {
        fetchUsers().then(res => setUsers(res))
    }, [])

    return <div className="user-list">
        <h1>Users</h1>
        {users?.map(user => <UserCard user={user} key={user.id}/>)}
    </div>
}