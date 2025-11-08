import React, { useState } from 'react';
import { MessageCircle, Award, Headphones, Eye, Hand, X, Send, ChevronRight, CheckCircle, Upload, Star, Sparkles, Volume2, Music, Book } from 'lucide-react';

const PrehistoricLearningPortal = () => {
  const [showChatbot, setShowChatbot] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [completedActivities, setCompletedActivities] = useState([]);
  const [studentName, setStudentName] = useState('');
  const [showCertificate, setShowCertificate] = useState(false);
  const [certificateLevel, setCertificateLevel] = useState('');
  const [submissions, setSubmissions] = useState([]);
  const [showSubmissions, setShowSubmissions] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(true);

  const playClickSound = () => {
    if (!soundEnabled) return;
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 800;
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.1);
    } catch (e) {
      console.log('Audio not supported');
    }
  };

  const playSuccessSound = () => {
    if (!soundEnabled) return;
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 523.25;
      oscillator.type = 'triangle';
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.3);
    } catch (e) {
      console.log('Audio not supported');
    }
  };

  const playChatSound = () => {
    if (!soundEnabled) return;
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 600;
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.15);
    } catch (e) {
      console.log('Audio not supported');
    }
  };

  const activities = [
    {
      id: 1,
      title: 'Slaid Pembelajaran Genially',
      description: 'Terokai sumbangan teknologi zaman prasejarah melalui slaid interaktif yang menarik',
      type: 'visual',
      icon: <Eye className="w-6 h-6" />,
      color: 'from-pink-300 to-rose-300',
      emoji: '📊',
      link: 'https://view.genial.ly',
      instruction: 'Klik butang untuk lihat slaid interaktif tentang zaman prasejarah'
    },
    {
      id: 2,
      title: 'Penerokaan NotebookLM',
      description: 'Dengar dan pelajari tentang teknologi prasejarah dengan AI yang interaktif',
      type: 'auditory',
      icon: <Headphones className="w-6 h-6" />,
      color: 'from-rose-300 to-pink-400',
      emoji: '🎧',
      link: 'https://notebooklm.google.com',
      instruction: 'Gunakan NotebookLM untuk mendalami teknologi zaman prasejarah'
    },
    {
      id: 3,
      title: 'Cipta Poster Digital Canva',
      description: 'Bina poster kreatif menggunakan Canva berdasarkan pembelajaran anda',
      type: 'kinesthetic',
      icon: <Hand className="w-6 h-6" />,
      color: 'from-pink-400 to-fuchsia-300',
      emoji: '🎨',
      link: 'https://www.canva.com',
      instruction: 'Cipta poster digital yang menarik tentang teknologi prasejarah'
    },
    {
      id: 4,
      title: 'Hantar ke Seesaw',
      description: 'Kongsikan hasil kerja anda dengan guru dan rakan melalui Seesaw',
      type: 'kinesthetic',
      icon: <Upload className="w-6 h-6" />,
      color: 'from-fuchsia-300 to-pink-300',
      emoji: '📤',
      link: 'https://web.seesaw.me',
      instruction: 'Muat naik poster digital anda ke aplikasi Seesaw'
    },
    {
      id: 5,
      title: 'Google Sites Portfolio',
      description: 'Masukkan semua hasil kerja anda dalam Google Sites sebagai portfolio digital',
      type: 'kinesthetic',
      icon: <Book className="w-6 h-6" />,
      color: 'from-pink-300 to-rose-400',
      emoji: '🌐',
      link: 'https://sites.google.com',
      instruction: 'Susun portfolio pembelajaran anda di Google Sites'
    }
  ];

  const chatbotResponses = {
    'zaman prasejarah': 'Zaman Prasejarah adalah tempoh sebelum tulisan dicipta. Di Malaysia, ia bermula kira-kira 2 juta tahun lalu! Manusia pada zaman ini hidup dalam gua dan menggunakan alat batu. 🗿',
    'teknologi': 'Teknologi zaman prasejarah termasuk kapak batu, periuk tanah liat, api, dan alat memancing. Semua ini membantu manusia bertahan hidup dan berkembang! 🔥',
    'batu': 'Alat batu adalah teknologi pertama manusia. Mereka gunakan untuk memotong, memburu, menguliti haiwan, dan membuat rumah! Alat ini dipanggil "paleolitik". 🪨',
    'api': 'Api adalah penemuan paling penting! Ia membantu masak makanan, hangatkan badan, lindungi dari haiwan buas, dan membuat cahaya pada waktu malam! 🔥',
    'alat': 'Alat prasejarah dibuat dari batu, tulang, kayu dan tanduk haiwan. Mereka sangat pintar dalam membuat alat walaupun tiada mesin! 🔨',
    'gua': 'Manusia prasejarah tinggal dalam gua untuk perlindungan. Mereka juga melukis di dinding gua - ini adalah seni tertua dunia! 🏔️',
    'pemburu': 'Manusia prasejarah adalah pemburu-pengumpul. Mereka memburu haiwan dan mengumpul buah-buahan untuk makanan. 🏹',
    'hello': 'Selamat datang ke Portal Zaman Prasejarah! Saya gembira dapat membantu anda belajar! Ada apa yang nak ditanya? 😊',
    'hai': 'Hai! Selamat belajar! Tanya saya apa-apa tentang zaman prasejarah ya! 👋',
    'terima kasih': 'Sama-sama! Saya suka membantu! Teruskan belajar dengan bersemangat! 🌟',
    'tolong': 'Sudah tentu! Saya di sini untuk membantu. Apa yang anda perlukan? 💪',
    'aktiviti': 'Ada 5 aktiviti menarik: Slaid Genially, NotebookLM, Poster Canva, Hantar Seesaw, dan Google Sites. Cuba setiap satu! 📚',
    'sijil': 'Anda akan dapat sijil cantik bila habis semua aktiviti! Ada 4 tahap: CEMERLANG, BAIK, MEMUASKAN, dan SEDERHANA. 🏆',
    'default': 'Saya di sini untuk membantu! Tanya saya tentang zaman prasejarah, teknologi, alat batu, gua, atau aktiviti pembelajaran. 😊'
  };

  const handleChatSubmit = () => {
    if (!chatInput.trim()) return;
    
    playChatSound();
    const userMessage = { type: 'user', text: chatInput };
    setChatMessages([...chatMessages, userMessage]);
    
    setTimeout(() => {
      const lowerInput = chatInput.toLowerCase();
      let response = chatbotResponses.default;
      
      for (let key in chatbotResponses) {
        if (lowerInput.includes(key)) {
          response = chatbotResponses[key];
          break;
        }
      }
      
      playChatSound();
      setChatMessages(prev => [...prev, { type: 'bot', text: response }]);
    }, 1000);
    
    setChatInput('');
  };

  const handleChatKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleChatSubmit();
    }
  };

  const handleActivityClick = (activity) => {
    playClickSound();
    window.open(activity.link, '_blank');
  };

  const markComplete = (activityId) => {
    playSuccessSound();
    if (!completedActivities.includes(activityId)) {
      const newCompleted = [...completedActivities, activityId];
      setCompletedActivities(newCompleted);
      
      if (newCompleted.length === activities.length && studentName) {
        setTimeout(() => generateCertificate(newCompleted.length), 500);
      }
    }
  };

  const generateCertificate = (count) => {
    playSuccessSound();
    let level = '';
    if (count >= 5) level = 'CEMERLANG';
    else if (count >= 4) level = 'BAIK';
    else if (count >= 3) level = 'MEMUASKAN';
    else level = 'SEDERHANA';
    
    setCertificateLevel(level);
    setShowCertificate(true);
  };

  const handleSubmission = (activityId) => {
    playSuccessSound();
    const submission = {
      id: Date.now(),
      activityId,
      studentName,
      timestamp: new Date().toLocaleString('ms-MY', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      status: 'Dihantar'
    };
    setSubmissions([...submissions, submission]);
    markComplete(activityId);
  };

  const handleNameSubmit = () => {
    if (nameInput.trim()) {
      playSuccessSound();
      setStudentName(nameInput.trim());
    }
  };

  const handleNameKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleNameSubmit();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 10}s`
            }}
          >
            <div className="text-4xl opacity-20 transform rotate-12">
              {['🗿', '🪨', '🔥', '🏺', '🦴', '🌿', '🏹', '⛰️'][Math.floor(Math.random() * 8)]}
            </div>
          </div>
        ))}
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={`particle-${i}`}
            className="absolute w-2 h-2 bg-pink-300 rounded-full opacity-40 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${10 + Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      <header className="relative bg-gradient-to-r from-pink-400 via-rose-400 to-fuchsia-400 text-white py-8 shadow-2xl">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center space-x-4">
              <div className="text-6xl animate-bounce">🗿</div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2 drop-shadow-lg">Portal Zaman Prasejarah</h1>
                <p className="text-pink-100 text-sm md:text-lg">Inovasi Silam, Pembangunan Kini: Meneroka Sumbangan Teknologi Prasejarah</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => { playClickSound(); setSoundEnabled(!soundEnabled); }}
                className="bg-white text-pink-600 px-3 py-2 rounded-full hover:bg-pink-50 transition-all transform hover:scale-105 shadow-lg font-semibold flex items-center space-x-2"
              >
                {soundEnabled ? <Volume2 className="w-5 h-5" /> : <Music className="w-5 h-5" />}
                <span className="hidden sm:inline">{soundEnabled ? 'Bunyi On' : 'Bunyi Off'}</span>
              </button>
              <button
                onClick={() => { playClickSound(); setShowSubmissions(!showSubmissions); }}
                className="bg-white text-pink-600 px-3 py-2 rounded-full hover:bg-pink-50 transition-all transform hover:scale-105 shadow-lg font-semibold"
              >
                📝 <span className="hidden sm:inline">Semakan Guru</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {!studentName && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-md w-full mx-4 transform animate-bounce-in">
            <div className="text-center mb-6">
              <div className="text-6xl mb-4 animate-bounce">👋</div>
              <h2 className="text-3xl font-bold text-pink-600 mb-2">Selamat Datang!</h2>
              <p className="text-gray-600">Masukkan nama anda untuk mula belajar tentang zaman prasejarah</p>
            </div>
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              onKeyPress={handleNameKeyPress}
              placeholder="Nama saya..."
              className="w-full px-4 py-3 border-2 border-pink-300 rounded-xl focus:outline-none focus:border-pink-500 text-lg mb-4"
            />
            <button
              onClick={handleNameSubmit}
              className="w-full bg-gradient-to-r from-pink-400 to-rose-400 text-white py-3 rounded-xl hover:from-pink-500 hover:to-rose-500 transition-all transform hover:scale-105 shadow-lg font-bold text-lg"
            >
              Mula Belajar! 🚀
            </button>
          </div>
        </div>
      )}

      <main className="container mx-auto px-4 py-12 relative">
        <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 mb-12 border-4 border-pink-200 transform hover:scale-105 transition-all">
          <div className="flex items-center space-x-4 md:space-x-6 flex-wrap">
            <div className="text-5xl md:text-7xl animate-pulse">🎓</div>
            <div className="flex-1 min-w-[200px]">
              <h2 className="text-2xl md:text-3xl font-bold text-pink-600 mb-2">
                Hai {studentName || 'Pelajar'}! 👋
              </h2>
              <p className="text-gray-700 text-base md:text-lg">
                Jom kita belajar tentang teknologi zaman prasejarah dan bagaimana ia mempengaruhi dunia digital hari ini!
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-6 mb-12 border-2 border-pink-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg md:text-xl font-bold text-pink-600">📊 Kemajuan Pembelajaran</h3>
            <span className="text-xl md:text-2xl font-bold text-pink-600">
              {completedActivities.length}/{activities.length}
            </span>
          </div>
          <div className="w-full bg-pink-100 rounded-full h-6 overflow-hidden shadow-inner">
            <div
              className="bg-gradient-to-r from-pink-400 via-rose-400 to-fuchsia-400 h-full transition-all duration-1000 flex items-center justify-end pr-2 shadow-lg"
              style={{ width: `${(completedActivities.length / activities.length) * 100}%` }}
            >
              {completedActivities.length > 0 && (
                <span className="text-white text-sm font-bold animate-pulse">
                  {Math.round((completedActivities.length / activities.length) * 100)}%
                </span>
              )}
            </div>
          </div>
          {completedActivities.length === activities.length && (
            <p className="text-center text-green-600 font-bold mt-3 animate-bounce">
              🎉 Tahniah! Anda telah selesai semua aktiviti! 🎉
            </p>
          )}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-pink-200 transform hover:scale-105 transition-all hover:shadow-pink-300/50 cursor-pointer"
              onClick={() => playClickSound()}
            >
              <div className={`bg-gradient-to-r ${activity.color} p-6 text-white relative overflow-hidden`}>
                <div className="absolute top-0 right-0 text-6xl opacity-20 transform rotate-12">
                  {activity.emoji}
                </div>
                <div className="flex items-center justify-between mb-4 relative z-10">
                  <div className="flex items-center space-x-3">
                    <div className="bg-white bg-opacity-30 p-3 rounded-full backdrop-blur-sm">
                      {activity.icon}
                    </div>
                    <div className="text-xs font-semibold bg-white bg-opacity-30 px-3 py-1 rounded-full backdrop-blur-sm">
                      {activity.type === 'visual' ? '👁️ Visual' : 
                       activity.type === 'auditory' ? '👂 Auditori' : '✋ Kinestetik'}
                    </div>
                  </div>
                  {completedActivities.includes(activity.id) && (
                    <CheckCircle className="w-8 h-8 text-green-300 animate-bounce drop-shadow-lg" />
                  )}
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-2 relative z-10">{activity.title}</h3>
                <p className="text-pink-50 text-sm relative z-10">{activity.description}</p>
              </div>
              
              <div className="p-6 bg-gradient-to-b from-white to-pink-50">
                <div className="mb-4">
                  <div className="text-5xl md:text-6xl mb-4 text-center animate-bounce">
                    {activity.emoji}
                  </div>
                  <p className="text-xs text-gray-600 text-center mb-4 italic">
                    💡 {activity.instruction}
                  </p>
                </div>
                
                <div className="space-y-3">
                  <button
                    onClick={() => handleActivityClick(activity)}
                    className="w-full bg-gradient-to-r from-pink-400 to-rose-400 text-white py-3 rounded-xl hover:from-pink-500 hover:to-rose-500 transition-all transform hover:scale-105 shadow-lg font-bold flex items-center justify-center space-x-2"
                  >
                    <span>Mula Aktiviti</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  
                  {!completedActivities.includes(activity.id) ? (
                    <button
                      onClick={() => handleSubmission(activity.id)}
                      className="w-full bg-green-400 text-white py-3 rounded-xl hover:bg-green-500 transition-all transform hover:scale-105 shadow-lg font-bold flex items-center justify-center space-x-2"
                    >
                      <CheckCircle className="w-5 h-5" />
                      <span>Tandakan Selesai</span>
                    </button>
                  ) : (
                    <div className="w-full bg-green-100 text-green-600 py-3 rounded-xl font-bold flex items-center justify-center space-x-2 border-2 border-green-300">
                      <CheckCircle className="w-5 h-5" />
                      <span>✓ Selesai!</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {completedActivities.length > 0 && (
          <div className="text-center mb-12">
            <button
              onClick={() => generateCertificate(completedActivities.length)}
              className="bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-500 text-white px-6 md:px-8 py-4 rounded-full hover:from-yellow-500 hover:to-orange-500 transition-all transform hover:scale-110 shadow-2xl font-bold text-lg md:text-xl flex items-center space-x-3 mx-auto animate-pulse"
            >
              <Award className="w-6 md:w-8 h-6 md:h-8" />
              <span>Lihat Sijil Pencapaian</span>
              <Sparkles className="w-6 md:w-8 h-6 md:h-8" />
            </button>
          </div>
        )}

        <div className="bg-gradient-to-r from-pink-200 to-rose-200 rounded-3xl p-6 md:p-8 border-4 border-pink-300 shadow-xl">
          <h3 className="text-2xl font-bold text-pink-600 mb-4 flex items-center space-x-2">
            <span>💡</span>
            <span>Tips Pembelajaran</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4 shadow-md">
              <p className="text-gray-700"><strong className="text-pink-600">✓</strong> Ikut aktiviti mengikut turutan untuk pembelajaran terbaik</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-md">
              <p className="text-gray-700"><strong className="text-pink-600">✓</strong> Klik setiap butang untuk dengar bunyi interaktif</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-md">
              <p className="text-gray-700"><strong className="text-pink-600">✓</strong> Tanya chatbot jika ada soalan atau keliru</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-md">
              <p className="text-gray-700"><strong className="text-pink-600">✓</strong> Tandakan selesai selepas siapkan setiap aktiviti</p>
            </div>
          </div>
        </div>
      </main>

      {showSubmissions && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[80vh] overflow-auto">
            <div className="bg-gradient-to-r from-pink-400 to-rose-400 text-white p-6 rounded-t-3xl flex items-center justify-between sticky top-0 z-10">
              <h3 className="text-xl md:text-2xl font-bold">📋 Semakan Hantar Kerja Murid</h3>
              <button 
                onClick={() => { playClickSound(); setShowSubmissions(false); }}
                className="hover:bg-white hover:bg-opacity-20 p-2 rounded-full transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6">
              {submissions.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4 animate-bounce">📭</div>
                  <p className="text-gray-500 text-lg">Tiada hantar kerja lagi</p>
                  <p className="text-gray-400 text-sm mt-2">Murid akan muncul di sini bila mereka hantar aktiviti</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {submissions.map((sub) => (
                    <div key={sub.id} className="border-2 border-pink-200 rounded-xl p-4 hover:shadow-lg transition-all bg-gradient-to-r from-white to-pink-50">
                      <div className="flex items-center justify-between flex-wrap gap-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <div className="text-2xl">{activities.find(a => a.id === sub.activityId)?.emoji}</div>
                            <p className="font-bold text-pink-600 text-lg">{sub.studentName}</p>
                          </div>
                          <p className="text-gray-700 font-medium">
                            {activities.find(a => a.id === sub.activityId)?.title}
                          </p>
                          <p className="text-sm text-gray-500 mt-1">📅 {sub.timestamp}</p>
                        </div>
                        <div className="bg-green-100 text-green-600 px-4 py-2 rounded-full font-semibold shadow-md">
                          ✓ {sub.status}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {showCertificate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm p-4">
          <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-3xl shadow-2xl max-w-2xl w-full border-8 border-pink-300 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              {[...Array(50)].map((_, i) => (
                <Star
                  key={i}
                  className="absolute text-pink-400 animate-pulse"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`,
                    width: '20px',
                    height: '20px'
                  }}
                />
              ))}
            </div>
            
            <div className="relative p-8 md:p-12 text-center">
              <button
                onClick={() => { playClickSound(); setShowCertificate(false); }}
                className="absolute top-4 right-4 bg-pink-200 hover:bg-pink-300 p-2 rounded-full transition-all"
              >
                <X className="w-6 h-6 text-pink-600" />
              </button>
              
              <div className="mb-6">
                <div className="text-6xl md:text-8xl mb-4 animate-bounce">🏆</div>
                <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-2">Sijil Pencapaian Digital</h2>
                <div className="w-32 h-1 bg-gradient-to-r from-pink-400 to-rose-400 mx-auto rounded-full"></div>
              </div>
              
              <p className="text-lg md:text-xl text-gray-600 mb-4">Ini mengakui bahawa</p>
              <h3 className="text-4xl md:text-5xl font-bold text-pink-600 mb-6">{studentName}</h3>
              
              <p className="text-base md:text-lg text-gray-700 mb-8">
                telah berjaya menyelesaikan pembelajaran tentang<br/>
                <span className="font-bold text-pink-600">Zaman Prasejarah: Inovasi Silam, Pembangunan Kini</span>
              </p>
              
              <div className={`inline-block px-8 md:px-12 py-4 md:py-6 rounded-2xl mb-8 ${
                certificateLevel === 'CEMERLANG' ? 'bg-gradient-to-r from-yellow-300 to-orange-300' :
                certificateLevel === 'BAIK' ? 'bg-gradient-to-r from-green-300 to-emerald-300' :
                certificateLevel === 'MEMUASKAN' ? 'bg-gradient-to-r from-blue-300 to-cyan-300' :
                'bg-gradient-to-r from-purple-300 to-pink-300'
              } shadow-xl transform hover:scale-105 transition-all`}>
                <p className="text-white text-2xl md:text-3xl font-bold">✨ TAHAP: {certificateLevel} ✨</p>
              </div>
              
              <div className="flex items-center justify-center space-x-6 md:space-x-8 text-gray-600 flex-wrap gap-4">
                <div>
                  <p className="text-sm">Tarikh</p>
                  <p className="font-bold">{new Date().toLocaleDateString('ms-MY')}</p>
                </div>
                <div className="text-4xl">🗿</div>
                <div>
                  <p className="text-sm">Aktiviti Selesai</p>
                  <p className="font-bold">{completedActivities.length}/{activities.length}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="fixed left-8 top-1/2 -translate-y-1/2 z-40 animate-float hidden lg:block">
        <div className="relative group">
          <div className="text-6xl md:text-7xl cursor-pointer transform hover:scale-110 transition-all">
            👨‍🏫
          </div>
          <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-2xl p-4 opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap border-4 border-pink-200">
            <p className="font-bold text-pink-600 mb-2">💡 Tips Pembelajaran:</p>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>✓ Ikut aktiviti mengikut turutan</li>
              <li>✓ Klik setiap elemen untuk bunyi</li>
              <li>✓ Tanya chatbot jika keliru</li>
              <li>✓ Tandakan selesai selepas siap</li>
            </ul>
          </div>
        </div>
      </div>

      <button
        onClick={() => { playClickSound(); setShowChatbot(!showChatbot); }}
        className="fixed right-6 md:right-8 bottom-6 md:bottom-8 bg-gradient-to-r from-pink-400 to-rose-400 text-white p-5 md:p-6 rounded-full shadow-2xl hover:from-pink-500 hover:to-rose-500 transition-all transform hover:scale-110 z-40 animate-bounce"
      >
        <MessageCircle className="w-7 md:w-8 h-7 md:h-8" />
      </button>

      {showChatbot && (
        <div className="fixed right-4 md:right-8 bottom-28 md:bottom-32 w-[95vw] md:w-96 bg-white rounded-3xl shadow-2xl z-50 border-4 border-pink-300 overflow-hidden">
          <div className="bg-gradient-to-r from-pink-400 to-rose-400 text-white p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="text-3xl md:text-4xl animate-bounce">🦴</div>
              <div>
                <h4 className="font-bold text-base md:text-lg">Pembantu Prasejarah</h4>
                <p className="text-xs text-pink-100">Saya di sini untuk bantu!</p>
              </div>
            </div>
            <button 
              onClick={() => { playClickSound(); setShowChatbot(false); }}
              className="hover:bg-white hover:bg-opacity-20 p-2 rounded-full transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="h-80 md:h-96 overflow-y-auto p-4 bg-pink-50">
            {chatMessages.length === 0 && (
              <div className="text-center text-gray-500 mt-8">
                <div className="text-5xl mb-4 animate-bounce">👋</div>
                <p className="font-semibold mb-2">Tanya saya apa-apa!</p>
                <p className="text-sm mt-2">Cuba tanya tentang:</p>
                <div className="mt-2 space-y-1 text-xs">
                  <p>• Zaman prasejarah</p>
                  <p>• Teknologi</p>
                  <p>• Alat batu</p>
                  <p>• Api dan gua</p>
                </div>
              </div>
            )}
            {chatMessages.map((msg, idx) => (
              <div key={idx} className={`mb-4 flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl ${
                  msg.type === 'user' 
                    ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white rounded-br-none' 
                    : 'bg-white text-gray-800 rounded-bl-none shadow-lg border-2 border-pink-200'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-4 bg-white border-t-2 border-pink-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={handleChatKeyPress}
                placeholder="Tanya soalan..."
                className="flex-1 px-4 py-2 border-2 border-pink-300 rounded-full focus:outline-none focus:border-pink-500"
              />
              <button
                onClick={handleChatSubmit}
                className="bg-gradient-to-r from-pink-400 to-rose-400 text-white p-3 rounded-full hover:from-pink-500 hover:to-rose-500 transition-all transform hover:scale-110 shadow-lg"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes bounce-in {
          0% { transform: scale(0); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-bounce-in {
          animation: bounce-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default PrehistoricLearningPortal;