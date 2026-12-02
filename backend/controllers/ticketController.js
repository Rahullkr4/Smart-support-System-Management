const Ticket = require('../models/Ticket');

exports.createTicket = async (req, res) => {
  const { title, description, category, priority } = req.body;
  const ticket = await Ticket.create({
    title, description, category, priority, createdBy: req.user._id
  });
  res.status(201).json(ticket);
};

exports.getTickets = async (req, res) => {
  // Users see only their tickets; Agents/Admins see all tickets
  const filter = req.user.role === 'USER' ? { createdBy: req.user._id } : {};
  const tickets = await Ticket.find(filter)
    .populate('createdBy', 'name email department')
    .populate('assignedTo', 'name email')
    .sort({ createdAt: -1 });
  res.json(tickets);
};

exports.updateTicket = async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) return res.status(404).json({ message: 'Ticket not found' });

  ticket.status = req.body.status || ticket.status;
  ticket.priority = req.body.priority || ticket.priority;
  ticket.assignedTo = req.body.assignedTo || ticket.assignedTo;

  const updated = await ticket.save();
  res.json(updated);
};

exports.addComment = async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) return res.status(404).json({ message: 'Ticket not found' });

  ticket.comments.push({ user: req.user._id, message: req.body.message });
  await ticket.save();
  res.status(201).json(ticket);
};
