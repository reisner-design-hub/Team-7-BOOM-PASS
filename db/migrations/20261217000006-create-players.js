module.exports = {
  up: async (q, S) => {
    await q.createTable('players', {
      player_id: { type: S.INTEGER, primaryKey: true, autoIncrement: true },
      session_id: { type: S.INTEGER, allowNull: false, references: { model: 'game_sessions', key: 'session_id' }, onDelete: 'CASCADE' },
      user_id: { type: S.INTEGER, allowNull: false, references: { model: 'users', key: 'user_id' } },
      nickname: { type: S.STRING(20), allowNull: false },
      score: { type: S.INTEGER, allowNull: false, defaultValue: 0 },
      penalties: { type: S.INTEGER, allowNull: false, defaultValue: 0 },
      eliminated_at: { type: S.DATE },
      joined_at: { type: S.DATE, allowNull: false, defaultValue: S.fn('now') },
    });
    await q.addConstraint('players', { type: 'unique', name: 'uq_one_seat', fields: ['session_id','user_id'] });
    await q.addConstraint('players', { type: 'unique', name: 'uq_player_nickname', fields: ['session_id','nickname'] });
    await q.addColumn('game_sessions', 'holder_player_id', { type: S.INTEGER, references: { model: 'players', key: 'player_id' }, onDelete: 'SET NULL' });
  },
  down: async (q) => {
    await q.removeColumn('game_sessions', 'holder_player_id');
    await q.dropTable('players');
  },
};
