n.d(t, { A: () => m });
var i = n(477900),
    l = n(192308),
    s = n(993304),
    r = n(309010),
    a = n(85506),
    o = n(580583),
    d = n(674008),
    c = n(73153),
    u = n(673383);
async function m(e) {
    let t = await (async function (e) {
        let t = o.A.getInvite(e);
        if (t?.state !== u.Zb.RESOLVED || o.A.isJoinFlowPending(e)) return "noop";
        if (s.A.getConfig(t.application.id).characterMode !== u.Wy.MULTI) return "eligible";
        let n = r.Ay.getChannelId();
        if (
            (await (async function (e, t) {
                c.h.dispatch({ type: "GAME_ORGANIZATION_JOIN_FLOW_PENDING", code: e, pending: !0 });
                try {
                    return await t();
                } finally {
                    c.h.dispatch({ type: "GAME_ORGANIZATION_JOIN_FLOW_PENDING", code: e, pending: !1 });
                }
            })(e, () => d.P.fetchMany([e])),
            r.Ay.getChannelId() !== n)
        )
            return "noop";
        let i = a.A.getCharacters(e);
        return null == i ? u.ru.ERROR : 0 === i.length ? u.ru.NO_CHARACTERS : "eligible";
    })(e);
    if ("noop" !== t) {
        if ("eligible" !== t) {
            let s;
            return void ((s = t === u.ru.NO_CHARACTERS ? u.HU.NO_CHARACTERS_AVAILABLE : u.HU.ERROR),
            (0, l.mM)(
                async () => {
                    let { default: l } = await Promise.all([n.e(721080), n.e(358082)]).then(n.bind(n, 122393));
                    return (n) => (0, i.jsx)(l, { code: e, reason: t, impressionStep: s, ...n });
                },
                { modalKey: u.s5 },
            ));
        }
        (0, l.mM)(
            async () => {
                let { default: t } = await Promise.all([
                    n.e(795038),
                    n.e(82721),
                    n.e(376146),
                    n.e(540085),
                    n.e(366154),
                    n.e(721080),
                    n.e(123657),
                ]).then(n.bind(n, 743088));
                return (n) => (0, i.jsx)(t, { code: e, ...n });
            },
            { modalKey: u.Q_ },
        );
    }
}
