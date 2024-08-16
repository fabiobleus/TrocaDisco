
import React from 'react';
import './../componentes/footer.css'
import './../css/userMenu.css'

import { Link, useNavigate } from 'react-router-dom';

function UserMenu() {
  const navigate = useNavigate();
  return (
    <>
      <div className='userMenu'>
        <div>

          <button className="userMenuButton" onClick={() => { navigate('/my-account') }}>Minha Conta</button> <br />
          <button className="userMenuButton" onClick={() => { navigate('/register-user')}}>Meus Dados</button> <br />
          <button className="userMenuButton" onClick={() => { navigate('/my-ads') }}>Meus Produtos</button> <br />
          <button className="userMenuButton" onClick={() => { }}>Propostas Recebidas</button> <br />
          <button className="userMenuButton" onClick={() => { }}>Propostas Enviadas</button> <br />


        </div>

      </div>

    </>
  );
}

export default UserMenu;

