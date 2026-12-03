import {useState} from 'react';
import {useNavigate} from 'react-router';
import {useFile, useMedia} from '../hooks/apiHooks';
import useForm from '../hooks/formHooks';

// Tiedostonlatausnäkymä (/upload)
const Upload = () => {
  // Tila valitulle tiedostolle (File-objekti)
  const [file, setFile] = useState(null);
  const {postFile} = useFile();
  const {postMedia} = useMedia();
  const navigate = useNavigate();

  // Lomakkeen tekstikenttien alkuarvot
  const initValues = {
    title: '',
    description: '',
  };

  // Otetaan useForm-hookista tekstikenttien tila ja tapahtumankäsittelijät
  const {inputs, handleInputChange, handleSubmit} = useForm(
    doUpload,
    initValues,
  );

  // Kutsutaan kun käyttäjä valitsee tiedoston <input type="file"> -kentästä
  const handleFileChange = (evt) => {
    if (evt.target.files) {
      console.log(evt.target.files[0]);
      setFile(evt.target.files[0]);
    }
  };

  // Kutsutaan kun lomake lähetetään:
  // 1. Lähetetään ensin tiedosto Upload-palvelimelle (postFile)
  // 2. Tallennetaan palautuneet tiedostotiedot + lomakkeen otsikko/kuvaus Media API:in (postMedia)
  // 3. Ohjataan käyttäjä etusivulle
  async function doUpload() {
    try {
      const token = localStorage.getItem('token');
      const fileResult = await postFile(file, token);
      const mediaResult = await postMedia(fileResult, inputs, token);
      console.log('mediaResult:', mediaResult);
      navigate('/');
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <>
      <h1>Upload</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            name="title"
            type="text"
            id="title"
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="description">Description</label>
          <textarea
            name="description"
            rows={5}
            id="description"
            onChange={handleInputChange}
          ></textarea>
        </div>
        <div>
          <label htmlFor="file">File</label>
          <input
            name="file"
            type="file"
            id="file"
            accept="image/*, video/*"
            onChange={handleFileChange}
          />
        </div>
        {/* Näytetään valitun kuvan esikatselu tai paikkamerkkikuva */}
        <img
          src={
            file
              ? URL.createObjectURL(file)
              : 'https://placehold.co/200?text=Choose+image'
          }
          alt="preview"
          width="200"
        />
        <button
          type="submit"
          disabled={file && inputs.title.length > 3 ? false : true}
        >
          Upload
        </button>
      </form>
    </>
  );
};

export default Upload;
