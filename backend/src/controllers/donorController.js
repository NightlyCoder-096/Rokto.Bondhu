const prisma = require("../lib/prisma");

async function createDonor(req, res) {
  try {
    const { fullName, phone, bloodGroup, division, district, lastDonationDate } = req.body;
    if (!fullName || !phone || !bloodGroup || !division || !district) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const existing = await prisma.donor.findUnique({ where: { phone } });
    if (existing) {
      return res.status(409).json({ error: "Phone number already registered" });
    }
    const donor = await prisma.donor.create({
      data: {
        fullName,
        phone,
        bloodGroup,
        division,
        district,
        lastDonationDate: lastDonationDate ? new Date(lastDonationDate) : null,
      },
    });
    res.status(201).json(donor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getDonors(req, res) {
  try {
    const { bloodGroup, district } = req.query;
    const where = { isAvailable: true };
    if (bloodGroup) where.bloodGroup = bloodGroup;
    if (district) where.district = { contains: district, mode: "insensitive" };
    const donors = await prisma.donor.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });
    res.json(donors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { createDonor, getDonors, deleteDonor };

async function deleteDonor(req, res) {
  try {
    await prisma.donor.delete({ where: { id: req.params.id } });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
module.exports.deleteDonor = deleteDonor;
