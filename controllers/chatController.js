const db = require('../config/db');

// [ENDPOINT API] Ambil Percakapan 2 User
exports.getConversation = (req, res) => {
    const { user1, user2 } = req.params;
    // Join dengan tabel users untuk mendapatkan nama pengirim
    const query = `
        SELECT m.*, u.id as u_id, u.name as u_name, u.email as u_email, u.role as u_role
        FROM messages m
        JOIN users u ON m.sender_id = u.id
        WHERE (m.sender_id = ? AND m.recipient_id = ?) 
           OR (m.sender_id = ? AND m.recipient_id = ?) 
        ORDER BY m.created_at ASC
    `;

    db.query(query, [user1, user2, user2, user1], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });

        
        const formattedResults = results.map(row => ({
            id: row.id,
            sender_id: row.sender_id,
            recipient_id: row.recipient_id,
            body: row.body,
            attachment_path: row.attachment_path,
            is_read: row.is_read,
            created_at: row.created_at,
            updated_at: row.updated_at,
            sender: {
                id: row.u_id,
                name: row.u_name,
                email: row.u_email,
                role: row.u_role
            }
        }));

        res.json(formattedResults);
    });
};

// [ENDPOINT API] Kirim Pesan (POST)
exports.sendMessage = (req, res) => {
    const { sender_id, recipient_id, body } = req.body;
    const query = 'INSERT INTO messages (sender_id, recipient_id, body, created_at, updated_at) VALUES (?, ?, ?, NOW(), NOW())';
    db.query(query, [sender_id, recipient_id, body], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Message sent', id: result.insertId });
    });
};
