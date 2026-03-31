const User = require('../models/User');
const AdminLog = require('../models/AdminLog');
const asyncWrapper = require('../middleware/asyncWrapper');

exports.dashboard = asyncWrapper(async (req, res) => {
  const userCount = await User.countDocuments();
  const laborerCount = await User.countDocuments({ role: 'laborer' });
  const customerCount = await User.countDocuments({ role: 'customer' });

  const logs = await AdminLog.find().sort('-createdAt').limit(20).populate('admin', 'name');

  res.render('admin/dashboard', {
    stats: { userCount, laborerCount, customerCount },
    logs,
  });
});

