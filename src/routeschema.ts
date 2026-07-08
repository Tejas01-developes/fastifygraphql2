export const routeschema=`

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

`