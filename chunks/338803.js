var r = a(554146),
    i = a(826673),
    n = a(263775),
    s = a(142617),
    c = a(49999);
let d = "guilds_bar";
a.d(
    t,
    {},
    {
        $L: function (e) {
            let t = (0, s.Pr)(e),
                [a, i] = (0, n.kn)(t ? [r.M.BUILD_A_BEAR_INTRO] : []);
            return { visible: a === r.M.BUILD_A_BEAR_INTRO, markAsDismissed: i };
        },
        G5: d,
        rX: function (e) {
            (0, i.Dr)(r.M.BUILD_A_BEAR_INTRO, { dismissAction: e === d ? c.i.TAKE_ACTION : c.i.INDIRECT_ACTION });
        },
    },
);
