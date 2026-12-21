n.d(t, { Is: () => w, IS: () => p, Ay: () => A, Lj: () => v, KA: () => y });
var r = n(232922),
    i = n(611599),
    l = n(195880),
    u = n(382541),
    a = n(337232),
    s = n(418811),
    o = n(722701),
    d = n(811587),
    c = n(624048),
    f = n(215380),
    m = n(146587);
let h = new i.Vy("startConjureScopeMigration"),
    g = { added: f.default.YXmrDJ, removed: f.default.OYaecm, moved: f.default.EmQX8f },
    T = { added: f.default.QxOTur, removed: f.default.vmlwZE, moved: f.default.Ot15Gc };
function w(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
        n = m.intl.string(g[e]),
        r = t.trim();
    return "" === r
        ? n
        : `${n}

${r}`;
}
function p() {
    return 64e3 - Math.max(...Object.values(g).map((e) => m.intl.string(e).length)) - 2;
}
async function y(e, t) {
    let n = (0, l.m)();
    try {
        return (
            await (0, r.A)(() => (0, a.s)(e, t, n), {
                maxAttempts: 2,
                delayMs: () => 1500,
                beforeRetry: () => (0, u.$Y)(e),
            }),
            !0
        );
    } catch (t) {
        return (h.warn("scope migration message failed", { projectId: e, err: t }), !1);
    }
}
function v(e, t) {
    let n = (0, d.uy)(e, o.A.getPublishStatus(e.id)?.publishState) ? w(t) : m.intl.string(T[t]);
    (0, c.E8)(e.id, y(e.id, n));
}
function A(e, t) {
    ((0, s.A)(e), v(e, t));
}
