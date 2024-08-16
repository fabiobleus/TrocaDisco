import { json, redirect, useNavigate, useParams } from "react-router-dom";
import Header from "../componentes/header"
import Footer from "../componentes/footer";
import { useEffect, useState } from "react";

const ProfilePage = () => {
  const navigate = useNavigate();
  auth: localStorage.getItem('tokenTD')
  const jsonToBase64 = (json) => {
    return json.photo[0].base64;
  };
  const jsonToName = (json) => {
    return json.photo[0].name;
  };
  function base64ToFile(base64String, filename) {
    // Dividir a string base64 para obter o tipo de arquivo e os dados base64
    if (!base64String || !filename) {
      return
    }
    const [mimePart, dataPart] = base64String.split(',');
    const mimeType = mimePart.match(/:(.*?);/)[1];

    // Decodificar a string base64
    const byteCharacters = atob(dataPart);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);

    // Criar um Blob a partir dos dados decodificados
    const blob = new Blob([byteArray], { type: mimeType });

    // Criar um objeto URL para o Blob
    const url = URL.createObjectURL(blob);
    return url

  }
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    endereco: '',
    complemento: '',
    city: '',
    uf: '',
    cep: '',
    photo: ''
  });
  const [anuncios, setAnuncios] = useState({});
  const [loading, setLoading] = useState(true);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: ''
  });
  const options = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/JSON',
      auth: localStorage.getItem('tokenTD')

    }
  };
  useEffect(() => {
    // Fetch user data and ads from the API
    fetchUserData();
    fetchUserAds();
  }, []);

  const fetchUserData = async () => {
    // Fetch user data from API
    const response = await fetch('http://localhost:3000/api/user/', options);
    const data = await response.json();
    setUserData(data);
  };

  const fetchUserAds = async () => {


    // Fetch user ads from API
    const response = await fetch('http://localhost:3000/api/user/product/', options);
    const data = await response.json();
    console.log(data.product)
    setAnuncios(data.product);

    setLoading(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData({ ...passwordData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Update user data via API
    const response = await fetch('http://localhost:5000/api/user', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(userData)
    });
    const data = await response.json();
    alert(data.message);
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    // Change user password via API
    const response = await fetch('http://localhost:5000/api/user/change-password', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(passwordData)
    });
    const data = await response.json();
    alert(data.message);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setUserData({ ...userData, foto: reader.result });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-height-500" style={{ minHeight: '100vh' }}>
      <Header />
      <div className="container mt-4">
        <h1>Seus Dados</h1>
        <div className="row">
          <div className="col-md-3">
            <div className="mb-3">
              <label htmlFor="inputUserPhoto" className="form-label">Foto:</label>
              <input type="file" className="form-control" id="inputUserPhoto" onChange={handleFileChange} />
              {userData.foto && <img src={userData.foto} alt="Foto do Usuário" className="img-fluid rounded mb-4 w-50" />}
            </div>
          </div>
          <div className="col-md-6">
            <form onSubmit={handleSubmit} className="form-container">
              <div className="mb-3">
                <label htmlFor="inputNome" className="form-label">Nome:</label>
                <input type="text" className="form-control" id="inputNome" text-align="left" name="name" value={userData.name} onChange={handleInputChange} style={{ textAlign: 'left', paddingLeft: '10px' }} />
              </div>
              <div className="mb-3">
                <label htmlFor="inputEmail" className="form-label">E-mail:</label>
                <input type="email" className="form-control" id="inputEmail" name="email" value={userData.email} onChange={handleInputChange} style={{ textAlign: 'left', paddingLeft: '10px' }} />
              </div>
              <div className="mb-3">
                <label htmlFor="inputEndereco" className="form-label">Endereço:</label>
                <input type="text" className="form-control" id="inputEndereco" name="address" value={userData.address} onChange={handleInputChange} style={{ textAlign: 'left', paddingLeft: '10px' }} />
              </div>
              <div className="mb-3">
                <label htmlFor="inputComplemento" className="form-label">Complemento:</label>
                <input type="text" className="form-control" id="inputComplemento" name="complemento" value={userData.complemento} onChange={handleInputChange} style={{ textAlign: 'left', paddingLeft: '10px' }} />
              </div>
              <div className="mb-3">
                <label htmlFor="inputCidade" className="form-label">Cidade:</label>
                <input type="text" className="form-control" id="inputCidade" name="city" value={userData.city} onChange={handleInputChange} style={{ textAlign: 'left', paddingLeft: '10px' }} />
              </div>
              <div className="mb-3">
                <label htmlFor="inputEstado" className="form-label">Estado:</label>
                <input type="text" className="form-control" id="inputEstado" name="uf" value={userData.uf} onChange={handleInputChange} style={{ textAlign: 'left', paddingLeft: '10px' }} />
              </div>
              <div className="mb-3">
                <label htmlFor="inputCep" className="form-label">Cep:</label>
                <input type="text" className="form-control" id="inputCep" name="cep" value={userData.cep} onChange={handleInputChange} style={{ textAlign: 'left', paddingLeft: '10px' }} />
              </div>
              <div className="d-grid">
                <button type="submit" className="btn btn-primary">Salvar Dados</button>
              </div>
            </form>
            <form onSubmit={handlePasswordSubmit} className="form-container mt-4">
              <h3>Alterar Senha</h3>
              <div className="mb-3">
                <label htmlFor="inputCurrentPassword" className="form-label">Senha Atual:</label>
                <input type="password" className="form-control" id="inputCurrentPassword" name="currentPassword" value={passwordData.currentPassword} onChange={handlePasswordChange} />
              </div>
              <div className="mb-3">
                <label htmlFor="inputNewPassword" className="form-label">Nova Senha:</label>
                <input type="password" className="form-control" id="inputNewPassword" name="newPassword" value={passwordData.newPassword} onChange={handlePasswordChange} />
              </div>
              <div className="d-grid">
                <button type="submit" className="btn btn-primary">Alterar Senha</button>
              </div>
            </form>
          </div>
          <div className="col-md-3">
            <h3>Seus Anúncios</h3>
            {loading ? (
              <p>Carregando anúncios...</p>
            ) : (
              <div>
                {anuncios.map((ad) => (

                    
                    <div style={{display: 'flex', justifyContent: 'space-between', height: '100px', alignItems: 'center', padding: '5px', border: '1px solid #ccc', marginBottom: '5px', borderRadius: '5px'}} key={ad.id} >

                      <img  src={`${base64ToFile(jsonToBase64(ad), jsonToName(ad))}`} width={80} height={80} alt={`Imagem ${ad.id}`} />
                     
                
                      <h5>{ad.title}</h5>
                      <img className="Edit" key={ad.id} src="\src\assets\edit.svg" width={20} height={20} alt={ad._id} onClick={() => { navigate(`/create-product/${ad._id}`) }}  />
                      {/* <img key={ad.id} src="\src\assets\proposal.svg" width={20} height={20} onClick={() => { photoDelete(ad._id) }} /> */}

                    </div>
                   

                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default ProfilePage;