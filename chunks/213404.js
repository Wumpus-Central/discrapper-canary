var a = s(477900),
    t = s(582128),
    l = s(503698),
    c = s.n(l),
    n = s(855986),
    o = s(573435),
    r = s(696451),
    u = s(486020),
    d = s(392054),
    h = s(125805),
    p = s(532406);
s.d(
    i,
    {},
    {
        A: function (e) {
            let {
                    section: i,
                    channel: { guild_id: s },
                    isSelected: l,
                    width: b,
                    height: k,
                    className: A,
                    selectable: C = !1,
                    isSquircle: I,
                    onFocus: m,
                    onBlur: g,
                    onMouseOver: w,
                    onMouseLeave: N,
                    ...v
                } = e,
                [y, x] = t.useState(!1),
                E = t.useCallback(() => {
                    (x(!0), m?.());
                }, [m]),
                L = t.useCallback(() => {
                    (x(!1), g?.());
                }, [g]),
                f = t.useCallback(() => {
                    (x(!0), w?.());
                }, [w]),
                j = t.useCallback(() => {
                    (x(!1), N?.());
                }, [N]),
                _ = (0, n.bG)([r.Ay], () =>
                    i.application?.bot?.id != null ? r.Ay.getMember(s, i.application?.bot?.id) : null,
                ),
                F = t.useMemo(
                    () =>
                        i.type === d.Hf.APPLICATION
                            ? u.Ay.getApplicationIconURL({
                                  id: i.id,
                                  icon: i.icon,
                                  bot: i.application?.bot,
                                  botIconFirst: !0,
                                  guildMember: _,
                                  size: b,
                              })
                            : p,
                    [i, b, _],
                );
            return (0, a.jsx)("div", {
                ...v,
                className: c()(h.iE, A, { [h.rb]: C, [h.wH]: C && l }),
                onFocus: E,
                onBlur: L,
                onMouseOver: f,
                onMouseLeave: j,
                children: (0, a.jsx)(o.Ay, {
                    className: h.dK,
                    mask: I || (C && (l || y)) ? o.hW.SQUIRCLE : o.hW.AVATAR_DEFAULT,
                    width: b,
                    height: k,
                    children: (0, a.jsx)("img", { alt: "", className: h.Kk, style: { width: b, height: k }, src: F }),
                }),
            });
        },
    },
);
