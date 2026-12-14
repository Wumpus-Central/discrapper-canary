var a = s(477900),
    i = s(582128),
    n = s(59652),
    l = s(28863),
    r = s(289873),
    o = s(32880),
    u = s(129230),
    h = s(652215),
    d = s(146587);
s.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    href: t,
                    className: s,
                    iconClassName: c,
                    rel: m,
                    target: p,
                    mimeType: f,
                    fileName: g,
                    focusProps: y,
                    onDownload: v,
                    onClick: S,
                    ...C
                } = e,
                T = i.useMemo(() => n.V.getDefaultLinkInterceptor(t), [t]),
                [A, x] = i.useState(!1),
                b = i.useCallback(
                    async (e) => {
                        if (A) return void e.preventDefault();
                        (u.default.track(h.HAw.MEDIA_DOWNLOAD_BUTTON_TAPPED, {
                            attachment_type: f?.[0],
                            attachment_subtype: f?.[1],
                        }),
                            S?.());
                        let t = v?.();
                        if (null == t) return void T?.(e);
                        (e.preventDefault(), x(!0));
                        try {
                            await t;
                        } finally {
                            x(!1);
                        }
                    },
                    [T, f, S, v, A],
                );
            return null != g
                ? (0, a.jsx)(l.Anchor, {
                      href: t,
                      onClick: b,
                      target: p,
                      rel: m,
                      className: s,
                      focusProps: y,
                      ...C,
                      children: g,
                  })
                : (0, a.jsx)(l.Anchor, {
                      href: t,
                      onClick: b,
                      target: p,
                      rel: m,
                      className: s,
                      "aria-label": d.intl.string(d.t["1WjMbC"]),
                      focusProps: y,
                      ...C,
                      children: A
                          ? (0, a.jsx)(r.y, { type: r.t.PULSING_ELLIPSIS, className: c })
                          : (0, a.jsx)(o.DownloadIcon, { size: "md", color: "currentColor", className: c }),
                  });
        },
    },
);
