var i = t(477900);
t(582128);
var l = t(646514),
    s = t(192308),
    r = t(81466),
    a = t(143133),
    o = t(823508),
    c = t(47868),
    u = t(146587),
    d = t(290782);
t.d(
    n,
    {},
    {
        A: function (e) {
            let { className: n, guildId: A } = e,
                h = (0, o.A)();
            return (0, i.jsx)(c.A, {
                className: n,
                icon: (0, i.jsx)(r.CalendarIcon, { size: "custom", color: "currentColor", height: 20, width: 20 }),
                color: l.A.unsafe_rawColors.BRAND_500.css,
                title: u.intl.string((0, a.dU)(u.t["60lJ0C"], d.default["w8/rnq"])),
                description: u.intl.string(u.t["EYn7/y"]),
                onClick: function () {
                    (0, s.mM)(async () => {
                        let { default: e } = await Promise.all([
                            t.e(670870),
                            t.e(884841),
                            t.e(998835),
                            t.e(468555),
                            t.e(862179),
                            t.e(191601),
                            t.e(936875),
                            t.e(401425),
                            t.e(370017),
                            t.e(730931),
                            t.e(711162),
                            t.e(948054),
                            t.e(159957),
                            t.e(728136),
                            t.e(680029),
                            t.e(119454),
                            t.e(409391),
                            t.e(810262),
                            t.e(756684),
                            t.e(908170),
                            t.e(752695),
                            t.e(449347),
                            t.e(853934),
                            t.e(402076),
                            t.e(469647),
                            t.e(670089),
                            t.e(508425),
                            t.e(454450),
                            t.e(664743),
                        ]).then(t.bind(t, 688218));
                        return (n) => (0, i.jsx)(e, { ...n, guildId: A });
                    }, h);
                },
            });
        },
    },
);
