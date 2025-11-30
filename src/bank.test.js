const request = require("supertest");
const app = require("./api.js");
const { users } = require("./bankService.js");
describe("Testes de integração da rota POST /transfer", () => {

    beforeEach(() => {
      
        users[0].balance = 1000;
        users[1].balance = 500;
    });

    test("Deve realizar uma transferência válida (saldo suficiente)", async () => {
        const response = await request(app)
            .post("/transfer")
            .send({ from: 1, to: 2, amount: 200 });

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Transferência realizada");

        expect(users[0].balance).toBe(800);
        expect(users[1].balance).toBe(700);
    });

    test("Deve retornar erro ao tentar transferir com saldo insuficiente", async () => {
        const response = await request(app)
            .post("/transfer")
            .send({ from: 1, to: 2, amount: 1200 });

        expect(response.status).toBe(400);
        expect(response.body.error).toBe("Saldo insuficiente");

        expect(users[0].balance).toBe(1000);
        expect(users[1].balance).toBe(500);
    });

    test("Deve retornar erro ao tentar transferir valor zerado", async () => {
        const response = await request(app)
            .post("/transfer")
            .send({ from: 1, to: 2, amount: 0 });

        expect(response.status).toBe(400);
        expect(response.body.error).toBe("Valor inválido");

        expect(users[0].balance).toBe(1000);
        expect(users[1].balance).toBe(500);
    });

    test("Deve retornar erro ao tentar transferir valor negativo", async () => {
        const response = await request(app)
            .post("/transfer")
            .send({ from: 1, to: 2, amount: -100 });

        expect(response.status).toBe(400);
        expect(response.body.error).toBe("Valor inválido");

        expect(users[0].balance).toBe(1000);
        expect(users[1].balance).toBe(500);
    });

    test("Deve retornar erro se o remetente não existir", async () => {
        const response = await request(app)
            .post("/transfer")
            .send({ from: 999, to: 2, amount: 100 });

        expect(response.status).toBe(400);
        expect(response.body.error).toBe("Usuário não encontrado");
    });

    test("Deve retornar erro se o destinatário não existir", async () => {
        const response = await request(app)
            .post("/transfer")
            .send({ from: 1, to: 999, amount: 100 });

        expect(response.status).toBe(400);
        expect(response.body.error).toBe("Usuário não encontrado");
    });

});
