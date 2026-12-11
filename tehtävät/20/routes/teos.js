const express = require('express');
const router = express.Router();
const teos = require('../models/teos_model');

function vastaa(response) {
    return function(err, result) {
        response.json(err ? err : result);
    };
}

router.get('/', (req, res) => teos.getAll(vastaa(res)));
router.get('/:id', (req, res) => teos.getById(req.params.id, vastaa(res)));
router.post('/', (req, res) => teos.add(req.body, vastaa(res)));
router.put('/:id', (req, res) => teos.update(req.params.id, req.body, vastaa(res)));
router.delete('/:id', (req, res) => teos.delete(req.params.id, vastaa(res)));

module.exports = router;