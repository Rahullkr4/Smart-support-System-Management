// backend/routes/ticketRoutes.js
const express = require('express');
const router = express.Router();
const { createTicket, getTickets, updateTicket, addComment } = require('../controllers/ticketController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createTicket)
  .get(protect, getTickets);

router.route('/:id')
  .put(protect, authorize('AGENT', 'ADMIN'), updateTicket);

router.route('/:id/comments')
  .post(protect, addComment);

module.exports = router;
