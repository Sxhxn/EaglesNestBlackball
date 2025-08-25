import { db, ref, push, set } from "./firebase.js";


// Add League Entry
document.getElementById('tableForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const team = document.getElementById('teamName').value.trim();
  const played = parseInt(document.getElementById('played').value);
  const won = parseInt(document.getElementById('won').value);
  const lost = parseInt(document.getElementById('lost').value);
  const points = parseInt(document.getElementById('points').value);

  if (!team || isNaN(played) || isNaN(won) || isNaN(lost) || isNaN(points)) return;

  const entryRef = push(ref(db, "leagueTable"));
  set(entryRef, {
    team,
    played,
    won,
    lost,
    points
  });

  this.reset();
  alert("League table entry added to Firebase!");
});


import { db, ref, push, set, onValue, get, remove } from './firebase.js';

document.getElementById('generateFixturesBtn').addEventListener('click', async () => {
  try {
    const snapshot = await get(ref(db, 'players'));
    if (!snapshot.exists()) {
      alert('No players found in the database.');
      return;
    }

    // Step 1: Remove old fixtures
    await remove(ref(db, 'fixtures'));

    // Extract players
    const players = Object.values(snapshot.val());
    if (players.length < 2) {
      alert('At least 2 players required to generate fixtures.');
      return;
    }

    // Shuffle players
    const shuffled = players.sort(() => 0.5 - Math.random());

    // Pair them
    const fixtures = [];
    for (let i = 0; i < shuffled.length - 1; i += 2) {
      const fixture = {
        home: shuffled[i].name,
        away: shuffled[i + 7].name,
        date: getNextFixtureDate()
      };
      // Use the fixture date in ISO format (replace ':' to avoid path issues)
      const safeDate = fixture.date.replace(/:/g, '-');
      fixture.id = crypto.randomUUID(); // Generate a unique ID
      fixtures.push(fixture);

    }

    // Handle odd number (bye)
    if (shuffled.length % 2 !== 0) {
      const byePlayer = shuffled[shuffled.length - 1];
      fixtures.push({
        team1: byePlayer.name,
        team2: "BYE",
        date: getNextFixtureDate()
      });
    }

    // Save fixtures to Firebase
    fixtures.forEach(fixture => {
      set(ref(db, 'fixtures/' + fixture.id), fixture);
    });

    alert(`✅ ${fixtures.length} fixtures generated and saved!`);

  } catch (error) {
    console.error('Error generating fixtures:', error);
    alert('❌ Failed to generate fixtures. See console.');
  }
});

// Utility to get fixture date (this week's upcoming Saturday at 18:00)
function getNextFixtureDate() {
  const now = new Date();
  const date = new Date();
  date.setDate(now.getDate());
  date.setHours(20, 0, 0, 0);
  return date.toISOString();
}
