import React from "react";
const users = [
  { id: 1, name: "John Doe", email: "john@example.com", isActive: true },
  { id: 2, name: "Jane Smith", email: "jane@example.com", isActive: false },
  { id: 3, name: "Mike Johnson", email: "mike@example.com", isActive: true },
  { id: 4, name: "Sarah Lee", email: "sarah@example.com", isActive: true },
  { id: 5, name: "David Kim", email: "david@example.com", isActive: false },
];
const List = () => {
  return (
    <div>
      {users.map((user) => (
        <div key={user.id}>
          {user.name} - {user.email}
        </div>
      ))}
    </div>
  );
};

export default List;
