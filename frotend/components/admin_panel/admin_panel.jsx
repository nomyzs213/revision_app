import TopMenu from "../general_components/top_menu/top_menu.jsx";
import Footer from "../general_components/footer/footer.jsx";
import { useState } from "react";
import "./admin_panel.css";
import "../../global_styles.css";


const AdminPanel = () => {
    const [users, setUsers] = useState(null);

    const permbanUser = async (user) => {
      try{
        const response = await fetch("/api/permban-user", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: user['ID']
          })
        });

        if(!response.ok){
          alert("problem z wykonaniem akcji.Spróbój ponownie później");
          return;
        }

        let newUser = user;
        newUser["isBanned"] = true;
        setUsers(prevState => prevState.replace(user, newUser));
      }
      catch{
        window.location.replace("/pages/errors/500.html");
      }
    }

    const deleteUser = async (user) => {
      try{
        const response = await fetch("/api/delete-user", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: user['ID']
          })
        });

        if(!response.ok){
          alert("problem z wykonaniem akcji.Spróbój ponownie później");
          return;
        }
        setUsers(prevState => prevState.filter(u => u !== user));
      }
      catch{
        window.location.replace("/pages/errors/500.html");
      }
    }

  const revokeBan = async (user) => {
    try{
      const response = await fetch("/api/revoke-ban", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: user['ID']
        })
      });

      if(!response.ok){
        alert("problem z wykonaniem akcji.Spróbój ponownie później");
      }

      let newUser = user;
      newUser["IsBanned"] = false;
      setUsers(prevState => prevState.replace(user, newUser));
    }
    catch{
      window.location.replace("/pages/errors/500.html");
    }
  }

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
              <th>IP</th>
              <th>Akcje</th>
            </tr>
          </thead>
          <tbody>
            {[users].map((user) => (
              <tr key={user.id}>
                <td>{user["ID"]}</td>
                <td>{user["Username"]}</td>
                <td>{user["Email"]}</td>
                <td>{user["IsAdmin"] === 1 ? "admin" : "normalny"}</td>
                <td className={Boolean(user['IsBanned']) ? "banned-status" : "active-status"}>
                  {user.banned ? "Zbanowany" : "Aktywny"}
                </td>
                <td>
                  {user["IP"]}
                </td>
                <td>
                  <div className="user-actions">
                    <button
                      className="ban-button"
                      type="button"
                      onClick={() =>{
                        Boolean(user['IsBanned']) ? revokeBan(user) : permbanUser(user)
                      }}
                    >
                      {Boolean(user['IsBanned']) ? "Odbanuj" : "Zbanuj"}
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
