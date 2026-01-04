const db = require('../config/db');

// [ENDPOINT API] Ambil Nilai (Appraisal) Project
exports.getByProject = (req, res) => {
    const { projectId } = req.params;
    const query = 'SELECT * FROM nilais WHERE project_id = ?';
    db.query(query, [projectId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.json(null);
        res.json(results[0]);
    });
};

// [ENDPOINT API] Simpan / Update Nilai (Appraisal) Project
exports.saveOrUpdate = (req, res) => {
    const { projectId } = req.params;
    const {
        status_penilaian,
        nilai_pasar_final,
        nilai_tanah,
        nilai_indikasi_dari_pasar,
        nilai_indikasi_dari_biaya,
        nilai_likuidasi,
        nilai_bangunan,
        nilai_per_m2_tanah,
        nilai_per_m2_bangunan
    } = req.body;

    // Cek apakah data sudah ada
    const checkQuery = 'SELECT id FROM nilais WHERE project_id = ?';

    db.query(checkQuery, [projectId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });

        const now = new Date();

        if (results.length > 0) {
            // UPDATE
            const updateQuery = `
                UPDATE nilais SET 
                status_penilaian = ?,
                nilai_pasar_final = ?,
                nilai_tanah = ?,
                nilai_indikasi_dari_pasar = ?,
                nilai_indikasi_dari_biaya = ?,
                nilai_likuidasi = ?,
                nilai_bangunan = ?,
                nilai_per_m2_tanah = ?,
                nilai_per_m2_bangunan = ?,
                updated_at = ?
                WHERE project_id = ?
            `;
            const params = [
                status_penilaian, nilai_pasar_final, nilai_tanah,
                nilai_indikasi_dari_pasar, nilai_indikasi_dari_biaya,
                nilai_likuidasi, nilai_bangunan, nilai_per_m2_tanah,
                nilai_per_m2_bangunan, now, projectId
            ];

            db.query(updateQuery, params, (err, result) => {
                if (err) return res.status(500).json({ error: err.message });
                res.json({ success: true, message: 'Data updated via Node.js' });
            });
        } else {
            // INSERT
            const insertQuery = `
                INSERT INTO nilais (
                    project_id, status_penilaian, nilai_pasar_final, nilai_tanah,
                    nilai_indikasi_dari_pasar, nilai_indikasi_dari_biaya, nilai_likuidasi,
                    nilai_bangunan, nilai_per_m2_tanah, nilai_per_m2_bangunan, created_at, updated_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `;
            const params = [
                projectId, status_penilaian, nilai_pasar_final, nilai_tanah,
                nilai_indikasi_dari_pasar, nilai_indikasi_dari_biaya, nilai_likuidasi,
                nilai_bangunan, nilai_per_m2_tanah, nilai_per_m2_bangunan, now, now
            ];

            db.query(insertQuery, params, (err, result) => {
                if (err) return res.status(500).json({ error: err.message });
                res.json({ success: true, message: 'Data inserted via Node.js' });
            });
        }
    });
};
