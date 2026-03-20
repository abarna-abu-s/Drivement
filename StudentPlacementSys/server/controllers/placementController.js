import Placement from '../models/Placement.js';
import Student from '../models/Student.js';

export const getPlacements = async (req, res) => {
  try {
    const placements = await Placement.find()
      .populate('studentId', 'name rollNo department email')
      .populate('companyId', 'companyName jobRole packageLPA')
      .sort({ createdAt: -1 });
    res.json(placements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createPlacement = async (req, res) => {
  const { studentId, companyId, offerStatus, joiningDate, packageOffered } = req.body;
  try {
    const existing = await Placement.findOne({ studentId, companyId });
    if (existing) return res.status(400).json({ message: 'Student already placed in this company' });

    const placement = await Placement.create(req.body);
    
    if (offerStatus === 'Offered' || offerStatus === 'Accepted') {
       await Student.findByIdAndUpdate(studentId, { isPlaced: true });
    }

    res.status(201).json(placement);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deletePlacement = async (req, res) => {
  try {
    const placement = await Placement.findById(req.params.id);
    if (!placement) return res.status(404).json({ message: 'Placement not found' });
    
    const studentId = placement.studentId;
    await placement.deleteOne();
    
    const otherPlacements = await Placement.find({ studentId });
    if (otherPlacements.length === 0) {
       await Student.findByIdAndUpdate(studentId, { isPlaced: false });
    }

    res.json({ message: 'Placement removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
