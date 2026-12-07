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
    <section className="max-w-lg space-y-4">
      <h1 className="text-2xl font-bold">Upload</h1>
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex flex-col gap-1">
          <label htmlFor="title" className="text-sm font-medium">
            Title
          </label>
          <input
            name="title"
            type="text"
            id="title"
            onChange={handleInputChange}
            className="rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm focus:border-blue-600 focus:outline-none dark:border-slate-700"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="description" className="text-sm font-medium">
            Description
          </label>
          <textarea
            name="description"
            rows={5}
            id="description"
            onChange={handleInputChange}
            className="rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm focus:border-blue-600 focus:outline-none dark:border-slate-700"
          ></textarea>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="file" className="text-sm font-medium">
            File
          </label>
          <input
            name="file"
            type="file"
            id="file"
            accept="image/*, video/*"
            onChange={handleFileChange}
            className="block w-full text-sm file:mr-4 file:cursor-pointer file:rounded-lg file:border-0 file:bg-slate-200 file:px-3 file:py-2 file:text-sm file:font-semibold hover:file:bg-slate-300 dark:file:bg-slate-800 dark:file:text-slate-100 dark:hover:file:bg-slate-700"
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
          className="block rounded-lg border border-slate-200 object-cover dark:border-slate-700"
        />
        <button
          type="submit"
          disabled={file && inputs.title.length > 3 ? false : true}
          className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Upload
        </button>
      </form>
    </section>
  );
};

export default Upload;
