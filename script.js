document.getElementById('getPokemon').addEventListener('click', async () => {
  try {
    const randomId = Math.floor(Math.random() * 151) + 1;

    // Fetch Pokemon data
    const pokeRes = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
    const pokeData = await pokeRes.json();

    const speciesRes = await fetch(pokeData.species.url);
    const speciesData = await speciesRes.json();

    const englishEntry = speciesData.flavor_text_entries.find(
      entry => entry.language.name === "en"
    );

    const name = pokeData.name;
    const image = pokeData.sprites.front_default;
    const description = englishEntry
      ? englishEntry.flavor_text.replace(/\n|\f/g, ' ')
      : "A mysterious Pokémon, this is.";

    document.getElementById('pokemonName').textContent = name;
    document.getElementById('pokemonImage').src = image;
    document.getElementById('pokemonDescription').textContent = `Original: ${description}`;
    document.getElementById('yodaDescription').textContent = "Translating to Yoda-speak...";

    // Translate to Yoda-speak
    const yodaRes = await fetch("https://api.funtranslations.com/translate/yoda.json", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: `text=${encodeURIComponent(description)}`
    });

    if (!yodaRes.ok) {
      throw new Error("Yoda API limit reached or unavailable.");
    }

    const yodaData = await yodaRes.json();
    const yodaText = yodaData.contents.translated;

    document.getElementById('yodaDescription').textContent = `Yoda-speak: ${yodaText}`;

  } catch (err) {
    console.error(err);
    document.getElementById('yodaDescription').textContent = "Failed to translate. Try again later.";
  }
});
