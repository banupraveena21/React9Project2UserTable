import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import React from 'react';

function App() {
  const users = [
    { id: 1, name: 'Anu', age: 24 },
    { id: 2, name: 'Banu', age: 30 },
    { id: 3, name: 'Mala', age: 27 },
    { id: 4, name: 'Guna', age: 22 },
  ];

  return (
    <div className="min-h-screen bg-blue-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-6 text-blue-800">👥 User Table</h1>

      <div className="overflow-x-auto w-full max-w-2xl">
        <table className="min-w-full bg-white rounded-lg shadow-md">
          <thead>
            <tr className="bg-blue-200 text-left">
              <th className="py-3 px-4 font-semibold text-blue-900">Name</th>
              <th className="py-3 px-4 font-semibold text-blue-900">Age</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <React.Fragment key={user.id}>
                <tr className="border-t">
                  <td className="py-2 px-4 text-gray-800">{user.name}</td>
                  <td className="py-2 px-4 text-gray-800">{user.age}</td>
                </tr>
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
