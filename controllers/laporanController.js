const db = require('../config/db');

// [ENDPOINT API] Ambil Detail Laporan Project
exports.getProjectReport = (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM projects WHERE id = ?';
    db.query(query, [id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};

// [ENDPOINT API] Ambil Laporan Tahunan
exports.getYearlyReport = (req, res) => {
    const { year } = req.params;
    const query = 'SELECT * FROM laporan_tahunans WHERE tahun = ?';
    db.query(query, [year], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};
