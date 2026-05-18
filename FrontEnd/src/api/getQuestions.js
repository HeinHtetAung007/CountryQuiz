function shuffleArray(items) {
  const shuffledItems = [...items];

  for (let index = shuffledItems.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledItems[index], shuffledItems[randomIndex]] = [
      shuffledItems[randomIndex],
      shuffledItems[index],
    ];
  }

  return shuffledItems;
}

function getPrimaryCapital(country) {
  return country.capital[0];
}

function pickRandomCountries(items, count, excludedCountryName) {
  const filteredItems = items.filter(
    (item) => item.name.common !== excludedCountryName,
  );
  return shuffleArray(filteredItems).slice(0, count);
}

function buildCountryChoices(allCountries, correctCountryName) {
  const wrongChoices = pickRandomCountries(
    allCountries,
    3,
    correctCountryName,
  ).map((country) => country.name.common);

  return shuffleArray([correctCountryName, ...wrongChoices]);
}

function buildCapitalChoices(allCountries, correctCapital) {
  const wrongChoices = shuffleArray(allCountries)
    .map((country) => getPrimaryCapital(country))
    .filter((capital) => capital !== correctCapital)
    .filter((capital, index, capitals) => capitals.indexOf(capital) === index)
    .slice(0, 3);

  return shuffleArray([correctCapital, ...wrongChoices]);
}

function createFlagQuestion(country, allCountries, id) {
  const answer = country.name.common;

  return {
    id,
    type: "flag",
    question: `Which country does this flag ${country.flag} belong to?`,
    choices: buildCountryChoices(allCountries, answer),
    answer,
  };
}

function createCapitalQuestion(country, allCountries, id) {
  const answer = getPrimaryCapital(country);

  return {
    id,
    type: "capital",
    question: `What is the capital of ${country.name.common}?`,
    choices: buildCapitalChoices(allCountries, answer),
    answer,
  };
}

export function getQuestions(countryData, questionCount = 10) {
  const countries = countryData.filter(
    (country) =>
      country?.name?.common &&
      country?.flag &&
      Array.isArray(country.capital) &&
      country.capital.length > 0,
  );

  if (countries.length < 4) {
    return [];
  }

  const flagCountries = shuffleArray(countries.filter((country) => country.flag));
  const capitalCountries = shuffleArray(
    countries.filter((country) => Array.isArray(country.capital) && country.capital.length > 0),
  );

  const questions = [];
  const usedAnswers = new Set();
  let flagIndex = 0;
  let capitalIndex = 0;

  while (
    questions.length < questionCount &&
    (flagIndex < flagCountries.length || capitalIndex < capitalCountries.length)
  ) {
    const shouldUseFlag =
      (questions.length % 2 === 0 && flagIndex < flagCountries.length) ||
      capitalIndex >= capitalCountries.length;

    const selectedCountry = shouldUseFlag
      ? flagCountries[flagIndex++]
      : capitalCountries[capitalIndex++];

    if (!selectedCountry || usedAnswers.has(selectedCountry.name.common)) {
      continue;
    }

    const question = shouldUseFlag
      ? createFlagQuestion(selectedCountry, countries, questions.length + 1)
      : createCapitalQuestion(selectedCountry, countries, questions.length + 1);

    if (question.choices.length < 4) {
      continue;
    }

    usedAnswers.add(selectedCountry.name.common);
    questions.push(question);
  }

  return questions;
}
