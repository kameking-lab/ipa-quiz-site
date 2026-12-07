import "server-only";
import { after } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { appleRootCertificates } from "./apple-root-ca";
import { appStoreNotificationHandler } from "./handler";
import { sendAppStoreMail } from "./mail";
import { PostgresAppStoreNotificationStore } from "./store";
import { AppStoreNotificationVerifier } from "./verify";

let verifier: AppStoreNotificationVerifier | undefined;

/** Production wiring: embedded Apple Root CA - G3, Neon via Prisma, Gmail notice after the response. */
export function appStoreNotificationRuntime() {
  verifier ??= new AppStoreNotificationVerifier(appleRootCertificates());
  return appStoreNotificationHandler({
    verifier,
    store: () => {
      if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL missing");
      return new PostgresAppStoreNotificationStore({ query: (sql, values) => prisma.$queryRawUnsafe(sql, ...values) });
    },
    defer: task => after(task),
    notify: row => sendAppStoreMail(row),
  });
}
