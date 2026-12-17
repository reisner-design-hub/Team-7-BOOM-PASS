module.exports = {
  up: async (q, S) => {
    await q.createTable('choices', {
      choice_id: { type: S.INTEGER, primaryKey: true, autoIncrement: true },
      question_id: { type: S.INTEGER, allowNull: false, references: { model: 'questions', key: 'question_id' }, onDelete: 'CASCADE' },
      label: { type: S.STRING(150), allowNull: false },
      is_correct: { type: S.BOOLEAN, allowNull: false, defaultValue: false },
    });

  },
  down: async (q) => {
    await q.dropTable('choices');
  },
};
