import { json, redirect, useNavigate, useParams } from "react-router-dom";
import Header from "../componentes/header"
import Footer from "../componentes/footer";
import UserMenu from "../componentes/usermenu";
import { useEffect, useState} from "react";

const MyAccount = (props) => {
  console.log(props.type, typeof (props.type))  ;
  const params = useParams();
  const navigate = useNavigate();
  // useNavigate.caller = () => {console.log('called')};
  const [ useType , setUseType ] = useState(props.type);
  // auth: localStorage.getItem('tokenTD')
  // console.log(useType)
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
  // const [userData, setUserData] = useState({
  //   name: '',
  //   email: '',
  //   endereco: '',
  //   complemento: '',
  //   city: '',
  //   uf: '',
  //   cep: '',
  //   photo: ''
  // });
  const [anuncios, setAnuncios] = useState({});
  // const [loading, setLoading] = useState(true);
  // const [passwordData, setPasswordData] = useState({
  //   currentPassword: '',
  //   newPassword: ''
  // });
  const [EF , useEF] = useState(false);
  const fetchUserAds = async () => {
    // console.log(options)
    const options = {
      method: 'GET',
      headers: {
        'Content-Type': 'application/JSON',
        auth: localStorage.getItem('tokenTD')
      }
    };
    // Fetch user ads from API
    const response = await fetch('http://localhost:3000/api/user/product/', options);
    const data = await response.json();
    // console.log(data.product)
    setAnuncios(data.product);
console.log(data.product);
useEF(true);
    // setLoading(false);
  };

  const fecthReceiveProposal = async () => {
    // console.log(options)
    const options = {
      method: 'GET',
      headers: {
        'Content-Type': 'application/JSON',
        auth: localStorage.getItem('tokenTD')
      }
    };
    // Fetch user ads from API
    const response = await fetch('http://localhost:3000/api/proposal/seller/' + localStorage.getItem('id'), options);
    const data = await response.json();
    // console.log(data.product)
    setAnuncios(data.product);
console.log(data.product);
useEF(true);
    // setLoading(false);
  };

  useEffect(() => {
    console.log('aaaaaa')

    try {
      // fetchUserData();
    // fetchUserAds();
 
    fetchUserAds();
    console.log('anuncio: ',anuncios)
   
    // console.log(useType)
    // console.log("use effect called")
    } catch (error) {
      console.error("deu ruim");
      
    }
    // Fetch user data and ads from the API
   
  }, []);

  const fetchUserData = async () => {
    console.log(options)
    // Fetch user data from API
    const response = await fetch('http://localhost:3000/api/user/', options);
    const data = await response.json();
    setUserData(data);
  };

  const fetchUserAdsMM = async () => {
    console.log(options)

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

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   // Update user data via API
  //   const response = await fetch('http://localhost:5000/api/user', {
  //     method: 'PUT',
  //     headers: {
  //       'Content-Type': 'application/json'
  //     },
  //     body: JSON.stringify(userData)
  //   });
  //   const data = await response.json();
  //   // alert(data.message);
  // };

  // const handlePasswordSubmit = async (e) => {
  //   e.preventDefault();
  //   // Change user password via API
  //   const response = await fetch('http://localhost:5000/api/user/change-password', {
  //     method: 'PUT',
  //     headers: {
  //       'Content-Type': 'application/json'
  //     },
  //     body: JSON.stringify(passwordData)
  //   });
  //   const data = await response.json();
  //   alert(data.message);
  // };

  // const handleFileChange = (e) => {
  //   const file = e.target.files[0];
  //   const reader = new FileReader();
  //   reader.onloadend = () => {
  //     setUserData({ ...userData, foto: reader.result });
  //   };
  //   reader.readAsDataURL(file);
  // };

  return (
    <div className="min-height-500" style={{ minHeight: '100vh' }}>
      <Header />
      <div style={{ display: 'flex', marginLeft: '5%', marginRight: '0px', gap: '3%' }}>
        <UserMenu />
        {props.type == 'MyAccount' && (
          <div className="sadas ">
            <h1>Minha Conta</h1>
            <form >
              <div className="form-group">
                <p>Olá, Fábio.. tudo bem?</p>
                <p> VocÊ tem 5 anuncios.</p>
                <p> VocÊ tem 5 propostas em seus anuncios.</p>
                <p> VocÊ tem 1 propostas em  anuncios de outros usuários.</p>
              </div>

            </form>
          </div>

        )}
        {props.type == 'MyAds' &&  EF === true &&(
          <div id="ads">
            {anuncios.map((ad) => (


              <div style={{ display: 'flex', justifyContent: 'space-between', height: '100px', alignItems: 'center', padding: '5px', border: '1px solid #ccc', marginBottom: '5px', borderRadius: '5px' }} key={ad.id} >

                <img src={`${base64ToFile(jsonToBase64(ad), jsonToName(ad))}`} width={80} height={80} alt={`Imagem ${ad.id}`} />


                <h5>{ad.title}</h5>
                <img className="Edit" key={ad._id} src="\src\assets\edit.svg" width={20} height={20} alt={ad._id} onClick={() => { navigate(`/create-product/${ad._id}`) }} />
                {/* <img key={ad.id} src="\src\assets\proposal.svg" width={20} height={20} onClick={() => { photoDelete(ad._id) }} /> */}

              </div>


            ))}
          </div>

        )}

      </div>

      <Footer />
    </div>
  );
}

export default MyAccount;