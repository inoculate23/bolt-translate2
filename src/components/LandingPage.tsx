import { Check, Languages, Mic, Video, Camera, Zap, Shield } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const features = [
    {
      icon: Languages,
      title: 'Text Translation',
      description: 'Translate text between 17 languages instantly with high accuracy',
    },
    {
      icon: Mic,
      title: 'Audio Translation',
      description: 'Record audio and get real-time translation with speech synthesis',
    },
    {
      icon: Video,
      title: 'Video Translation',
      description: 'Upload videos and receive translated subtitles and audio',
    },
    {
      icon: Camera,
      title: 'Camera Translation',
      description: 'Point your camera at text and get instant translations',
    },
  ];

  const benefits = [
    'Support for 17 languages: English, Spanish, French, German, Italian, Portuguese, Russian, Japanese, Korean, Chinese, Arabic, Hindi, Dutch, Polish, Turkish, Thai, and Vietnamese',
    'Real-time speech-to-text and text-to-speech conversion',
    'Translation history with search and filter capabilities',
    'Male and female voice options for audio playback',
    'Secure cloud storage for all your translations',
    'High-accuracy OCR for camera and image translations',
  ];

  const integrations = [
    {
      name: 'Google Translate API',
      description: 'Industry-leading translation accuracy',
    },
    {
      name: 'Web Speech API',
      description: 'Native browser speech recognition',
    },
    {
      name: 'Tesseract OCR',
      description: 'Advanced optical character recognition',
    },
    {
      name: 'Supabase',
      description: 'Secure cloud database and authentication',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <img src="/haawke1-bk.jpg.jpg" alt="Haawke AI" className="h-10 w-10 object-contain" />
              <span className="text-2xl font-bold text-gray-900">Universal Translator</span>
            </div>
            <button
              onClick={onGetStarted}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Break Language Barriers
              <br />
              <span className="text-blue-600">Anywhere, Anytime</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10">
              The most powerful translation tool with text, audio, video, and camera support.
              Translate between 17 languages with cutting-edge AI technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
              <button
                onClick={onGetStarted}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg"
              >
                Start Translating - $29 Lifetime Access
              </button>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Shield className="w-5 h-5 text-green-600" />
                <span>Secure payment via Stripe</span>
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <img
              src="/download (2).png"
              alt="Translation Languages"
              className="w-full max-w-2xl rounded-xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
          Powerful Features
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Everything You Need
          </h2>
          <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="bg-green-100 rounded-full p-1 mt-1">
                  <Check className="w-5 h-5 text-green-600" />
                </div>
                <span className="text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
          Powered by Industry Leaders
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          We integrate with the best technologies to deliver exceptional results
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {integrations.map((integration, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900">{integration.name}</h3>
              </div>
              <p className="text-gray-600 text-sm">{integration.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Translating?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Get lifetime access to all features for a one-time payment
          </p>
          <button
            onClick={onGetStarted}
            className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-all transform hover:scale-105 shadow-xl"
          >
            Purchase Now - $29
          </button>
          <p className="text-blue-100 mt-4 text-sm">
            30-day money-back guarantee • Secure checkout
          </p>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className="text-sm">Powered by</span>
            <a href="https://haawke.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
              <img src="/haawke1-bk.jpg.jpg" alt="Haawke AI" className="h-6 w-6 object-contain" />
              <span className="font-semibold">Haawke AI</span>
            </a>
          </div>
          <p>&copy; 2025 Universal Translator. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
