import { Request, Response } from "express";

// In-memory DB (mock)
let users = [
  { id: '1', name: 'Natnael', email: 'natnael@example.com' },
  { id: '2', name: 'Sarah', email: 'sarah@example.com' }
];

// Type definitions
export const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Query {
    users: [User]
    user(id: ID!): User
  }

  type Mutation {
    createUser(name: String!, email: String!): User
    updateUser(id: ID!, name: String, email: String): User
    deleteUser(id: ID!): String
  }
`;

// Resolvers
export const resolvers = {
  Query: {
    users: () => users,
    user: (_: any, { id }: any) => users.find(u => u.id === id),
  },
  Mutation: {
    createUser: (_: any, { name, email }: any) => {
      const newUser = { id: String(Date.now()), name, email };
      users.push(newUser);
      return newUser;
    },
    updateUser: (_: any, { id, name, email }: any) => {
      const user = users.find(u => u.id === id);
      if (!user) return null;
      if (name) user.name = name;
      if (email) user.email = email;
      return user;
    },
    deleteUser: (_: any, { id }: any) => {
      users = users.filter(u => u.id !== id);
      return `User with id ${id} deleted.`;
    }
  }
};

export function index(req: Request, res: Response) {
  try {
    res.status(200).send('Index Controller');
  } catch (error) {
    console.error(error);
    res.status(500).send('Internal Server Error');
  }
}