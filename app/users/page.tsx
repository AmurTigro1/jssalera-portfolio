
export default async function Users() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await res.json();
    
  return (
    <div>
        <h1>Users Page</h1>
        <div>
            <h2>Users:</h2>
            <ul>
                {users.map((user: {id: number; name: string; username: string}) => (
                    <li key={user.id}>
                        <h3>{user.name}</h3>
                    </li>
                ))}
            </ul>
        </div>
    </div>
  )
}
