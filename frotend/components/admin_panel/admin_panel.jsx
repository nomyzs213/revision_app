import TopMenu from "../general_components/top_menu/top_menu.jsx";
import Footer from "../general_components/footer/footer.jsx";
import { useState } from "react";
import "./admin_panel.css";
import "../../global_styles.css";

const initialUsers = [
    {
        id: 1,
        name: "Jan Kowalski",
        email: "jan@example.com",
        role: "Użytkownik",
        banned: false,
    },
    {
        id: 2,
        name: "Anna Nowak",
        email: "anna@example.com",
        role: "Admin",
        banned: false,
    },
    {
        id: 3,
        name: "Piotr Wiśniewski",
        email: "piotr@example.com",
        role: "Użytkownik",
        banned: false,
    },
];

const AdminPanel = () => {
    const [users, setUsers] = useState(initialUsers);

    const banUser = (userId) => {
        setUsers((currentUsers) =>
            currentUsers.map((user) =>
                user.id === userId ? { ...user, banned: !user.banned } : user,
            ),
        );
    };

    const deleteUser = (user) => {
        const shouldDelete = window.confirm(
            `Czy na pewno chcesz usunąć konto użytkownika ${user.name}?`,
        );

        if (shouldDelete) {
            setUsers((currentUsers) =>
                currentUsers.filter((currentUser) => currentUser.id !== user.id),
            );
        }
    };

    return (
        <>
            <TopMenu />
            <div className="admin-panel">
                <h1>Użytkownicy</h1>

                <table className="users-table">
                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>Imię i nazwisko</th>
                        <th>Email</th>
                        <th>Rola</th>
                        <th>Status konta</th>
                        <th>Akcje</th>
                    </tr>
                    </thead>
                    <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.role}</td>
                            <td className={user.banned ? "banned-status" : "active-status"}>
                                {user.banned ? "Zbanowany" : "Aktywny"}
                            </td>
                            <td>
                                <div className="user-actions">
                                    <button
                                        className="ban-button"
                                        type="button"
                                        onClick={() => banUser(user.id)}
                                    >
                                        {user.banned ? "Odbanuj" : "Zbanuj"}
                                    </button>
                                    <button
                                        className="delete-button"
                                        type="button"
                                        onClick={() => deleteUser(user)}
                                    >
                                        Usuń konto
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
            <Footer />
        </>
    );
};

export default AdminPanel;