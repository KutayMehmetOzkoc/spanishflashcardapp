import React, { useState } from 'react';
import { Word } from '../../utils/types';

interface Props {
  kelimeler: Word[];
  setKelimeler: React.Dispatch<React.SetStateAction<Word[]>>;
  geriDon: () => void;
}

const QuizScreen: React.FC<Props> = ({ kelimeler, setKelimeler, geriDon }) => {
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState('');

  const currentWord = kelimeler[index];

  const kontrolEt = () => {
    const isCorrect = input.toLowerCase().trim() === currentWord.turkce.toLowerCase().trim();
    
    // Ana listedeki doğru/yanlış sayılarını güncelle
    const updatedWords = kelimeler.map(w => {
      if (w.id === currentWord.id) {
        return isCorrect ? { ...w, dogru: w.dogru + 1 } : { ...w, yanlis: w.yanlis + 1 };
      }
      return w;
    });

    setKelimeler(updatedWords);
    setFeedback(isCorrect ? "✅ Doğru!" : `❌ Yanlış! Doğrusu: ${currentWord.turkce}`);

    setTimeout(() => {
      setFeedback('');
      setInput('');
      setIndex(Math.floor(Math.random() * kelimeler.length));
    }, 1500);
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h3>Bu kelimenin Türkçesi nedir?</h3>
      <h1 style={{ color: '#007bff' }}>{currentWord.ispanyolca}</h1>
      
      <input 
        type="text" 
        value={input} 
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && kontrolEt()}
        style={{ padding: '10px', fontSize: '18px' }}
      />
      <br />
      <button onClick={kontrolEt} style={{ margin: '10px', padding: '10px 20px' }}>Kontrol Et</button>
      
      {feedback && <p style={{ fontSize: '20px', fontWeight: 'bold' }}>{feedback}</p>}
      
      <div style={{ marginTop: '30px' }}>
        <button onClick={geriDon}>Testi Bitir</button>
      </div>
    </div>
  );
};

export default QuizScreen;