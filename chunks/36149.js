var i = n(582128),
    r = n(909504),
    a = n(855986),
    s = n(155718),
    l = n(475743);
n(454409);
var o = n(207560),
    d = n(46653),
    c = n(287809),
    u = n(171576);
(n(787301), n(96358));
var _ = n(40449),
    E = n(204925),
    f = n(995608),
    A = n(146587);
let h = new Set([u.q1.STAGE_CHANNEL_AGE_VERIFICATION_PROMPT, u.q1.START_STAGE_PROMPT, u.q1.STAGE_CHANNEL_RAISE_HAND]),
    I = new Set([
        E.w_.NSFW_SERVER,
        E.w_.NSFW_SERVER_INVITE,
        E.w_.NSFW_SERVER_INVITE_EMBED,
        E.w_.LARGE_GUILD,
        E.w_.JOIN_LARGE_GUILD_UNDERAGE,
        E.w_.ACCESS_LARGE_GUILD_UNDERAGE,
    ]);
function p(e) {
    return e === s.Tk.VERIFIED_TEEN || e === s.Tk.INFERRED_TEEN;
}
function m(e) {
    return e === s.Tk.VERIFIED_ADULT || e === s.Tk.INFERRED_ADULT;
}
function g() {
    return m(c.default.getCurrentUser()?.ageVerificationStatus);
}
function T() {
    let e = (0, a.bG)([c.default], () => c.default.getCurrentUser());
    return m(e?.ageVerificationStatus);
}
function S() {
    let e = (0, a.bG)([c.default], () => c.default.getCurrentUser());
    return e?.ageVerificationStatus !== s.Tk.UNVERIFIED && e?.ageVerificationStatus !== s.Tk.CLIENT_ONLY_PENDING;
}
n.d(
    t,
    {},
    {
        $8: g,
        Lb: m,
        NI: function () {
            return p(c.default.getCurrentUser()?.ageVerificationStatus);
        },
        Nl: function (e) {
            let t = S(),
                n = T(),
                r = (0, a.bG)(
                    [c.default],
                    () => c.default.getCurrentUser()?.ageVerificationStatus === s.Tk.CLIENT_ONLY_PENDING,
                ),
                l = i.useRef(r ? null : { isAgeVerified: t, isVerifiedAdult: n }),
                o = i.useRef(e);
            (i.useEffect(() => {
                o.current = e;
            }, [e]),
                i.useEffect(() => {
                    if (r) return;
                    let e = l.current;
                    ((l.current = { isAgeVerified: t, isVerifiedAdult: n }),
                        (null == e || t !== e.isAgeVerified || n !== e.isVerifiedAdult) && o.current());
                }, [r, t, n]));
        },
        Q9: function () {
            let e = c.default.getCurrentUser();
            return (
                e?.ageVerificationStatus !== s.Tk.UNVERIFIED && e?.ageVerificationStatus !== s.Tk.CLIENT_ONLY_PENDING
            );
        },
        ST: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return h.has(e)
                ? A.intl.string(A.t.lSWVTM)
                : t
                  ? A.intl.string(f.default["/kgWIg"])
                  : A.intl.string(A.t.xYXsr6);
        },
        Sr: function (e) {
            return null != e && _.zn.has(e);
        },
        Y2: function () {
            let e = (0, a.bG)([c.default], () => {
                var e;
                return (
                    (e = c.default.getCurrentUser()?.ageVerificationStatus) === s.Tk.INFERRED_ADULT ||
                    e === s.Tk.INFERRED_TEEN
                );
            });
            return (0, o.aX)(r.t.REACTIVE_CHECK) && e;
        },
        b8: S,
        dZ: function (e) {
            let t = (0, a.bG)([c.default], () => c.default.getCurrentUser()?.ageVerificationStatus),
                n = (0, l.Ay)(t),
                r = (0, a.bG)([d.default], () => null != d.default.getSuspendedUserToken()),
                s = (0, a.bG)([d.default], () => d.default.isAuthenticated()),
                o = null != n && null != t && n !== t,
                u = !r && !s;
            i.useEffect(() => {
                (o || u) && e();
            }, [e, o, u]);
        },
        lU: function (e) {
            return I.has(e);
        },
        mK: function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                i = arguments.length > 3 ? arguments[3] : void 0,
                r = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            return h.has(e)
                ? A.intl.string(A.t["S/xS/w"])
                : n
                  ? A.intl.string(f.default.h7qzoa)
                  : r && null != t && null != i
                    ? A.intl.format(f.default["+Ft5ch"], { handleOnHelpUrlHook: t, handleOnTrustedProvidersHook: i })
                    : r && null != t
                      ? A.intl.format(f.default["22HSSI"], { handleOnHelpUrlHook: t })
                      : null != t
                        ? A.intl.format(f.default.RpMIT0, { handleOnHelpUrlHook: t })
                        : A.intl.string(A.t.HxS3oQ);
        },
        n2: function () {
            return !T();
        },
        u5: function () {
            return !g();
        },
        uE: T,
        yM: function () {
            return (0, a.bG)([c.default], () => p(c.default.getCurrentUser()?.ageVerificationStatus));
        },
    },
);
