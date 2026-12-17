// Fictitious demo data: one finished Bomb Pass game.
module.exports = {
  up: async (q) => {
    await q.sequelize.transaction(async (transaction) => {
      // insert one row and return the ID the database gave it
      const add = async (table, row, key) => {
        const cols = Object.keys(row);
        const [rows] = await q.sequelize.query(
          `INSERT INTO ${table} (${cols.join(', ')}) VALUES (${cols.map((c) => ':' + c).join(', ')}) RETURNING ${key}`,
          { replacements: row, transaction }
        );
        return rows[0][key];
      };
      const user = (school_id, full_name, role) =>
        add('users', { school_id, full_name, email: `${school_id}@bombpass.test`, role }, 'user_id');

      const host = await user('2099-7001', 'Demo Host', 'HOST');
      const set = await add('question_sets', { host_id: host, title: 'Computer Basics', subject: 'ICT' }, 'set_id');

      const items = [
        ['What does CPU stand for?', ['Central Processing Unit', 'Computer Personal Unit']],
        ['Which one is an input device?', ['Keyboard', 'Monitor']],
      ];
      const questions = [];
      for (const [i, [prompt, labels]] of items.entries()) {
        const id = await add('questions', { set_id: set, prompt, position: i + 1 }, 'question_id');
        const choices = [];
        for (const [n, label] of labels.entries()) {
          choices.push(await add('choices', { question_id: id, label, is_correct: n === 0 }, 'choice_id'));
        }
        questions.push({ id, choices });
      }

      const session = await add('game_sessions', {
        set_id: set, host_id: host, join_code: '482913', status: 'ENDED', current_position: 2,
        started_at: '2026-12-01T01:00:00Z', ended_at: '2026-12-01T01:10:00Z',
      }, 'session_id');

      // nickname, correct per question, penalties
      const people = [['Mika', [true, true], 0], ['Jolo', [true, false], 1], ['Tin', [false, false], 3]];
      for (const [i, [nickname, marks, penalties]] of people.entries()) {
        const userId = await user(`2099-700${i + 2}`, `Demo ${nickname}`, 'PLAYER');
        const player = await add('players', {
          session_id: session, user_id: userId, nickname, penalties,
          score: marks.filter(Boolean).length * 100,
          eliminated_at: penalties >= 3 ? '2026-12-01T01:08:00Z' : null,
        }, 'player_id');
        for (const [n, ok] of marks.entries()) {
          await add('answers', {
            player_id: player, question_id: questions[n].id,
            choice_id: questions[n].choices[ok ? 0 : 1], is_correct: ok, points: ok ? 100 : 0,
          }, 'answer_id');
        }
      }
    });
  },
  down: async (q) => {
    await q.bulkDelete('game_sessions', { join_code: '482913' });
    await q.bulkDelete('question_sets', { title: 'Computer Basics' });
    await q.sequelize.query("DELETE FROM users WHERE school_id LIKE '2099-700%'");
  },
};
