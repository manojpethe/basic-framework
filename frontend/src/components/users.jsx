import { useEffect, useState } from "react";

function Users() {

    const [ users, setUsers] = useState([]);

    async function getData() {
    const url = "http://localhost/api/users";
    try {
        const response = await fetch(url);
        if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        setUsers(result);
        } catch (error) {
            console.error(error.message);
        }
    }

    const setCookie=()=>{
        document.cookie = "username=manojpethe; path=/";
    }

    useState(()=>{
        getData();
    },[])

    return (  
        <>
        {JSON.stringify(users)}
        <button onClick={()=>{setCookie()}}>set Cookie</button>
        </>
    );
}

export default Users;