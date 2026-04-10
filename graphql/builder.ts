import SchemaBuilder from "@pothos/core";
import prisma from "../lib/prisma";
import PrismaPlugin from "@pothos/plugin-prisma";

import type PrismaTypes from "../lib/pothos-prisma-types";
import { getDatamodel } from "../lib/pothos-prisma-types";

export const builder = new SchemaBuilder<{
  PrismaTypes: PrismaTypes;
}>({
  plugins: [PrismaPlugin],
  prisma: {
    client: prisma,
    dmmf: getDatamodel(),
  },
});
