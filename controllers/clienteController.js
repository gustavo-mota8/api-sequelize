import Cliente from '../models/Cliente.js';


export const adicionar = async (req, res) => {

    try {

        const { nome, email, idade, telefone, cpf } = req.body;

        const cliente = await Cliente.create({

            nome,
            email,
            idade,
            telefone,
            cpf

        });

       return res.status(201).json(cliente);

    } catch (erro) {

       return res.status(500).json({

            message: 'Erro ao cadastrar cliente',
            erro: erro.message
        });

    }
};


export const listar = async (req, res) => {


    try {

        const clientes = await Cliente.findAll();

       return res.status(200).json(clientes);

    }

    catch (erro) {

       return res.status(500).json({


            message: 'Erro ao listar clientes ',
            erro: erro.message

        })
    }
}

export const buscarId = async (req, res) => {


    try {

        const { id } = req.params;

        const cliente = await Cliente.findByPk(id);

        if (!cliente) {

          return res.status(404).json({ message: 'Cliente não encontrado' });

        }

       
       return res.status(200).json(cliente);


    } catch (erro) {

        res.status(500).json({

            message: 'Erro ao buscar Cliente',
            erro: erro.message
        });
    }
}

export const atualizar = async (req, res) => {


    try {

        const { id } = req.params;
        const { nome, email, idade } = req.body;

        const cliente = await Cliente.findByPk(id);

        if (!cliente) {

            return res.status(404).json({ message: 'Cliente não encontrado' });

        }

        await cliente.update({

            nome,
            email,
            idade,
            telefone,
            cpf
        })

        return res.status(200).json({ message: 'Cliente atualizado com sucesso!' });

    } catch (erro) {

        return res.status(500).json({

            message: 'Erro ao atualizar Cliente',
            erro: erro.message

        });
    }
}

export const deletar = async (req, res) => {

    try {

        const { id } = req.params;

        const cliente = await Cliente.findByPk(id);

        if (!cliente) {

            return res.status(404).json({ message: "Cliente não encontrado" });
        }

        await cliente.destroy();

        return res.status(200).json({ message: 'Cliente excluido com sucesso!' });


    } catch (erro) {

      return res.status(500).json({

            message: 'Erro ao deletar cliente',
            erro: erro.message

        });
    }

}