const Alert = require('../models/alert');

// Obtener todas las alertas
const getAllAlerts = async (req, res) => {
    try {
        const alerts = await Alert.find();
        res.status(200).json(alerts);
    } catch (err) {
        res.status(500).json({ msg: 'Error al obtener las alertas', error: err.message });
    }
};

// Obtener alertas por nombre de sensor
const getAlertsBySensorName = async (req, res) => {
    try {
        const alerts = await Alert.find({ sensorName: req.params.sensorName });
        if (!alerts.length) {
            return res.status(404).json({ msg: 'No se encontraron alertas para este sensor' });
        }
        res.status(200).json(alerts);
    } catch (err) {
        res.status(500).json({ msg: 'Error al obtener las alertas', error: err.message });
    }
};

// Crear una nueva alerta
const createAlert = async (req, res) => {
    try {
        const { sensorName, active } = req.body;

        if (!sensorName) {
            return res.status(400).json({ msg: 'El campo sensorName es obligatorio' });
        }

        const alert = new Alert({ sensorName, active });
        await alert.save();
        res.status(201).json({ msg: 'Alerta guardada correctamente', alert });
    } catch (err) {
        res.status(500).json({ msg: 'Error al guardar la alerta', error: err.message });
    }
};

// Obtener una alerta por ID
const getAlertById = async (req, res) => {
    try {
        const alert = await Alert.findById(req.params.id);
        if (!alert) return res.status(404).json({ msg: 'Alerta no encontrada' });
        res.status(200).json(alert);
    } catch (err) {
        res.status(500).json({ msg: 'Error al obtener la alerta', error: err.message });
    }
};

// Actualizar una alerta
const updateAlert = async (req, res) => {
    try {
        const alert = await Alert.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!alert) return res.status(404).json({ msg: 'Alerta no encontrada' });
        res.json({ msg: 'Alerta actualizada correctamente', alert });
    } catch (err) {
        res.status(500).json({ msg: 'Error al actualizar la alerta', error: err.message });
    }
};

// Eliminar una alerta
const deleteAlert = async (req, res) => {
    try {
        const alert = await Alert.findByIdAndDelete(req.params.id);
        if (!alert) return res.status(404).json({ msg: 'Alerta no encontrada' });
        res.json({ msg: 'Alerta eliminada correctamente' });
    } catch (err) {
        res.status(500).json({ msg: 'Error al eliminar la alerta', error: err.message });
    }
};

// Eliminar todas las alertas de un sensor
const deleteAlertsBySensorName = async (req, res) => {
    try {
        const result = await Alert.deleteMany({ sensorName: req.params.sensorName });
        if (result.deletedCount === 0) {
            return res.status(404).json({ msg: 'No se encontraron alertas para eliminar' });
        }
        res.status(200).json({ msg: 'Todas las alertas del sensor fueron eliminadas' });
    } catch (err) {
        res.status(500).json({ msg: 'Error al eliminar las alertas', error: err.message });
    }
};

module.exports = {
    getAllAlerts,
    getAlertsBySensorName,
    createAlert,
    getAlertById,
    updateAlert,
    deleteAlert,
    deleteAlertsBySensorName
};
