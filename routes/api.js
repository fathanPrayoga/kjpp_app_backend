const express = require('express');
const router = express.Router();

const chatController = require('../controllers/chatController');
const dokumenController = require('../controllers/dokumenController');
const fisikController = require('../controllers/fisikController');
const laporanController = require('../controllers/laporanController');
const nilaiController = require('../controllers/nilaiController');

// Chat Routes
router.get('/chats/:user1/:user2', chatController.getConversation);
router.post('/chats', chatController.sendMessage);

// Dokumen Routes
router.get('/dokumen/:projectId', dokumenController.getByProject);
router.put('/dokumen/:id/verify', dokumenController.updateStatus);

// Fisik Routes
router.get('/fisik/:projectId', fisikController.getByProject);
router.put('/fisik/:id/verify', fisikController.updateStatus);

// Laporan Routes
router.get('/laporan/project/:id', laporanController.getProjectReport);
router.get('/laporan/tahunan/:year', laporanController.getYearlyReport);

// Nilai Routes
router.get('/nilai/:projectId', nilaiController.getByProject);
router.post('/nilai/:projectId', nilaiController.saveOrUpdate);

module.exports = router;
