n(321073);
var i = n(749884),
    r = n(976860),
    a = n(345942),
    s = n(114129),
    l = n(442325),
    o = n(858760),
    d = n(487688),
    c = n(967198),
    u = n(711014),
    _ = n(652215);
let E = {
    binds: (() => {
        let e = [];
        for (let t = 1; t < 10; t++) e.push(`mod+${t}`);
        return e;
    })(),
    comboKeysBindGlobal: !0,
    action(e, t) {
        let n,
            E = parseInt(t.split("+")[1], 10);
        if ((0 === E && (E = 10), (0, o.Z6)("jumpToGuild"))) {
            let e = l.A.getTabs();
            if (e.length > 1 || e[0]?.pinned === !0) {
                let t = 9 === E ? e[e.length - 1] : e[E - 1];
                return (null == t || (0, d.w)() || (0, s.ZD)(t.id, "keyboard_number"), !1);
            }
        }
        if (
            !isNaN(E) &&
            0 !== E &&
            null !=
                (n =
                    1 === E
                        ? _.ME
                        : (0, i.J)()
                          ? 2 === E
                              ? _.YYv
                              : u.Ay.getFlattenedGuildIds()[E - 3]
                          : u.Ay.getFlattenedGuildIds()[E - 2])
        )
            return (n === _.ME && null == c.A.getGuildId() ? (0, r.pX)(_.BVt.CHANNEL(n)) : (0, a.u)(n), !1);
    },
};
n.d(t, {}, { J: E });
