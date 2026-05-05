const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const dbFolder = path.join(__dirname, 'db');
const dbPath = path.join(dbFolder, 'mundial2026.db');

if (!fs.existsSync(dbFolder)) {
  fs.mkdirSync(dbFolder);
}

const db = new sqlite3.Database(dbPath);

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function onRun(error) {
      if (error) {
        reject(error);
        return;
      }

      resolve({ id: this.lastID, changes: this.changes });
    });
  });
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (error, row) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(row);
    });
  });
}

function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (error, rows) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(rows);
    });
  });
}

async function initializeDatabase() {
  await run(`
    CREATE TABLE IF NOT EXISTS partidos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      equipo_local TEXT NOT NULL,
      equipo_visitante TEXT NOT NULL,
      sede TEXT NOT NULL,
      fecha TEXT NOT NULL,
      fase TEXT NOT NULL,
      notas TEXT DEFAULT '',
      creado_en TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  const total = await get('SELECT COUNT(*) AS total FROM partidos');

  if (total.total === 0) {
    const partidosIniciales = [
      ['Mexico', 'Canada', 'Estadio Azteca', '2026-06-11', 'Fase de grupos', 'Partido inaugural del torneo.'],
      ['Estados Unidos', 'Alemania', 'MetLife Stadium', '2026-06-14', 'Fase de grupos', 'Encuentro destacado de la primera semana.'],
      ['Argentina', 'Francia', 'BC Place', '2026-06-18', 'Fase de grupos', 'Partido agregado como ejemplo para el CRUD.']
    ];

    for (const partido of partidosIniciales) {
      await run(
        `INSERT INTO partidos
          (equipo_local, equipo_visitante, sede, fecha, fase, notas)
         VALUES (?, ?, ?, ?, ?, ?)`,
        partido
      );
    }
  }
}

module.exports = {
  db,
  dbPath,
  initializeDatabase,
  run,
  get,
  all
};
