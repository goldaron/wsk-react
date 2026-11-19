import {useState} from 'react';

// Yleiskäyttöinen custom hook lomakkeiden tilan ja lähetyksen hallintaan
const useForm = (callback, initState) => {
  // inputs pitää kirjaa lomakkeen syötekenttien arvoista (esim. {username: '', password: ''})
  const [inputs, setInputs] = useState(initState);

  // Kutsutaan kun lomake lähetetään (onSubmit)
  const handleSubmit = (event) => {
    if (event) {
      // Estetään selaimen oletustoiminto (sivun uudelleenlataus)
      event.preventDefault();
    }
    // Kutsutaan komponentin antamaa varsinaista käsittelyfunktiota (esim. doLogin tai doRegister)
    callback();
  };

  // Kutsutaan aina kun käyttäjä kirjoittaa johonkin lomakkeen kenttään (onChange)
  const handleInputChange = (event) => {
    event.persist();
    console.log(event.target.name, event.target.value);
    // Päivitetään vain muuttuneen kentän arvo (event.target.name) ja säilytetään muut kentät (...inputs)
    setInputs((inputs) => ({
      ...inputs,
      [event.target.name]: event.target.value,
    }));
  };

  return {
    handleSubmit,
    handleInputChange,
    inputs,
  };
};

export default useForm;
