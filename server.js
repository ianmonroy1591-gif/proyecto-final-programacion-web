const express = require('express');
const path = require('path');
const { initializeDatabase, run, get, all, dbPath } = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function validarPartido(body) {
  const errores = [];
  const campos = ['equipo_local', 'equipo_visitante', 'sede', 'fecha', 'fase'];

  for (const campo of campos) {
    if (!body[campo] || String(body[campo]).trim() === '') {
      errores.push(`El campo ${campo.replace('_', ' ')} es obligatorio.`);
    }
  }

  if (body.equipo_local && body.equipo_visitante && body.equipo_local === body.equipo_visitante) {
    errores.push('Los equipos no pueden ser iguales.');
  }

  return errores;
}

app.get('/api/partidos', async (req, res) => {
  try {
    const partidos = await all('SELECT * FROM partidos ORDER BY fecha ASC, id ASC');
    res.json(partidos);
  } catch (error) {
    res.status(500).json({ error: 'No se pudieron obtener los partidos.' });
  }
});

app.get('/api/partidos/:id', async (req, res) => {
  try {
    const partido = await get('SELECT * FROM partidos WHERE id = ?', [req.params.id]);

    if (!partido) {
      res.status(404).json({ error: 'Partido no encontrado.' });
      return;
    }

    res.json(partido);
  } catch (error) {
    res.status(500).json({ error: 'No se pudo obtener el partido.' });
  }
});

app.post('/api/partidos', async (req, res) => {
  const errores = validarPartido(req.body);

  if (errores.length > 0) {
    res.status(400).json({ errores });
    return;
  }

  try {
    const resultado = await run(
      `INSERT INTO partidos
        (equipo_local, equipo_visitante, sede, fecha, fase, notas)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        req.body.equipo_local.trim(),
        req.body.equipo_visitante.trim(),
        req.body.sede.trim(),
        req.body.fecha,
        req.body.fase.trim(),
        req.body.notas ? req.body.notas.trim() : ''
      ]
    );

    const partido = await get('SELECT * FROM partidos WHERE id = ?', [resultado.id]);
    res.status(201).json(partido);
  } catch (error) {
    res.status(500).json({ error: 'No se pudo crear el partido.' });
  }
});

app.put('/api/partidos/:id', async (req, res) => {
  const errores = validarPartido(req.body);

  if (errores.length > 0) {
    res.status(400).json({ errores });
    return;
  }

  try {
    const resultado = await run(
      `UPDATE partidos
       SET equipo_local = ?, equipo_visitante = ?, sede = ?, fecha = ?, fase = ?, notas = ?
       WHERE id = ?`,
      [
        req.body.equipo_local.trim(),
        req.body.equipo_visitante.trim(),
        req.body.sede.trim(),
        req.body.fecha,
        req.body.fase.trim(),
        req.body.notas ? req.body.notas.trim() : '',
        req.params.id
      ]
    );

    if (resultado.changes === 0) {
      res.status(404).json({ error: 'Partido no encontrado.' });
      return;
    }

    const partido = await get('SELECT * FROM partidos WHERE id = ?', [req.params.id]);
    res.json(partido);
  } catch (error) {
    res.status(500).json({ error: 'No se pudo actualizar el partido.' });
  }
});

app.delete('/api/partidos/:id', async (req, res) => {
  try {
    const resultado = await run('DELETE FROM partidos WHERE id = ?', [req.params.id]);

    if (resultado.changes === 0) {
      res.status(404).json({ error: 'Partido no encontrado.' });
      return;
    }

    res.json({ mensaje: 'Partido eliminado correctamente.' });
  } catch (error) {
    res.status(500).json({ error: 'No se pudo eliminar el partido.' });
  }
});

initializeDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor listo en http://localhost:${PORT}`);
    console.log(`Base de datos SQLite: ${dbPath}`);
  });
});
