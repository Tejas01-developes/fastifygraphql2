interface addtype {
    name: string;
    email: string;
    password: string;
}
export declare const resolve: {
    Query: {
        getusers: (_parent: any, _args: any, _ctx: any) => Promise<any[]>;
    };
    Mutation: {
        adduser: (_parent: any, args: addtype, _ctx: any) => Promise<{
            success: boolean;
            message: string;
        }>;
    };
    Subscription: {
        useradded: {
            subscribe: (_parent: any, _args: any, _ctx: any) => Promise<any>;
        };
    };
};
export {};
//# sourceMappingURL=resolver.d.ts.map