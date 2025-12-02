const { ApolloServer, PubSub } = require('apollo-server');

const mongoose = require('mongoose');
const typeDefs = require('./graphql/typeDefs');
const resolvers = require('./graphql/resolvers');
const { MONGODB } = require('./config.js');


const pubsub = new PubSub();
const server = new ApolloServer ({
    typeDefs,
    resolvers, 
    context: ({req}) => ({req, pubsub})
});

// 🚀 FIXED MONGOOSE CONNECTION (no options needed)
mongoose.connect(MONGODB)
  .then(() => {
    console.log("MongoDB Connected");
    return server.listen({ port: 2000 });
  })
  .then((res) => {
    console.log(`Server running on ${res.url}`);
  })
  .catch(err => {
    console.error(err);
  });

