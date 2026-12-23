t.d(n, { A: () => g });
var l = t(582128),
    i = t(260498),
    a = t(426035),
    r = t(722701),
    u = t(811587),
    s = t(984782),
    o = t(477900),
    d = t(192308);
let c = "conjure-publish";
var p = t(204857),
    f = t(738604);
async function m(e, n, t) {
    try {
        await (0, f.FZ)(e, n, t);
    } catch (n) {
        console.error("[conjure] publish action failed", e, n);
    }
}
function g(e, n, g) {
    let h = l.useContext(f.bI),
        v = g ?? h;
    return l.useCallback(
        (l) => {
            null == e ||
                null == n ||
                null == v ||
                n.disabled ||
                (async function (e, n, l) {
                    if ((0, p.wC)(e)) return;
                    let g = { projectId: e, publishOptions: l, entryPoint: n };
                    if (!0 === l.busy || (0, f.t8)(e) || (0, f.zZ)(e)) return void m(e, n, l);
                    let h = i.Ay.getProject(e),
                        v = r.A.getPublishStatus(e);
                    if (null == h || null == v || !0 === v.safetyHold) return void m(e, n, l);
                    if ("nothing_built" !== v.publishState) {
                        if (
                            !(0, u.lE)(v.publishState) ||
                            (0, s.Qg)(h.install_scope, v, (0, a.AS)(h, h.guild_id ?? null))
                        ) {
                            let e, n;
                            return void ((e = (0, d.lx)()),
                            (n = { current: !1 }),
                            (0, d.mM)(
                                async () => {
                                    let { default: e } = await Promise.all([
                                        t.e(782963),
                                        t.e(376500),
                                        t.e(41250),
                                        t.e(460773),
                                        t.e(208018),
                                        t.e(134504),
                                        t.e(788064),
                                        t.e(459506),
                                        t.e(518671),
                                        t.e(991335),
                                        t.e(892604),
                                        t.e(801342),
                                        t.e(389876),
                                        t.e(888010),
                                    ]).then(t.bind(t, 227153));
                                    return (t) => (0, o.jsx)(e, { ...t, ...g, savingRef: n });
                                },
                                {
                                    modalKey: c,
                                    contextKey: e,
                                    onCloseRequest: () => {
                                        n.current || (0, d.Oo)(c, e);
                                    },
                                },
                            ));
                        }
                        "not_listed" === (await Promise.resolve("not_listed")) && (await (0, p.rJ)(g));
                    }
                })(e, l, v);
        },
        [e, n, v],
    );
}
