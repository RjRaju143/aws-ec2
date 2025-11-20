import * as aws from "@pulumi/aws";
import * as pulumi from "@pulumi/pulumi";

import * as env from "./env";

export const provider = new aws.Provider("awsProvider", {
    region: (env.AWS_REGION) as aws.Region,
    accessKey: env.AWS_ACCESS_KEY_ID,
    secretKey: env.AWS_SECRET_ACCESS_KEY,
});

export { aws, pulumi };
