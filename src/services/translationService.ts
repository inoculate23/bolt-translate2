import { supabase } from '../lib/supabase';

export const LANGUAGES = [
  { code: 'auto', name: 'Auto Detect' },
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'it', name: 'Italian' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'ru', name: 'Russian' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'zh', name: 'Chinese' },
  { code: 'ar', name: 'Arabic' },
  { code: 'hi', name: 'Hindi' },
  { code: 'nl', name: 'Dutch' },
  { code: 'pl', name: 'Polish' },
  { code: 'tr', name: 'Turkish' },
  { code: 'th', name: 'Thai' },
  { code: 'vi', name: 'Vietnamese' },
];

export async function translateText(
  text: string,
  sourceLang: string,
  targetLang: string
): Promise<string> {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data && data[0]) {
      return data[0].map((item: any) => item[0]).join('');
    }

    throw new Error('Translation failed');
  } catch (error) {
    console.error('Translation error:', error);
    throw error;
  }
}

export async function saveTranslation(
  sourceText: string,
  translatedText: string,
  sourceLang: string,
  targetLang: string,
  type: 'text' | 'audio' | 'video' | 'camera'
) {
  const { data, error } = await supabase
    .from('translations')
    .insert({
      source_text: sourceText,
      translated_text: translatedText,
      source_language: sourceLang,
      target_language: targetLang,
      translation_type: type,
    })
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error saving translation:', error);
    throw error;
  }

  return data;
}

export async function getTranslationHistory(limit: number = 50) {
  const { data, error } = await supabase
    .from('translations')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching translation history:', error);
    throw error;
  }

  return data;
}

export async function clearTranslationHistory() {
  const { error } = await supabase
    .from('translations')
    .delete()
    .gte('id', 0);

  if (error) {
    console.error('Error clearing translation history:', error);
    throw error;
  }
}

export function getAvailableVoices(lang: string): SpeechSynthesisVoice[] {
  if (!('speechSynthesis' in window)) return [];

  const voices = window.speechSynthesis.getVoices();
  return voices.filter(voice => voice.lang.startsWith(lang));
}

export function getMaleVoice(lang: string): SpeechSynthesisVoice | null {
  const voices = getAvailableVoices(lang);
  return voices.find(voice =>
    voice.name.toLowerCase().includes('male') ||
    voice.name.toLowerCase().includes('david') ||
    voice.name.toLowerCase().includes('james') ||
    voice.name.toLowerCase().includes('thomas')
  ) || voices[0] || null;
}

export function getFemaleVoice(lang: string): SpeechSynthesisVoice | null {
  const voices = getAvailableVoices(lang);
  return voices.find(voice =>
    voice.name.toLowerCase().includes('female') ||
    voice.name.toLowerCase().includes('samantha') ||
    voice.name.toLowerCase().includes('victoria') ||
    voice.name.toLowerCase().includes('karen')
  ) || voices[1] || voices[0] || null;
}

export function speakText(text: string, lang: string, voiceGender: 'male' | 'female' = 'female') {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.9;
    utterance.pitch = voiceGender === 'female' ? 1.1 : 0.75;

    const voice = voiceGender === 'male' ? getMaleVoice(lang) : getFemaleVoice(lang);
    if (voice) {
      utterance.voice = voice;
    }

    window.speechSynthesis.speak(utterance);
  }
}
