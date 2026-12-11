const db = require('../database');

const teos = {
    getAll: function(callback) {
    return db.query('SELECT * FROM teos', callback);
  },
    getById: function(id, callback) {
    return db.query('SELECT * FROM teos WHERE idTeos=?', [id], callback);
  },
    add: function(teos, callback) {
    return db.query('INSERT INTO teos (Nimi, Julkaisuvuosi, ISBN) VALUES (?,?,?)',
        [teos.Nimi, teos.Julkaisuvuosi, teos.ISBN], callback);
  },
    update: function(id, teos, callback) {
    return db.query('UPDATE teos SET Nimi=?, Julkaisuvuosi=?, ISBN=? WHERE idTeos=?',
        [teos.Nimi, teos.Julkaisuvuosi, teos.ISBN, id], callback);
  },
    delete: function(id, callback) {
    return db.query('DELETE FROM teos WHERE idTeos=?', [id], callback);
  }
};

module.exports = teos;