// Browsers ship different voices; these names are common female English ones.
const FEMALE = /(neerja|heera|veena|raveena|aditi|swara|female|samantha|zira|aria|jenny|sonia|karen|moira|tessa)/i;

function pickVoice() {
    const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith("en"));
    const female = voices.filter((v) => FEMALE.test(v.name));
    return female.find((v) => v.lang === "en-IN") ?? female[0] ?? voices.find((v) => v.lang === "en-IN");
}

// Loading the list early makes it ready for the first question.
if (typeof window !== "undefined") window.speechSynthesis?.getVoices();

export function speak(text: string, onEnd?: () => void) {
    const speech = new SpeechSynthesisUtterance(text);
    const voice = pickVoice();
    if (voice) speech.voice = voice;
    speech.lang = voice?.lang ?? "en-IN";
    speech.rate = 1;
    speech.pitch = 1.05;
    speech.onend = () => onEnd?.();
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
}
