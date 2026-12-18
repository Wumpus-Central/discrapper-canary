(r.d(t, { c: () => c, O: () => l }), r(321073));
var n = r(710834),
    a = r(896168),
    i = r(270297);
function o(e, t) {
    return "title" === t ? (0, n.Zn)(e.titleSource) : "status" === t ? (0, n.nZ)(e.statusSource) : 0;
}
function l(e) {
    return e.presentationTooltip ?? e.title ?? `${e.repo} #${e.number}`;
}
let s = [];
class c {
    observations;
    groups = new Map();
    titles = {};
    identities = new WeakMap();
    normalizedTitles = new WeakMap();
    prepared = new WeakMap();
    identity(e) {
        let t = this.identities.get(e);
        return (
            null == t &&
                ((t = {
                    observationKey: `${e.owner.toLowerCase()}/${e.repo.toLowerCase()}#${e.number}`,
                    cacheKey: (0, a.vU)(e.url),
                }),
                this.identities.set(e, t)),
            t
        );
    }
    cachedTitle(e) {
        if (null == e) return;
        let t = this.normalizedTitles.get(e);
        if (t?.source === e.title) return t.title;
        let r = (0, n.rL)(e.title);
        return (this.normalizedTitles.set(e, { source: e.title, title: r }), r);
    }
    updateSources(e, t) {
        if (((this.titles = t), e === this.observations)) return;
        let r = new Map();
        for (let t of e) {
            let e = this.identity(t).observationKey,
                n = r.get(e);
            (null == n && ((n = []), r.set(e, n)), n.push(t));
        }
        for (let [e, t] of r) {
            let n = this.groups.get(e);
            null != n &&
                (function (e, t) {
                    return null != t && e.length === t.length && e.every((e, r) => e === t[r]);
                })(t, n) &&
                r.set(e, n);
        }
        ((this.observations = e), (this.groups = r));
    }
    prepare(e, t) {
        var r;
        let a,
            l = this.identity(e),
            c = this.groups.get(l.observationKey) ?? s,
            d = null == l.cacheKey ? void 0 : this.titles[l.cacheKey],
            u = this.prepared.get(e);
        null == u && ((u = { primary: void 0, references: new WeakMap() }), this.prepared.set(e, u));
        let p = null == t ? u.primary : u.references.get(t);
        if (p?.observations === c && (!p.needsCachedTitle || p.cachedTitle === d?.title)) return !1;
        let _ = (function (e, t) {
                let r = t.filter((t) => {
                    let { owner: r, repo: n, number: a } = t;
                    return (
                        r.toLowerCase() === e.owner.toLowerCase() &&
                        n.toLowerCase() === e.repo.toLowerCase() &&
                        a === e.number
                    );
                });
                function a(e) {
                    return [...r].sort((t, r) => {
                        let n = o(r, e) - o(t, e),
                            a = 0 !== n ? n : (0, i.tc)(r, e) - (0, i.tc)(t, e);
                        return 0 !== a ? a : r.updatedAt - t.updatedAt;
                    });
                }
                let l = a("status").find((e) => {
                        let { state: t, status: r } = e;
                        return "unknown" !== t || null != r;
                    }),
                    s = a("title").find((e) => {
                        let { title: t } = e;
                        return null != (0, n.rL)(t ?? "");
                    }),
                    c = (0, n.rL)(e.title ?? ""),
                    d =
                        null != c &&
                        ("pr_card" === e.titleSource ||
                            "cache" === e.titleSource ||
                            (0, n.Zn)(e.titleSource) > (0, n.Zn)(s?.titleSource)),
                    u = l?.state,
                    p = l?.status ?? ("unknown" === u ? void 0 : u);
                return {
                    ...e,
                    diffstat:
                        e.diffstat ??
                        a("status").find((e) => {
                            let { diffstat: t } = e;
                            return null != t;
                        })?.diffstat,
                    title: d ? c : (s?.title ?? c),
                    titleSource: d ? e.titleSource : (s?.titleSource ?? e.titleSource),
                    branch:
                        a("branch")
                            .map((e) => {
                                let { branch: t } = e;
                                return null == t ? void 0 : (0, n.K8)(t);
                            })
                            .find((e) => null != e) ?? (null == e.branch ? void 0 : (0, n.K8)(e.branch)),
                    status: p ?? e.status,
                    state: "unknown" === u ? e.state : (u ?? e.state),
                };
            })(e, c),
            h = null == (0, n.rL)(_.title ?? "");
        if (h) {
            let e = this.cachedTitle(d);
            null != e && (_ = { ..._, title: e, titleSource: "cache" });
        }
        let m = {
                ..._,
                presentationTooltip:
                    ((r = _), null != (a = (0, n.rL)(r.title ?? "")) && "" !== a ? a : `${r.repo} #${r.number}`),
                presentationReferenceTitle:
                    (0, n.rL)(_.title ?? "") ?? (0, n.rL)(t?.title ?? "") ?? (0, n.rL)(t?.context?.embedTitle ?? ""),
            },
            g = { observations: c, cachedTitle: d?.title, needsCachedTitle: h, details: m };
        return (null == t ? (u.primary = g) : u.references.set(t, g), !0);
    }
    get(e, t) {
        let r = this.prepared.get(e);
        return null == t ? r?.primary?.details : r?.references.get(t)?.details;
    }
}
