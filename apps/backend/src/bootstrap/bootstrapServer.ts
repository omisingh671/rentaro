import { app } from "@/app.js";
import { env } from "@/config/env.js";

export function bootstrapServer() {
  app.listen(env.PORT, () => {
    console.log(`Server running on port ${env.PORT}`);
  });
}
