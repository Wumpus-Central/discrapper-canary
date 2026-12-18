var n = i(582128),
    l = i(855986),
    u = i(554146),
    a = i(543862),
    c = i(263775),
    d = i(645619),
    o = i(786173),
    r = i(568065),
    s = i(49999);
let A = u.M.GUILD_POWERUP_NEW_PERK_AVAILABLE_BADGE;
function _(t) {
    let e = (0, l.bG)([d.A], () => d.A.getStateForGuild(t)),
        i = (0, o.A)(t, e ?? void 0);
    return i >= r.QS.GUILD_THEME ? i : 0;
}
i.d(
    e,
    {},
    {
        A: function (t) {
            let e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                i = _(t),
                [l, u] = (0, c.RF)(i > 0 && !e ? A : null, i),
                a = l === A,
                d = n.useCallback(
                    function () {
                        let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : s.i.TAKE_ACTION;
                        a && u(t);
                    },
                    [a, u],
                );
            return { showNewBadgeOnRow: a, dismissNewBadgeIfShown: d };
        },
        m: function (t) {
            let e = _(t);
            n.useEffect(() => {
                e > 0 && (0, a.$l)(A, e, { dismissAction: s.i.AUTO_DISMISS, guildId: t });
            }, [e, t]);
        },
    },
);
