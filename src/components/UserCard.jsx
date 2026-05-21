// src/components/UserCard.jsx

// { name, role, city } — destructuring props directly (preferred style)
// Each prop corresponds to an attribute passed from the parent
function UserCard({ 
    name = 'Unknown User', 
    role = 'Member', 
    city = 'Nigeria',
        }) {
     return (
         <div style={{
             background: 'white',
             border: '1px solid #e5e7eb',
             borderRadius: '8px',
             padding: '16px',
             marginBottom: '12px',
         }}>
            <h3 style={{color:  '#1e3a5f'}}>{name}</h3>
            <p>Role: {role}</p>
            <p>City: {city}</p>
         </div>
     );
    }

 export default UserCard;