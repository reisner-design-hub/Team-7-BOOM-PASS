module.exports = {
  up: async (q, S) => {
    await q.createTable('questions', {
      question_id: { type: S.INTEGER, primaryKey: true, autoIncrement: true },
      set_id: { type: S.INTEGER, allowNull: false, references: { model: 'question_sets', key: 'set_id' }, onDelete: 'CASCADE' },
      prompt: { type: S.STRING(300), allowNull: false },
      time_limit_sec: { type: S.INTEGER, allowNull: false, defaultValue: 20 },
      position: { type: S.INTEGER, allowNull: false },
    });
    await q.addConstraint('questions', { type: 'unique', name: 'uq_question_position', fields: ['set_id','position'] });
  },
  down: async (q) => {
    await q.dropTable('questions');
  },
};
