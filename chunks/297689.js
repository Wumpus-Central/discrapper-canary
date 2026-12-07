var r = n(477900);
n(582128);
var i = n(647364),
    a = n(980807),
    l = n(51340),
    s = n(559106),
    u = n(834730),
    o = n(847374),
    c = n(556995);
n.d(
    t,
    { nD: () => i.EN },
    {
        $m: function (e) {
            let { children: t, ...n } = e,
                { isDisabled: i } = (0, a.CC)(l.k, "trigger");
            return (0, r.jsx)(s.vN, {
                children: (0, r.jsx)(l.$, {
                    slot: "trigger",
                    className: c.hZ,
                    children: (0, r.jsxs)(u.E, {
                        ...n,
                        className: c.aQ,
                        children: [
                            t,
                            !i &&
                                (0, r.jsx)(o.ChevronSmallDownIcon, {
                                    size: "xs",
                                    color: "currentColor",
                                    className: c.ai,
                                }),
                        ],
                    }),
                }),
            });
        },
        vr: function (e) {
            let { children: t } = e;
            return (0, r.jsx)(i.kS, { className: c.nd, children: t });
        },
    },
);
