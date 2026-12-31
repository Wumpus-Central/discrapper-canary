l.d(n, { A: () => h });
var t = l(582128),
    i = l(782068),
    a = l(260498),
    r = l(426035),
    u = l(722701),
    s = l(811587),
    o = l(984782),
    d = l(477900),
    c = l(192308);
let p = "conjure-publish";
var f = l(204857),
    m = l(738604);
async function v(e, n, l) {
    try {
        await (0, m.FZ)(e, n, l);
    } catch (n) {
        console.error("[conjure] publish action failed", e, n);
    }
}
function h(e, n, h) {
    let g = t.useContext(m.bI),
        A = h ?? g;
    return t.useCallback(
        (t) => {
            null == e ||
                null == n ||
                null == A ||
                n.disabled ||
                (async function (e, n, t) {
                    if ((0, f.wC)(e)) return;
                    let h = { projectId: e, publishOptions: t, entryPoint: n };
                    if (!0 === t.busy || (0, m.t8)(e) || (0, m.zZ)(e)) return void v(e, n, t);
                    let g = a.Ay.getProject(e),
                        A = u.A.getPublishStatus(e);
                    if (null == g || null == A || !0 === A.safetyHold) return void v(e, n, t);
                    if ("nothing_built" !== A.publishState) {
                        if (
                            !(0, s.lE)(A.publishState) ||
                            (0, o.Qg)(g.install_scope, A, (0, r.AS)(g, g.guild_id ?? null)) ||
                            (0, o.Uw)(g, A, a.Ay.getIntegrationStatus(e), null != i.A.getCopy(e))
                        ) {
                            let e, n;
                            return void ((e = (0, c.lx)()),
                            (n = { current: !1 }),
                            (0, c.mM)(
                                async () => {
                                    let { default: e } = await Promise.all([
                                        l.e(782963),
                                        l.e(768573),
                                        l.e(41250),
                                        l.e(460773),
                                        l.e(208018),
                                        l.e(134504),
                                        l.e(788064),
                                        l.e(459506),
                                        l.e(441532),
                                        l.e(518671),
                                        l.e(892604),
                                        l.e(801342),
                                        l.e(760081),
                                        l.e(854518),
                                    ]).then(l.bind(l, 254165));
                                    return (l) => (0, d.jsx)(e, { ...l, ...h, savingRef: n });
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
                })(e, t, A);
        },
        [e, n, A],
    );
}
