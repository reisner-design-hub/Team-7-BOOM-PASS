module.exports = {
  up: async (q, S) => {
    await q.createTable('answers', {
      answer_id: { type: S.INTEGER, primaryKey: true, autoIncrement: true },
      player_id: { type: S.INTEGER, allowNull: false, references: { model: 'players', key: 'player_id' }, onDelete: 'CASCADE' },
      question_id: { type: S.INTEGER, allowNull: false, references: { model: 'questions', key: 'question_id' } },
      choice_id: { type: S.INTEGER, allowNull: false, references: { model: 'choices', key: 'choice_id' } },
      is_correct: { type: S.BOOLEAN, allowNull: false },
      points: { type: S.INTEGER, allowNull: false, defaultValue: 0 },
      answered_at: { type: S.DATE, allowNull: false, defaultValue: S.fn('now') },
    });
    await q.addConstraint('answers', { type: 'unique', name: 'uq_one_answer', fields: ['player_id','question_id'] });
  },
  down: async (q) => {
    await q.dropTable('answers');
  },
};
