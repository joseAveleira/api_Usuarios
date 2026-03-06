const express = require('express');
const {
    getAllAlerts,
    getAlertsBySensorName,
    createAlert,
    getAlertById,
    updateAlert,
    deleteAlert,
    deleteAlertsBySensorName
} = require('../controllers/alert.controller');

const router = express.Router();

// CRUD general
router.get('/', getAllAlerts);
router.post('/', createAlert);
router.get('/:id', getAlertById);
router.put('/:id', updateAlert);
router.delete('/:id', deleteAlert);

// Lecturas por nombre de sensor
router.get('/sensor/:sensorName', getAlertsBySensorName);
router.delete('/sensor/:sensorName', deleteAlertsBySensorName);

module.exports = router;
