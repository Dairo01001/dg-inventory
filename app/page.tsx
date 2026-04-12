import { query } from "@/lib/ApolloClient";
import { gql } from "@apollo/client";
import Image from "next/image";

const GET_USERS = gql`
  query GET_USERS {
    users {
      email
      id
    }
  }
`;

export default async function Home() {
  const { data } = await query<>({
    query: GET_USERS,
  });

  return (
    <div>
      {data.users.map((user) => (
        <div key={user.id}>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}
