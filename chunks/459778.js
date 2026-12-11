(n.d(t, { Ay: () => p, oS: () => I, T_: () => h, TC: () => A }), n(321073));
var i,
    r = n(582128),
    a = n(284009),
    s = n.n(a),
    l = (((i = {})[(i.GAME_DISABLED = 1)] = "GAME_DISABLED"), i),
    o = n(665260),
    d = n(501592),
    c = n(311043),
    u = n(980822),
    _ = n(129230),
    E = n(652215);
function A(e) {
    return o.Lt(e.gameFlags, l.GAME_DISABLED);
}
function f(e) {
    if (null == e) return ["no match"];
    let t = [];
    return (A(e) && t.push("profile disabled"), (0, d.K)(e.contentClassification) && t.push("nsfw"), t);
}
function h(e) {
    return 0 === f(e).length;
}
function I(e) {
    return h(c.A.getGame(e));
}
let p = function (e) {
    let { applicationId: t = "", gameId: n, source: i, trackEntryPointImpression: a = !0 } = e,
        l = r.useRef(!1),
        { gameId: o, gameRecord: d, isLoading: c } = (0, u.A)({ applicationId: t, gameId: n }),
        h = null != d && !A(d);
    return (
        r.useEffect(() => {
            l.current ||
                !a ||
                c ||
                null == d ||
                (s()(null != i, "Cannot track a Game Profile Entry Point Impressions without a source."),
                (function (e, t) {
                    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
                        i = arguments.length > 3 ? arguments[3] : void 0;
                    _.default.track(E.HAw.GAME_PROFILE_ENTRY_POINT_AVAILABLE, {
                        game_profile_available: e,
                        application_id: t,
                        rejection_reason: n,
                        source: i,
                    });
                })(h, d.id, f(d), i),
                (l.current = !0));
        }, [d, h, c, i, a]),
        { shouldOpenGameProfile: h, gameId: o }
    );
};
