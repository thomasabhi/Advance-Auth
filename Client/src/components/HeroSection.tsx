import { useEffect } from "react";

const HeroSection = () => {
  const heroText = "Welcome to Our Amazing Website!";
  const pText =
    "This website features advanced authentication, allowing users to securely register, log in, and manage their accounts. Forgotten passwords can be reset via an OTP sent to the registered email. The Reset Password page automatically pre-fills the email and validates the OTP and new password. Success and error messages appear via toast notifications. The site has a modern layout with a fixed header and hero section, which includes a background image, centered welcome text, and automatic text-to-speech for enhanced user experience. Navigation links provide easy access to Home, Login, Signup, and Forgot Password pages.";

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;

    const speakTexts = () => {
      window.speechSynthesis.cancel(); // stop previous speech

      // Hero text
      const heroUtterance = new SpeechSynthesisUtterance(heroText);
      heroUtterance.rate = 1;
      heroUtterance.pitch = 1;

      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        heroUtterance.voice = voices.find(v => v.lang.startsWith("en")) || voices[0];
      }

      // pText after hero
      heroUtterance.onend = () => {
        const pUtterance = new SpeechSynthesisUtterance(pText);
        pUtterance.rate = 1;
        pUtterance.pitch = 1;
        if (voices.length > 0) pUtterance.voice = voices.find(v => v.lang.startsWith("en")) || voices[0];
        window.speechSynthesis.speak(pUtterance);
      };

      window.speechSynthesis.speak(heroUtterance);
    };

    // Start speaking after 1 second
    const initialTimer = setTimeout(speakTexts, 1000);

    // Repeat every 1 minute
    const interval = setInterval(speakTexts, 60000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
      window.speechSynthesis.cancel();
    };
  }, []);

  return (
    <section className="relative h-screen w-full">
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtw9NG4UfWDo2mVw3xqVWkV4NDwVF1rnFwfg&s"
        alt="Hero Background"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-opacity-50 flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-white text-4xl md:text-6xl font-bold">{heroText}</h1>
        <p className="text-white mt-4 max-w-2xl">{pText}</p>
      </div>
    </section>
  );
};

export default HeroSection;
