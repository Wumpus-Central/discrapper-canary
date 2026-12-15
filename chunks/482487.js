var n = l(582128),
    u = l(855986),
    r = l(554146),
    i = l(543862),
    A = l(263775),
    o = l(645619),
    s = l(786173),
    E = l(568065),
    _ = l(49999);
let a = r.M.GUILD_POWERUP_NEW_PERK_AVAILABLE_BADGE;
function d(e) {
    let t = (0, u.bG)([o.A], () => o.A.getStateForGuild(e)),
        l = (0, s.A)(e, t ?? void 0);
    return l >= E.QS.GUILD_THEME ? l : 0;
}
l.d(
    t,
    {},
    {
        A: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                l = d(e),
                [u, r] = (0, A.RF)(l > 0 && !t ? a : null, l),
                i = u === a,
                o = n.useCallback(
                    function () {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : _.i.TAKE_ACTION;
                        i && r(e);
                    },
                    [i, r],
                );
            return { showNewBadgeOnRow: i, dismissNewBadgeIfShown: o };
        },
        m: function (e) {
            let t = d(e);
            n.useEffect(() => {
                t > 0 && (0, i.$l)(a, t, { dismissAction: _.i.AUTO_DISMISS, guildId: e });
            }, [t, e]);
        },
    },
);
