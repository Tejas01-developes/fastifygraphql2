"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.routeschema = void 0;
exports.routeschema = `

type response{
    success:Boolean
    message:String
}

type returntype{
name:String,
email:String
}

type Query{
    getusers:[returntype!]!
}


type Mutation{
    adduser(name:String!,email:String!,password:String!):response
}

type Subscription{
    useradded:returntype!
}

`;
//# sourceMappingURL=routeschema.js.map