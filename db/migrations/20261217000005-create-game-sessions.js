module.exports = {
  up: async (q, S) => {
    await q.createTable('game_sessions', {
      session_id: { type: S.INTEGER, primaryKey: true, autoIncrement: true },
      set_id: { type: S.INTEGER, allowNull: false, references: { model: 'question_sets', key: 'set_id' } },
      host_id: { type: S.INTEGER, allowNull: false, references: { model: 'users', key: 'user_id' } },
      join_code: { type: S.STRING(6), allowNull: false, unique: true },
      status: { type: S.STRING(10), allowNull: false, defaultValue: 'WAITING' },
      current_position: { type: S.INTEGER },
      bomb_deadline: { type: S.DATE },
      started_at: { type: S.DATE },
      ended_at: { type: S.DATE },
    });
    await q.addConstraint('game_sessions', { type: 'check', name: 'ck_session_status', fields: ['status'], where: { status: ['WAITING', 'PLAYING', 'ENDED'] } });
  },
  down: async (q) => {
    await q.dropTable('game_sessions');
  },
};
