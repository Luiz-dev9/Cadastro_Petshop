const express = require("express");
const cors = require("cors");
const db = require("./db"); 
const PORT = 3000;
const app = express();

app.use(cors());
app.use(express.json()); 

app.get('/dono', (req, res) => {
    db.query('SELECT * FROM tb_dono', (err, results) => {
        if(err) return res.status(500).json({error: err.message});
        res.json(results);
    });
});

app.get('/dono/:dono_id', (req, res) => {
    const { dono_id } = req.params;
    db.query('SELECT * FROM tb_dono WHERE dono_id = ?', [dono_id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ message: "Dono não encontrado" });
        res.json(results[0]);
    });
});

app.post('/dono', (req, res) => {
    const { nome_completo, email, cpf, telefone, endereco } = req.body;

    if(!nome_completo || !email || !cpf || !telefone || !endereco)
       return res.status(400).json({ error: "Todos os campos são obrigatórios" });
    
    db.query('INSERT INTO tb_dono (nome_completo, email, cpf, telefone, endereco) VALUES (?, ?, ?, ?, ?)', 
        [nome_completo, email, cpf, telefone, endereco], 
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ message: 'Dono cadastrado com sucesso!', id: result.insertId });
        }
    );
});

app.get('/pet', (req, res) => {
    db.query('SELECT * FROM tb_pet' , (err, results) => {
        if(err) return res.status(500).json({error: err.message});
        res.json(results);
    });
});

app.get('/pet/:pet_id' , (req, res) => {
    const { pet_id } = req.params;
    db.query('SELECT * FROM tb_pet WHERE pet_id = ?', [pet_id] , (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ message: "Pet não encontrado" });
        res.json(results[0]);
    }) 
});

app.post('/pet', (req, res) => {
    const { pet_nome, especie, raca, data_nascimento, observacoes, fk_dono_id } = req.body;
    if(!pet_nome || !especie || !raca || !data_nascimento || !fk_dono_id) {
        return res.status(400).json({error: "Todos os campos (exceto observações) são obrigatórios"});
    }
    const obsFinal = observacoes && observacoes.trim() !== "" ? observacoes : null;
    db.query('INSERT INTO tb_pet (pet_nome, especie, raca, data_nascimento, observacoes, fk_dono_id) VALUES (?, ?, ?, ?, ?, ?)',
        [pet_nome, especie, raca, data_nascimento, obsFinal, fk_dono_id],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ message: 'Pet cadastrado com sucesso!', id: result.insertId });
        }
    );
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
