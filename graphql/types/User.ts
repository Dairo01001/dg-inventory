import prisma from "@/lib/prisma";
import { builder } from "../builder";

builder.prismaObject("User", {
  name: "User",
  fields: (t) => ({
    id: t.exposeID("id"),
    email: t.exposeString("email"),
    image: t.exposeString("image", { nullable: true }),
    role: t.relation("role"),
    roleId: t.exposeInt("roleId"),
  }),
});

builder.queryType({
  fields: (t) => ({
    user: t.prismaField({
      type: "User",
      args: {
        id: t.arg.id({ required: true }),
      },
      resolve: async (query, root, args) => {
        const user = await prisma.user.findUnique({
          ...query,
          where: { id: Number(args.id) },
        });
        return user;
      },
    }),
    users: t.prismaField({
      type: ["User"],
      resolve: async (query) => {
        const users = await prisma.user.findMany({ ...query });
        return users;
      },
    }),
  }),
});
