const db = require('../database');

const asiakas = {
getAll: function(callback) {
    return db.query('SELECT * FROM asiakas', callback);
  },
getById: function(id, callback) {
    return db.query('SELECT * FROM asiakas WHERE idAsiakas=?', [id], callback);
  },
add: function(a, callback) {
    return db.query('INSERT INTO asiakas (Etunimi, Sukunimi, Puhelin, `Sähköposti`) VALUES (?,?,?,?)',
        [a.Etunimi, a.Sukunimi, a.Puhelin, a.Sähköposti], callback);
  },
update: function(id, a, callback) {
    return db.query('UPDATE asiakas SET Etunimi=?, Sukunimi=?, Puhelin=?, `Sähköposti`=? WHERE idAsiakas=?',
        [a.Etunimi, a.Sukunimi, a.Puhelin, a.Sähköposti, id], callback);
  },
delete: function(id, callback) {
    return db.query('DELETE FROM asiakas WHERE idAsiakas=?', [id], callback);
  }
};

module.exports = asiakas;