var n = r(708146),
    i = r(752266);
class a extends Error {
    name = "NextActionInstructionsMissing";
    constructor() {
        super("Stripe next action context has no client secret or instructions url");
    }
}
class o extends Error {
    name = "NextActionClientSecretMissing";
    constructor() {
        super("Stripe next action context has no client secret");
    }
}
class l extends Error {
    name = "StripeNextActionFailed";
    constructor(e) {
        super(`Stripe next action failed: ${e}`);
    }
}
async function s(e, t) {
    let { client_secret: r, instructions_url: n } = e;
    if (null == r)
        return void (function (e) {
            if (null == e) throw new a();
            window.open(e);
        })(n);
    let o = await (0, i.h)(t),
        { error: s } = await o.handleNextAction({ clientSecret: r });
    if (null != s) throw new l(s.message);
}
r.d(
    t,
    {},
    {
        A: async function (e, t) {
            try {
                if (null == e.client_secret) throw new o();
                await s(e, t);
            } catch (e) {
                n.r.report({ site: "order_signing_reopen_next_action" }, e);
            }
        },
        Z: s,
    },
);
