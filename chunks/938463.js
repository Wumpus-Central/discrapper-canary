var i = n(435558),
    r = n.n(i),
    a = n(46653),
    s = n(986238),
    l = n(652215),
    o = n(146587);
n.d(
    t,
    {},
    {
        A: function (e, t, n) {
            if (null == e || null == t) return { valid: !1, reason: o.intl.string(o.t.d34xi4) };
            let { releaseChannel: i, expiresAt: d, validForUserIds: c, allowedVersions: u, targetBuildOverride: _ } = e,
                E = Object.keys(_);
            if (0 === r().intersection(E, t).length)
                return {
                    valid: !1,
                    reason: o.intl.formatToPlainString(o.t.wySUzv, {
                        requestedTargets: E.map((e) => s.v_[e] ?? "unknown").join(", "),
                    }),
                };
            if (null != i && i !== window.GLOBAL_ENV.RELEASE_CHANNEL) {
                let e = i === l.BIo.PTB ? i.toUpperCase() : `${i.charAt(0).toUpperCase()}${i.slice(1)}`;
                return { valid: !1, reason: o.intl.formatToPlainString(o.t.GOEF0C, { releaseChannel: e }) };
            }
            if (null != u) {
                let e = !1;
                if (null == n) e = !1;
                else if (u.includes(n)) e = !0;
                else {
                    let [t] = n.split(".");
                    for (let n of u) {
                        let [i, r] = n.split(".");
                        if ("*" === r && t === i) {
                            e = !0;
                            break;
                        }
                    }
                }
                if (!e)
                    return {
                        valid: !1,
                        reason: o.intl.formatToPlainString(o.t.GOEF0C, { releaseChannel: u.join(", ") }),
                    };
            }
            let f = null != d ? new Date(d).getTime() : null;
            return null != f && f < Date.now()
                ? { valid: !1, reason: o.intl.string(o.t["8eRE6S"]) }
                : c.length > 0 && !c.includes(a.default.getId())
                  ? { valid: !1, reason: o.intl.string(o.t.qZgV0a) }
                  : { valid: !0 };
        },
    },
);
