n.d(t, { Is: () => w, IS: () => v, Ay: () => p, Lj: () => A, KA: () => y });
var r = n(232922),
    i = n(611599),
    u = n(195880),
    l = n(382541),
    a = n(337232),
    s = n(418811),
    o = n(722701),
    d = n(811587),
    m = n(624048),
    c = n(258576),
    f = n(146587);
let h = new i.Vy("startConjureScopeMigration"),
    g = { added: c.default.YXmrDJ, removed: c.default.OYaecm, moved: c.default.EmQX8f },
    T = { added: c.default.QxOTur, removed: c.default.vmlwZE, moved: c.default.Ot15Gc };
function w(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
        n = f.intl.string(g[e]),
        r = t.trim();
    return "" === r
        ? n
        : `${n}

${r}`;
}
function v() {
    return 64e3 - Math.max(...Object.values(g).map((e) => f.intl.string(e).length)) - 2;
}
async function y(e, t) {
    let n = (0, u.m)();
    try {
        return (
            await (0, r.A)(() => (0, a.s)(e, t, n), {
                maxAttempts: 2,
                delayMs: () => 1500,
                beforeRetry: () => (0, l.$Y)(e),
            }),
            !0
        );
    } catch (t) {
        return (h.warn("scope migration message failed", { projectId: e, err: t }), !1);
    }
}
function A(e, t) {
    let n = (0, d.uy)(e, o.A.getPublishStatus(e.id)?.publishState) ? w(t) : f.intl.string(T[t]);
    (0, m.E8)(e.id, y(e.id, n));
}
function p(e, t) {
    ((0, s.A)(e), A(e, t));
}
