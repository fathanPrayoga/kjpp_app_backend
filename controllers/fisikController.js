const db = require('../config/db');

// [ENDPOINT API] Ambil daftar elemen fisik berdasarkan ID Project
exports.getByProject = (req, res) => {
    const { projectId } = req.params;
    const query = 'SELECT * FROM project_physical_elements WHERE project_id = ?';
    db.query(query, [projectId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};

// [ENDPOINT API] Update Status Elemen Fisik (Dipanggil oleh Laravel verifyElement)
exports.updateStatus = (req, res) => {
    const { id } = req.params;
    const { status } = req.body; // Mengasumsikan kolom 'status' ada
    const query = 'UPDATE project_physical_elements SET status = ?, updated_at = NOW() WHERE id = ?';

    db.query(query, [status, id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Physical element status updated' });
    });
};
