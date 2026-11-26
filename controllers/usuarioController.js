import Usuario from '../models/Usuario.js';


export const adicionar = async (req, res) => {

    try {

        const { nome, email, idade } = req.body;

        const usuario = await Usuario.create({

            nome,
            email,
            idade

        });

       return res.status(201).json(usuario);

    } catch (erro) {

       return res.status(500).json({

            message: 'Erro ao cadastrar usuario',
            erro: erro.message
        });

    }
};


export const listar = async (req, res) => {


    try {

        const usuarios = await Usuario.findAll();

       return res.status(200).json(usuarios);

    }

    catch (erro) {

       return res.status(500).json({


            message: 'Erro ao listar usuarios',
            erro: erro.message

        })
    }
}

export const buscarId = async (req, res) => {


    try {

        const { id } = req.params;

        const usuario = await Usuario.findByPk(id);

        if (!usuario) {

          return res.status(404).json({ message: 'Usuário não encontrado' });

        }

       
       return res.status(200).json(usuario);


    } catch (erro) {

        res.status(500).json({

            message: 'Erro ao buscar Usuário',
            erro: erro.message
        });
    }
}

export const atualizar = async (req, res) => {


    try {

        const { id } = req.params;
        const { nome, email, idade } = req.body;

        const usuario = await Usuario.findByPk(id);

        if (!usuario) {

            return res.status(404).json({ message: 'Usuário não encontrado' });

        }

        await usuario.update({

            nome,
            email,
            idade
        })

        return res.status(200).json({ message: 'Usuário atualizado com sucesso!' });

    } catch (erro) {

        return res.status(500).json({

            message: 'Erro ao atualizar Usuário',
            erro: erro.message

        });
    }
}

export const deletar = async (req, res) => {

    try {

        const { id } = req.params;

        const usuario = await Usuario.findByPk(id);

        if (!usuario) {

            return res.status(404).json({ message: "Usuário não encontrado" });
        }

        await usuario.destroy();

        return res.status(200).json({ message: 'Usuário excluido com sucesso!' });


    } catch (erro) {

      return res.status(500).json({

            message: 'Erro ao deletar usuario',
            erro: erro.message

        });
    }

}