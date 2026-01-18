import React, { useState, useEffect } from 'react';
import vocabData from './data/vocab.json';
import WordList from './components/word-list/wordlist.tsx';
import QuizScreen from './components/quiz-screen/quiz-screen.tsx';
import AddWord from './components/add-word/add-word.tsx';
import { Word } from './utils/types';
import './App.css';

function App() {
  // 1. Ekran Yönetimi State'i
  const [view, setView] = useState<'menu' | 'list' | 'quiz' | 'add'>('menu');

  // 2. Kelimeler State'i (LocalStorage kontrolü ile)
  const [kelimeler, setKelimeler] = useState<Word[]>(() => {
    const savedData = localStorage.getItem('ispanyolca_kelimeler');
    // Eğer tarayıcıda veri varsa onu getir, yoksa vocab.json'ı getir
    return savedData ? JSON.parse(savedData) : vocabData;
  });

  // 3. Verileri LocalStorage'a Kaydetme (Her kelime değişiminde çalışır)
  useEffect(() => {
    localStorage.setItem('ispanyolca_kelimeler', JSON.stringify(kelimeler));
  }, [kelimeler]);

  // 4. Uygulamayı Sıfırlama Fonksiyonu
  const verileriSifirla = () => {
    const onay = window.confirm(
      "İlerlemeniz silinecek ve yeni kelime listesi (vocab.json) yüklenecek. Emin misiniz?"
    );

    if (onay) {
      localStorage.removeItem('ispanyolca_kelimeler');
      setKelimeler(vocabData);
      setView('menu'); // Başarılı olunca ana menüye atar
      alert("Başarıyla sıfırlandı!");
    }
  };

  return (
    <div className="App">
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
      <h1 className="spain-title">¡Hola! İspanyolca</h1>
      <p className="spain-subtitle">Kelime Öğrenme Paneli</p>
    </header>

      <main>
        {/* --- ANA MENÜ --- */}
        {view === 'menu' && (
          <div className="menu-container">
            <button onClick={() => setView('quiz')} className="menu-btn primary">
              🚀 Çalışmaya Başla
            </button>
            <button onClick={() => setView('list')} className="menu-btn">
              📚 Kelime Listesi
            </button>
            <button onClick={() => setView('add')} className="menu-btn">
              ➕ Yeni Kelime Ekle
            </button>
          </div>
        )}

        {/* --- KELİME LİSTESİ EKRANI --- */}
        {view === 'list' && (
          <div className="card">
            <WordList 
              kelimeler={kelimeler} 
              geriDon={() => setView('menu')} 
            />
            
            {/* SIFIRLA BUTONU ALANI */}
            <div style={{ 
              marginTop: '30px', 
              paddingTop: '20px', 
              borderTop: '2px dashed #e2e8f0',
              textAlign: 'center'
            }}>
              <button 
                onClick={verileriSifirla} 
                className="menu-btn" 
                style={{ 
                  backgroundColor: '#ef4444', 
                  color: 'white', 
                  marginTop: '10px' 
                }}
              >
                ⚠️ Uygulamayı Sıfırla (JSON'u Yükle)
              </button>
              <p style={{ fontSize: '12px', color: '#64748b', marginTop: '10px' }}>
                Not: Bu buton vocab.json dosyasındaki yeni verileri çekmek için kullanılır.
              </p>
            </div>
          </div>
        )}

        {/* --- QUIZ EKRANI --- */}
        {view === 'quiz' && (
          <div className="card">
            <QuizScreen 
              kelimeler={kelimeler} 
              setKelimeler={setKelimeler} 
              geriDon={() => setView('menu')} 
            />
          </div>
        )}

        {/* --- YENİ KELİME EKLEME --- */}
        {view === 'add' && (
          <div className="card">
            <AddWord 
              kelimeler={kelimeler} 
              setKelimeler={setKelimeler} 
              geriDon={() => setView('menu')} 
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;