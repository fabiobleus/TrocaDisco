import proposalModel from "../model/proposalModel.js";

export const createProposal = async (req, res) => {
    try {
        const { idProduct, idProductUser, idUserProposal, idProductProposal, description, dateProposal , conversation} = req.body;
        const proposalCreate = await proposalModel.create({
            idProduct, idProductUser, idUserProposal, idProductProposal, description, dateProposal, conversation
        }

        );
        res.status(200).json({ proposalCreate: proposalCreate.conversation });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const alterProposal = async (req, res) => {
    try {
        const { _id, conversation } = req.body;
        const proposalAlter = await proposalModel.updateOne({ conversation : conversation });
        res.status(201).json({ proposalAlter: proposalAlter._id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteProposal = async (req, res) => {
    try {
        const { _id } = req.body;
        const proposalDelete = await proposalModel.deleteOne({ _id });
        res.status(200).json({ proposalDelete: proposalDelete._id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getAllProposal = async (req, res) => {
   
    const { id } = req.params;
    try {
        const allProposal = await proposalModel.findOne({_id: id});
        res.status(200).json({ allProposal });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


export const getSendProposal = async (req, res) => {
   
    const { idUserProposal } = req.params;
    try {
        const allProposal = await proposalModel.findOne({idUserProposal: idUserProposal});
        
        res.status(200).json({ allProposal });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getReceiveProposal = async (req, res) => {
   
    const { idProductUser } = req.params;
    try {
        const allProposal = await proposalModel.findOne({idProductUser: idProductUser});
        res.status(200).json({ allProposal });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
