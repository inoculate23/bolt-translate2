import { useState, useRef } from 'react';
import { Video, Upload, Volume2, Loader2 } from 'lucide-react';
import { translateText, saveTranslation, speakText, LANGUAGES } from '../services/translationService';
import { VoiceSelector } from './VoiceSelector';

export function VideoTranslator() {
  const [transcribedText, setTranscribedText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [targetLang, setTargetLang] = useState('es');
  const [isProcessing, setIsProcessing] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');
  const [voiceGender, setVoiceGender] = useState<'male' | 'female'>('female');
  const videoRef = useRef<HTMLVideoElement>(null);
  const recognitionRef = useRef<any>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('video/')) {
      alert('Please upload a video file.');
      return;
    }

    const url = URL.createObjectURL(file);
    setVideoUrl(url);
    setTranscribedText('');
    setTranslatedText('');
  };

  const startTranscription = async () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in your browser.');
      return;
    }

    if (!videoRef.current) return;

    try {
      setIsProcessing(true);

      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;

      let finalTranscript = '';

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript + ' ';
          } else {
            interimTranscript += transcript;
          }
        }
        setTranscribedText(finalTranscript + interimTranscript);
      };

      recognitionRef.current.onend = async () => {
        if (finalTranscript) {
          await handleTranslate(finalTranscript.trim());
        }
        setIsProcessing(false);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsProcessing(false);
      };

      recognitionRef.current.start();
      videoRef.current.play();

      videoRef.current.onended = () => {
        if (recognitionRef.current) {
          recognitionRef.current.stop();
        }
      };
    } catch (error) {
      console.error('Error starting transcription:', error);
      alert('Failed to start transcription. Please try again.');
      setIsProcessing(false);
    }
  };

  const handleTranslate = async (text: string) => {
    if (!text.trim()) return;

    try {
      const result = await translateText(text, 'auto', targetLang);
      setTranslatedText(result);

      await saveTranslation(text, result, 'auto', targetLang, 'video');
    } catch (error) {
      console.error('Translation error:', error);
      alert('Translation failed. Please try again.');
    }
  };

  const handleSpeak = (text: string, lang: string) => {
    speakText(text, lang, voiceGender);
  };

  const handleReset = () => {
    if (videoUrl) {
      URL.revokeObjectURL(videoUrl);
    }
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setVideoUrl('');
    setTranscribedText('');
    setTranslatedText('');
    setIsProcessing(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Video className="w-6 h-6 text-purple-600" />
          <h2 className="text-2xl font-bold text-gray-800">Video Translation</h2>
        </div>
        <VoiceSelector value={voiceGender} onChange={setVoiceGender} />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Translate To
        </label>
        <select
          value={targetLang}
          onChange={(e) => setTargetLang(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        >
          {LANGUAGES.filter((lang) => lang.code !== 'auto').map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.name}
            </option>
          ))}
        </select>
      </div>

      <label className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer mb-6">
        <Upload className="w-5 h-5" />
        Upload Video
        <input
          type="file"
          accept="video/*"
          onChange={handleFileUpload}
          className="hidden"
        />
      </label>

      {videoUrl && (
        <div className="space-y-4">
          <div className="relative bg-black rounded-lg overflow-hidden">
            <video
              ref={videoRef}
              src={videoUrl}
              controls
              className="w-full max-h-80"
            />
          </div>

          <button
            onClick={startTranscription}
            disabled={isProcessing}
            className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Processing...
              </>
            ) : (
              'Start Transcription & Translation'
            )}
          </button>

          {transcribedText && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Transcribed Text
                </label>
                <button
                  onClick={() => handleSpeak(transcribedText, 'auto')}
                  className="text-purple-600 hover:text-purple-700 p-1"
                  title="Speak"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <div className="w-full min-h-20 px-4 py-3 border border-gray-200 rounded-lg bg-gray-50">
                {transcribedText}
              </div>
            </div>
          )}

          {translatedText && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Translation
                </label>
                <button
                  onClick={() => handleSpeak(translatedText, targetLang)}
                  className="text-purple-600 hover:text-purple-700 p-1"
                  title="Speak"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <div className="w-full min-h-20 px-4 py-3 border border-gray-200 rounded-lg bg-gray-50">
                {translatedText}
              </div>
            </div>
          )}

          <button
            onClick={handleReset}
            className="w-full bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
          >
            Reset
          </button>
        </div>
      )}
    </div>
  );
}
