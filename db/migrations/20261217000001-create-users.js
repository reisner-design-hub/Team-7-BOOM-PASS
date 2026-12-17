module.exports = {
  up: async (q, S) => {
    await q.createTable('users', {
      user_id: { type: S.INTEGER, primaryKey: true, autoIncrement: true },
      school_id: { type: S.STRING(20), allowNull: false, unique: true },
      full_name: { type: S.STRING(100), allowNull: false },
      email: { type: S.STRING(120), allowNull: false, unique: true },
      role: { type: S.STRING(10), allowNull: false, defaultValue: 'PLAYER' },
      created_at: { type: S.DATE, allowNull: false, defaultValue: S.fn('now') },
    });
    await q.addConstraint('users', { type: 'check', name: 'ck_users_role', fields: ['role'], where: { role: ['PLAYER', 'HOST', 'ADMIN'] } });
  },
  down: async (q) => {
    await q.dropTable('users');
  },
};
