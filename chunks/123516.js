var i = n(778858),
    r = n(648787),
    l = n(463347),
    s = n(46653),
    a = n(71393);
let o = new Map();
n.d(
    t,
    {},
    {
        A: function (e) {
            if (null != a.A.getGuild(e)) return Promise.resolve(!0);
            if ((0, r.s8)(e)) return Promise.resolve(!1);
            let t = s.default.getSessionId();
            if (!(0, l.nn)(e) || null == t) return Promise.resolve(!1);
            let n = `${t}:${e}`,
                u = o.get(n);
            return (
                null == u &&
                    ((u = (async function (e, t) {
                        try {
                            let t = await i.A.joinGuild(e, { lurker: !0, autoNavigate: !1 });
                            if (!0 === t.body.show_verification_form) return !1;
                            return (await (0, i.k)(e), !0);
                        } catch {
                            return !1;
                        } finally {
                            o.delete(t);
                        }
                    })(e, n)),
                    o.set(n, u)),
                u
            );
        },
    },
);
