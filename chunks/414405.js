var i = n(855986),
    l = n(616356),
    r = n(24898),
    s = n(532624),
    a = n(350535),
    o = n(419490),
    u = n(572164),
    d = n(652215),
    c = n(977715),
    h = n(146587);
n.d(
    t,
    {},
    {
        A: function () {
            let { isActivity: e = !1 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                t = (0, u.E)(),
                n = (0, i.bG)([o.Ay], () => o.Ay.getLastClipsError()),
                g = (0, i.bG)(
                    [r.Ay, l.A],
                    () => r.Ay.hasClipsSource() || l.A.getCurrentUserActiveStream()?.state === d.XYD.ACTIVE,
                ),
                f = (0, i.bG)([s.Ay], () => s.Ay.getKeybindForAction(d.hCu.SAVE_CLIP));
            return {
                tooltip:
                    null != n
                        ? n
                        : t && !g
                          ? h.intl.string(e ? c.default.fbbIpP : c.default["+QNUov"])
                          : t
                            ? null != f
                                ? h.intl.formatToPlainString(h.t.HIMcv1, { hotkey: a.dI(f?.shortcut, !0) })
                                : h.intl.string(h.t.s52pju)
                            : h.intl.string(c.default.Jc3hn1),
                clipsInitError: n,
                clipsEnabled: t,
                clipsSourceAttached: g,
            };
        },
    },
);
