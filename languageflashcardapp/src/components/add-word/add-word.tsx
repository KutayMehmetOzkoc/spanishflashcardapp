import React, { useState } from 'react';
import { Word } from '../../utils/types';

interface Props {
  kelimeler: Word[];
  setKelimeler: React.Dispatch<React.SetStateAction<Word[]>>;
  geriDon: () => void;
}

const AddWord: React.FC<Props> = ({ kelimeler, setKelimeler, geriDon }) => {
  const [isp, setIsp] = useState('');
  const [tr, setTr] = useState('');

  const ekle = () => {
    if (!isp || !tr) return alert("Lütfen her iki alanı da doldurun!");

    const yeniKelime: Word = {
      id: Date.now(), // Benzersiz bir ID için zaman damgası
      ispanyolca: isp,
      turkce: tr,
      dogru: 0,
      yanlis: 0
    };

    setKelimeler([...kelimeler, yeniKelime]);
    setIsp('');
    setTr('');
    alert("Kelime başarıyla eklendi!");
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Yeni Kelime Ekle</h2>
      <input 
        placeholder="İspanyolca" 
        value={isp} 
        onChange={e => setIsp(e.target.value)} 
        style={inputStyle}
      />
      <br />
      <input 
        placeholder="Türkçe" 
        value={tr} 
        onChange={e => setTr(e.target.value)} 
        style={inputStyle}
      />
      <br />
      <button onClick={ekle} style={btnStyle}>Ekle</button>
      <button onClick={geriDon} style={{...btnStyle, backgroundColor: 'gray'}}>Geri</button>
    </div>
  );
};

const inputStyle = { padding: '10px', margin: '5px', width: '200px' };
const btnStyle = { padding: '10px 20px', cursor: 'pointer', backgroundColor: 'green', color: 'white', border: 'none', margin: '5px' };

export default AddWord;