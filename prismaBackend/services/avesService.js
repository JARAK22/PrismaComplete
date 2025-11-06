// service son aquellos que contienen toda la lógica de negocio osea las consultas a los modelos ORM

const {
    PrismaClient
} = require("@prisma/client");
const prisma = new PrismaClient();

const avesService = {
    async getAves() {
        const aves = await prisma.ave.findMany();
        return aves;
    },

    async getAve(id) {
        const ave = await prisma.ave.findUnique({
            where: {
                id: id,
            },
        });
        return ave;
    },

    async createAve(data) {
        const ave = await prisma.ave.create({
            data: data,
        });
        return ave;
    },

    async updateAve(id, data) {
        const ave = await prisma.ave.update({
            where: {
                id: id,
            },
            data: data,
        });
        return ave;
    },

    async deleteAve(id) {
        const ave = await prisma.ave.delete({
            where: {
                id: id,
            },
        });
        return ave;
    },
};

module.exports = avesService;