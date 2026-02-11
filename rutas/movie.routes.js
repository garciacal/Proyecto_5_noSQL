
const express = require('express');
const Movie = require('./models/Movie');

const router = express.Router();

router.get('/movies', async (req, res) => {
	try {
		const movies = await Movie.find();
		return res.status(200).json(movies)
	} catch (err) {
		return res.status(500).json(err);
	}
});

router.get('/movies/id/:id', async (req, res) => {
	const id = req.params.id;
	try {
		const movie = await Movie.findById(id);
		if (movie) {
			return res.status(200).json(movie);
		} else {
			return res.status(404).json('No movie found by this id');
		}
	} catch (err) {
		return res.status(500).json(err);
	}
});

router.get('/movies/title/:title', async (req, res) => {
	const {title} = req.params;

	try {
		const movieByTitle = await Movie.find({ title });
		return res.status(200).json(movieByTitle);
	} catch (err) {
		return res.status(500).json(err);
	}
});

router.get('/movies/genre/:genre', async (req, res) => {
	const {genre} = req.params;

	try {
		const movieByGenre = await Movie.find({ genre });
		return res.status(200).json(movieByGenre);
	} catch (err) {
		return res.status(500).json(err);
	}
});

router.get('/movies/year/:year', async (req, res) => {
	const {year} = req.params;

	try {
		const movieByYear = await Movie.find({ year: {$gt:year} });
		return res.status(200).json(movieByYear);
	} catch (err) {
		return res.status(500).json(err);
	}
});

// Ejercicio 2 Crear un método post de Movies para crear una nueva película.

router.post('/', async (req, res) => {
  try {

    const newMovie = new Movie(req.body);
    const savedMovie = await newMovie.save();

    res.status(201).json({
      message: 'pelicula creada!',
      movie: savedMovie
    });

  } catch (error) {
    res.status(404).json({
      error: 'Error al crear la pelicula, vuelve a intentarlo',
      details: error.message
    });
  }
});

// Ejercicio 3 Crear un método put de Movies para modificar una película.

router.put('/:id', async (req, res) => {
  try {

    const id = req.params.id;

    const updatedMovie = await Movie.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedMovie) {
      return res.status(404).json({
        error: 'La pelicula que quieres modificar no existe'
      });
    }

    res.status(200).json({
      message: 'Pelicula actualizada!',
      movie: updatedMovie
    });

  } catch (error) {

    res.status(400).json({
      error: 'Error actualizando la pelicula',
      details: error.message
    });

  }
});

// Ejercicio 4 Crear un método delete de Movies para eliminar una película.

router.delete('/:id', async (req, res) => {
  try {

    const id = req.params.id;

    const deletedMovie = await Movie.findByIdAndDelete(id);

    if (!deletedMovie) {
      return res.status(404).json({
        error: 'La pelicula que quieres modificar no existe'
      });
    }

    res.status(200).json({
      message: 'pelicula borrada!',
      movie: deletedMovie
    });

  } catch (error) {

    res.status(400).json({
      error: 'Error borrando la pelicula',
      details: error.message
    });

  }
});