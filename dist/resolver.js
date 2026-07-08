"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolve = void 0;
const schema_1 = require("./schema");
const sublisten = 'ABCD';
exports.resolve = {
    Query: {
        getusers: async (_parent, _args, _ctx) => {
            const res = await schema_1.collection2.find();
            return res;
        }
    },
    Mutation: {
        adduser: async (_parent, args, _ctx) => {
            const { name, email, password } = args;
            await schema_1.collection2.create({ name, email, password });
            const user = {
                name: name,
                email: email
            };
            _ctx.pubsub.publish({
                topic: sublisten,
                payload: {
                    useradded: user
                }
            });
            return {
                success: true,
                message: "user added"
            };
        }
    },
    Subscription: {
        useradded: {
            subscribe: async (_parent, _args, _ctx) => {
                return await _ctx.pubsub.subscribe(sublisten);
            }
        }
    }
};
//# sourceMappingURL=resolver.js.map