import "./UserCard.css"
export const UserCard = ({ user }) => {

    return <div className="user-card">
        <div>👤 {user.name}</div>
        <div>🕻 {user.phone}</div>
        <div>📍 {user.address.street} {user.address.suite}, {user.address.city}</div>
    </div>
}