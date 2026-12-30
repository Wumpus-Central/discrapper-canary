t.d(n, { A: () => h });
var l = t(582128),
    i = t(782068),
    a = t(260498),
    r = t(426035),
    u = t(722701),
    s = t(811587),
    o = t(984782),
    d = t(477900),
    c = t(192308);
let p = "conjure-publish";
var f = t(204857),
    m = t(738604);
async function g(e, n, t) {
    try {
        await (0, m.FZ)(e, n, t);
    } catch (n) {
        console.error("[conjure] publish action failed", e, n);
    }
}
function h(e, n, h) {
    let v = l.useContext(m.bI),
        A = h ?? v;
    return l.useCallback(
        (l) => {
            null == e ||
                null == n ||
                null == A ||
                n.disabled ||
                (async function (e, n, l) {
                    if ((0, f.wC)(e)) return;
                    let h = { projectId: e, publishOptions: l, entryPoint: n };
                    if (!0 === l.busy || (0, m.t8)(e) || (0, m.zZ)(e)) return void g(e, n, l);
                    let v = a.Ay.getProject(e),
                        A = u.A.getPublishStatus(e);
                    if (null == v || null == A || !0 === A.safetyHold) return void g(e, n, l);
                    if ("nothing_built" !== A.publishState) {
                        if (
                            !(0, s.lE)(A.publishState) ||
                            (0, o.Qg)(v.install_scope, A, (0, r.AS)(v, v.guild_id ?? null)) ||
                            (0, o.Uw)(v, A, a.Ay.getIntegrationStatus(e), null != i.A.getCopy(e))
                        ) {
                            let e, n;
                            return void ((e = (0, c.lx)()),
                            (n = { current: !1 }),
                            (0, c.mM)(
                                async () => {
                                    let { default: e } = await Promise.all([
                                        t.e(782963),
                                        t.e(768573),
                                        t.e(41250),
                                        t.e(460773),
                                        t.e(208018),
                                        t.e(134504),
                                        t.e(788064),
                                        t.e(459506),
                                        t.e(518671),
                                        t.e(441532),
                                        t.e(892604),
                                        t.e(801342),
                                        t.e(885025),
                                        t.e(532584),
                                    ]).then(t.bind(t, 485659));
                                    return (t) => (0, d.jsx)(e, { ...t, ...h, savingRef: n });
                                },
                                {
                                    modalKey: p,
                                    contextKey: e,
                                    onCloseRequest: () => {
                                        n.current || (0, c.Oo)(p, e);
                                    },
                                },
                            ));
                        }
                        "not_listed" === (await Promise.resolve("not_listed")) && (await (0, f.rJ)(h));
                    }
                })(e, l, A);
        },
        [e, n, A],
    );
}
