const db = require('../config/db');

// [ENDPOINT API] Ambil daftar dokumen berdasarkan ID Project
exports.getByProject = (req, res) => {
    const { projectId } = req.params;
    const query = 'SELECT * FROM project_documents WHERE project_id = ?';
    db.query(query, [projectId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};

// [ENDPOINT API] Update Status Dokumen (Dipanggil oleh Laravel verifyDocument)
exports.updateStatus = (req, res) => {
    const { id } = req.params; // ID dokumen
    const { status, verified_by, notes } = req.body;

    const query = `
        UPDATE project_documents 
        SET status = ?, verified_by = ?, notes = ?, verified_at = NOW(), updated_at = NOW() 
        WHERE id = ?
    `;

    db.query(query, [status, verified_by, notes, id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Document status updated' });
    });
};
