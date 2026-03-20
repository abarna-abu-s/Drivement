import Student from '../models/Student.js';
import Company from '../models/Company.js';
import Placement from '../models/Placement.js';

export const getStats = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const placedStudents = await Student.countDocuments({ isPlaced: true });
    const notPlacedStudents = totalStudents - placedStudents;
    
    const totalCompanies = await Company.countDocuments();

    const packages = await Placement.aggregate([
      {
        $group: {
          _id: null,
          avgPackage: { $avg: '$packageOffered' },
          maxPackage: { $max: '$packageOffered' }
        }
      }
    ]);
    const avgPackage = packages.length > 0 ? parseFloat(packages[0].avgPackage.toFixed(2)) : 0;
    const maxPackage = packages.length > 0 ? packages[0].maxPackage : 0;

    const deptStats = await Student.aggregate([
      {
        $group: {
          _id: '$department',
          total: { $sum: 1 },
          placed: { $sum: { $cond: [{ $eq: ['$isPlaced', true] }, 1, 0] } }
        }
      },
      {
        $project: {
          department: '$_id',
          placementPercentage: {
            $cond: [
              { $eq: ['$total', 0] },
              0,
              { $multiply: [{ $divide: ['$placed', '$total'] }, 100] }
            ]
          }
        }
      }
    ]);

    const companyHiring = await Placement.aggregate([
      {
        $lookup: {
          from: 'companies',
          localField: 'companyId',
          foreignField: '_id',
          as: 'company'
        }
      },
      { $unwind: '$company' },
      {
        $group: {
          _id: '$company.companyName',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      overview: { totalStudents, placedStudents, notPlacedStudents, totalCompanies, avgPackage, maxPackage },
      deptStats,
      companyHiring
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
