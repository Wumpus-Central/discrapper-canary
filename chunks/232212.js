var l = n(582128),
    i = n(554146),
    r = n(826673),
    s = n(263775),
    a = n(123741),
    o = n(49999);
let u = { bypassNewUserCheck: !0 };
n.d(
    t,
    {},
    {
        $u: function () {
            for (let e of [i.M.DEFAULT_NITRO_SOUNDS_COACHMARK, i.M.DEFAULT_NITRO_SOUNDS_SUGGESTED_POPOVER])
                (0, r.Dr)(e, { dismissAction: o.i.INDIRECT_ACTION });
        },
        Ay: function (e, t) {
            let n,
                o =
                    ((n = (0, r.HX)(i.M.DEFAULT_NITRO_SOUNDS_COACHMARK, u)),
                    t &&
                        (function (e, t) {
                            switch (e) {
                                case a.XQ.PICKER_CAROUSEL:
                                    return !0;
                                case a.XQ.ACTION_BAR:
                                    return t;
                                case a.XQ.QUICK_ACCESS_TAKEOVER:
                                    return !0;
                                case a.XQ.OFF:
                                    return !1;
                            }
                        })(e, n)),
                [c, d] = (0, s.kn)(o ? [i.M.DEFAULT_NITRO_SOUNDS_CAROUSEL_PREVIEW] : [], { bypassAutoDismiss: !0 }),
                [h, f] = l.useState(!1);
            return [
                null != c && !h,
                l.useCallback(
                    (e, t) => {
                        (f(!0), d(e, t));
                    },
                    [d],
                ),
            ];
        },
        Ru: function () {
            (0, r.Dr)(i.M.DEFAULT_NITRO_SOUNDS_CAROUSEL_PREVIEW, { dismissAction: o.i.INDIRECT_ACTION });
        },
    },
);
