import { aws, provider, utils } from "../../config";
import { SubnetConfig, Subnets } from "./types"

export const vpc = new aws.ec2.Vpc("main-vpc", utils.vpc, { provider });

export const igw = new aws.ec2.InternetGateway("igw", {
    vpcId: vpc.id,
    tags: { Name: "main-igw" }
}, { provider });

export const publicSubnets = utils.subnets.apply((subnets: Subnets) =>
    subnets.public.map((subnet: SubnetConfig) =>
        new aws.ec2.Subnet(subnet.name, {
            vpcId: vpc.id,
            cidrBlock: subnet.cidrBlock,
            availabilityZone: subnet.az,
            mapPublicIpOnLaunch: true,
            tags: { Name: subnet.name },
        }, { provider })
    )
);

export const publicRouteTable = new aws.ec2.RouteTable("public-rt", {
    vpcId: vpc.id,
    routes: [{
        cidrBlock: utils.routeTables.public.routes[0].cidrBlock,
        gatewayId: igw.id,
    }],
    tags: utils.routeTables.public.tags,
}, { provider });

publicSubnets.apply(subnets => {
    subnets.forEach((subnet, index) => {
        new aws.ec2.RouteTableAssociation(`public-rt-assoc-${index + 1}`, {
            subnetId: subnet.id,
            routeTableId: publicRouteTable.id
        }, { provider });
    });
});
