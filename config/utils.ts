import * as aws from "@pulumi/aws";
import * as pulumi from "@pulumi/pulumi";
import { userDataScript } from "./userData"

import * as env from "./env";

const AWS_REGION = env.AWS_REGION;
const ENVIRONMENT = env.ENVIRONMENT;
const AWS_ACCESS_KEY_ID = env.AWS_ACCESS_KEY_ID;
const AWS_SECRET_ACCESS_KEY = env.AWS_SECRET_ACCESS_KEY;
const HOME = env.HOME;

import { provider } from "./provider";

const zones = aws.getAvailabilityZones({ state: "available" }, { provider });
console.log(zones)

export const utils = {
    AWS_REGION,
    ENVIRONMENT,
    AWS_ACCESS_KEY_ID,
    AWS_SECRET_ACCESS_KEY,
    vpc: {
        cidrBlock: "10.0.0.0/16",
        enableDnsSupport: true,
        enableDnsHostnames: true,
        tags: { Name: "main-vpc" },
    },
    subnets: pulumi.output(zones).apply((z: any) => ({
        public: [
            { cidrBlock: "10.0.1.0/24", az: z.names[0], name: "public-subnet-1" },
            { cidrBlock: "10.0.2.0/24", az: z.names[1], name: "public-subnet-2" },
            { cidrBlock: "10.0.3.0/24", az: z.names[0], name: "public-subnet-3" },
            { cidrBlock: "10.0.4.0/24", az: z.names[1], name: "public-subnet-4" },
        ],
    })),

    routeTables: {
        public: {
            routes: [{ cidrBlock: "0.0.0.0/0" }],
            tags: { Name: "public-rt" },
        },
    },
    sshKey: {
        name: `${ENVIRONMENT}-EC2SandBox`,
        path: HOME,
    },
    ec2: {
        securityGroup: {
            name: `${ENVIRONMENT}-ec2-sg-EC2SandBox`,
            inboundPorts: [22, 80, 443],
        },
        name: `${ENVIRONMENT}-ec2-EC2SandBox`,
        amiId: "ami-0e35ddab05955cf57",
        instanceType: "t2.medium",
        userData: userDataScript,
    }
};
