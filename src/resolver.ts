import { collection2 } from "./schema"

const sublisten='ABCD'

interface addtype{
    name:string,
    email:string,
    password:string
}

export const resolve={

Query:{
    getusers:async(_parent:any,_args:any,_ctx:any)=>{
        const res:any[]=await collection2.find()
        
        return res
    }
},


Mutation:{
    adduser:async(_parent:any,args:addtype,_ctx:any)=>{
        const{name,email,password}=args

        await collection2.create({name,email,password})

        const user={
            name:name,
            email:email
        }

        _ctx.pubsub.publish({
            topic:sublisten,
            payload:{
                useradded:user
            }
        })

        return{
            success:true,
            message:"user added"
        }
    }
},



Subscription:{
    useradded:{
        subscribe:async(_parent:any,_args:any,_ctx:any)=>{
            return await _ctx.pubsub.subscribe(sublisten)
        }
    }
}

}