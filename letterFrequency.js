// ДЗ 7 — Частотный словарь букв
//
// Проходим по тексту один раз и для каждой буквы увеличиваем счётчик в Map
// (хэш-таблица: поиск и обновление за O(1) в среднем).
// Итоговая сложность O(n), где n — длина текста.
// Поддерживаются английский и немецкий алфавит (ä, ö, ü, ß).

function letterFrequency(text) {
  const freq = new Map();
  let total = 0;

  for (const char of text.toLowerCase()) {
    // учитываем только буквы: a–z и немецкие ä, ö, ü, ß
    if (/[a-zäöüß]/.test(char)) {
      freq.set(char, (freq.get(char) || 0) + 1);
      total++;
    }
  }
  return { freq, total };
}

function printFrequency(text) {
  const { freq, total } = letterFrequency(text);

  // Сортируем по убыванию частоты, при равенстве — по алфавиту
  const sorted = [...freq.entries()].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "de")
  );

  console.log(`Всего букв: ${total}`);
  for (const [letter, count] of sorted) {
    const percent = ((count / total) * 100).toFixed(1);
    console.log(`${letter}: ${count} (${percent}%) ${"#".repeat(count)}`);
  }
}

// Текст можно передать при запуске: node letterFrequency.js "Ihr Text"
const text =
  process.argv[2] ||
  "Der Algorithmus zählt die Häufigkeit jedes Buchstabens. Größe ist nicht wichtig, Übung schon!";

console.log(`Текст: "${text}"\n`);
printFrequency(text);

module.exports = { letterFrequency };
