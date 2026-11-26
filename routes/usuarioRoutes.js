import express from 'express';

import {

    adicionar,
    atualizar,
    buscarId,
    deletar,
    listar
} from '../controllers/usuarioController.js'

const rotas = express.Router();

rotas.post('/add', adicionar);

rotas.get('/get', listar );

rotas.get('/get/:id', buscarId);

rotas.put('/update/:id', atualizar);

rotas.delete('/delete/:id', deletar);



export default rotas;




