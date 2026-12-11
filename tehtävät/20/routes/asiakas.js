const express = require('express');
const router = express.Router();
const asiakas = require('../models/asiakas_model');

function vastaa(response) {
    return function(err, result) {
        response.json(err ? err : result);
    };
}

router.get('/', (req, res) => asiakas.getAll(vastaa(res)));
router.get('/:id', (req, res) => asiakas.getById(req.params.id, vastaa(res)));
router.post('/', (req, res) => asiakas.add(req.body, vastaa(res)));
router.put('/:id', (req, res) => asiakas.update(req.params.id, req.body, vastaa(res)));
router.delete('/:id', (req, res) => asiakas.delete(req.params.id, vastaa(res)));

module.exports = router;