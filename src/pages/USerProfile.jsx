import React from 'react';
import { useParams } from 'react-router-dom';

const UserProfile = () => {
  const { id } = useParams();
  return (
    <div>
      <h1>Perfil do Usuário</h1>
      <p>ID do Usuário: {id}</p>
    </div>
  );
};

export default UserProfile;