const avesService = require("../services/avesService");

const avesController = {
    async getAves(req, res) {
        const aves = await avesService.getAves();
        res.status(200).json(aves);
    },
    async getAve(req, res) {
        const ave = await avesService.getAve(req.params.id);
        res.status(200).json(ave);
    },
    async createAve(req, res) {
        const ave = await avesService.createAve(req.body);
        res.status(201).json(ave);
    },
    async updateAve(req, res) {
        const ave = await avesService.updateAve(req.params.id, req.body);
        res.status(200).json(ave);
    },
    async deleteAve(req, res) {
        const ave = await avesService.deleteAve(req.params.id);
        res.status(200).json(ave);
    },  
};

module.exports = avesController;