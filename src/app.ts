import fastify from 'fastify';
import formbody from '@fastify/formbody'
import cors from '@fastify/cors'
import mercurius from 'mercurius';
import { resolve } from './resolver';
import { routeschema } from './routeschema';
import dbconnect from './dbconnection'

const app=fastify({logger:true})

app.register(formbody)
app.register(cors)
app.register(mercurius,{
    resolvers:resolve,
    schema:routeschema,
    graphiql:true,
    subscription:true
})


app.listen({port:4000},async()=>{
    await dbconnect.connect();
    console.log("server started on the port 4000")
})