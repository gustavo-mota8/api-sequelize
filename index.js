import express from 'express';
import conexao from './config/database.js';
import usuarioRoutes from './routes/usuarioRoutes.js';
import clienteRoutes from './routes/clienteRoutes.js';

const app = express();


app.use(express.json());


app.use('/usuarios', usuarioRoutes);
app.use('/clientes', clienteRoutes);


app.get('/', (req, res) => {

    res.send('Servidor rodando');

});
    const iniciar = async () => {

        try {

        await conexao.authenticate();

        console.log('Banco de dados conectado com sucesso!');

        await conexao.sync();

        console.log('Tabelas sincronizada!');

        app.listen(3000, () => {


            console.log('Servidor rodando na port 3000');

        });
        } catch (erro) {


        console.log('Erro ao rodar o servidor: ', erro);

        }

    };

    iniciar();

