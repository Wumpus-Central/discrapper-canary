var i = n(73153),
    r = n(439372),
    a = n(594061),
    s = n(617617),
    l = n(46653),
    o = n(260498),
    d = n(827813),
    u = n(331779),
    c = n(476169),
    _ = n(355097);
let E = !1;
async function f(e) {
    (await Promise.resolve(),
        l.default.getId() === e &&
            (function () {
                if (__OVERLAY__) return;
                let e = l.default.getId();
                if (null == e || !s.A.hasLoaded(_.oD.PRELOADED_USER_SETTINGS)) return;
                let t = (0, c.Fb)(e);
                if (0 === t.length) return;
                let { editInfo: n } = s.A.getFullState()[_.oD.PRELOADED_USER_SETTINGS];
                if (null != n.protoToSave) {
                    E = !0;
                    return;
                }
                E = !1;
                let r = t.filter(c.sk),
                    o = s.A.settings.conjure?.pinnedProjectIds ?? [],
                    d = Math.max(0, 50 - o.length);
                if (0 === r.filter((e) => !o.includes(e)).slice(0, d).length) {
                    let n = new Set(t.filter((e) => !(0, c.sk)(e) || o.includes(e)));
                    n.size > 0 && (0, c.Je)(e, n) && i.h.dispatch({ type: "CONJURE_RAIL_LEGACY_PINS_UPDATED" });
                    return;
                }
                a.wc.updateAsync(
                    "conjure",
                    (e) => {
                        let t = e.pinnedProjectIds,
                            n = Math.max(0, 50 - t.length),
                            i = r.filter((e) => !t.includes(e)).slice(0, n);
                        if (0 === i.length) return !1;
                        e.pinnedProjectIds = [...t, ...i];
                    },
                    a.Sb.INFREQUENT_USER_ACTION,
                );
            })());
}
async function A(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    (await Promise.resolve(),
        l.default.getId() !== e ||
            !d.A.isPinned(t) ||
            (n && o.Ay.getProject(t)?.install_scope === "user") ||
            (0, u.Y4)(t));
}
function h() {
    let e = l.default.getId();
    null != e && 0 !== (0, c.Fb)(e).length && f(e);
}
function I(e) {
    if (!0 === e.local || !0 === e.partial || e.settings.type !== _.oD.PRELOADED_USER_SETTINGS) return;
    let t = l.default.getId();
    if (null == t) return;
    let n = (0, c.Fb)(t);
    if (0 === n.length) return;
    let r = e.settings.proto.conjure?.pinnedProjectIds ?? [],
        a = new Set(n.filter((e) => !(0, c.sk)(e) || r.includes(e)));
    (a.size > 0 &&
        (0, c.Je)(t, a) &&
        (async function () {
            (await Promise.resolve(), i.h.dispatch({ type: "CONJURE_RAIL_LEGACY_PINS_UPDATED" }));
        })(),
        E && ((E = !1), (0, c.Fb)(t).length > 0 && f(t)));
}
function p(e) {
    let { projectId: t, forgotten: n } = e;
    if (!0 === n || !d.A.isPinned(t)) return;
    let i = l.default.getId();
    null != i && A(i, t);
}
function m(e) {
    let { project: t } = e;
    if (null == t || "user" === t.install_scope || !d.A.isPinned(t.id)) return;
    let n = l.default.getId();
    null != n && A(n, t.id, !0);
}
class g extends r.A {
    actions = {
        CONJURE_PROJECT_DELETE_SUCCESS: p,
        CONJURE_PROJECT_UPDATE: m,
        CONJURE_PROJECT_UPDATE_SUCCESS: m,
        POST_CONNECTION_OPEN: h,
        USER_SETTINGS_PROTO_UPDATE: I,
    };
}
let T = new g();
n.d(t, {}, { A: T });
