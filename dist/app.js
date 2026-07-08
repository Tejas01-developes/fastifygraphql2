"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fastify_1 = __importDefault(require("fastify"));
const formbody_1 = __importDefault(require("@fastify/formbody"));
const cors_1 = __importDefault(require("@fastify/cors"));
const mercurius_1 = __importDefault(require("mercurius"));
const resolver_1 = require("./resolver");
const routeschema_1 = require("./routeschema");
const dbconnection_1 = __importDefault(require("./dbconnection"));
const app = (0, fastify_1.default)({ logger: true });
app.register(formbody_1.default);
app.register(cors_1.default);
app.register(mercurius_1.default, {
    resolvers: resolver_1.resolve,
    schema: routeschema_1.routeschema,
    graphiql: true,
    subscription: true
});
app.listen({ port: 4000 }, async () => {
    await dbconnection_1.default.connect();
    console.log("server started on the port 4000");
});
//# sourceMappingURL=app.js.map