var r = n(708146),
    i = n(752266);
class a extends Error {
    name = "NextActionInstructionsMissing";
    constructor() {
        super("Stripe next action context has no client secret or instructions url");
    }
}
class l extends Error {
    name = "NextActionClientSecretMissing";
    constructor() {
        super("Stripe next action context has no client secret");
    }
}
class o extends Error {
    name = "StripeNextActionFailed";
    constructor(e) {
        super(`Stripe next action failed: ${e}`);
    }
}
async function s(e, t) {
    let { client_secret: n, instructions_url: r } = e;
    if (null == n)
        return void (function (e) {
            if (null == e) throw new a();
            window.open(e);
        })(r);
    let l = await (0, i.h)(t),
        { error: s } = await l.handleNextAction({ clientSecret: n });
    if (null != s) throw new o(s.message);
}
n.d(
    t,
    {},
    {
        A: async function (e, t) {
            try {
                if (null == e.client_secret) throw new l();
                await s(e, t);
            } catch (e) {
                r.r.report({ site: "order_signing_reopen_next_action" }, e);
            }
        },
        Z: s,
    },
);
