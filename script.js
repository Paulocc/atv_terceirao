const translateResponse = await fetch(
  `https://api.mymemory.translated.net/get?q=${encodeURIComponent(joke)}&langpair=en|pt-BR`
);

const translateData = await translateResponse.json();

translated.innerText =
  translateData.responseData.translatedText;