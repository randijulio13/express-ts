import prisma from "@/libs/prisma";
import cron from "node-cron";

const startCron = () => {
  console.log("Starting cron schedulers...");

  //   cron.schedule("* * * * *", async () => {
  //     const user = await prisma.user.findFirst({
  //       where: {
  //         emailVerifiedAt: null,
  //       },
  //     });

  //     console.log(user);
  //   });
};

startCron();
