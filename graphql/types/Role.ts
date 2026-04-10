import prisma from "@/lib/prisma";
import { builder } from "../builder";

builder.prismaObject("Role", {
  name: "Role",
  fields: (t) => ({
    id: t.exposeID("id"),
    name: t.exposeString("name"),
  }),
});

builder.queryType({
  fields: (t) => ({
    roles: t.prismaField({
      type: ["Role"],
      resolve: async (query) => {
        const roles = await prisma.role.findMany({ ...query });
        return roles;
      },
    }),
  }),
});
