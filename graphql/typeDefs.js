const {gql} = require('apollo-server');

module.exports = gql`
type Post {
    id: ID!
    body: String!
     createdAt: String!
    username: String!
}
input RegisterInput{
  username:String!
  password:String!
  confirmPassword:String!
  email: String!
 
}
type User {
  id: ID!
  username: String!
  email: String!
  token: String!
}

  type Query {
    getPosts: [Post]
  }
  type Mutation {
    register(registerInput: RegisterInput): User!
  }
`;