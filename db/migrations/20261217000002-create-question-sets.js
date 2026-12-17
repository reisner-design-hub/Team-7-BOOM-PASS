module.exports = {
  up: async (q, S) => {
    await q.createTable('question_sets', {
      set_id: { type: S.INTEGER, primaryKey: true, autoIncrement: true },
      host_id: { type: S.INTEGER, allowNull: false, references: { model: 'users', key: 'user_id' }, onDelete: 'CASCADE' },
      title: { type: S.STRING(100), allowNull: false },
      subject: { type: S.STRING(60), allowNull: false },
      created_at: { type: S.DATE, allowNull: false, defaultValue: S.fn('now') },
    });

  },
  down: async (q) => {
    await q.dropTable('question_sets');
  },
};
