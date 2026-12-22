n.d(t, { A: () => p });
var i = n(477900),
    r = n(503698),
    a = n.n(r),
    s = n(855986),
    l = n(582128),
    o = n(62617);
function d(e) {
    let { alt: t, ariaLabel: n, ariaHidden: r, role: a, width: s, height: d, className: u, style: c } = e,
        _ = l.useMemo(
            () => (0, o.H)({ width: s, height: d, intrinsicWidth: 360, intrinsicHeight: 202, style: c }),
            [s, d, c],
        );
    return (0, i.jsx)("img", {
        style: _,
        src: "https://cdn.discordapp.com/assets/content/7f91e02f291cb7fc2672f07bee633c6d72c06a898cd751e57448b3609e91fa8c.svg",
        className: (0, o.Z)(u),
        alt: t,
        "aria-label": n,
        "aria-hidden": r,
        role: a ?? "img",
    });
}
d.asset = { kind: "illustration", width: 360, height: 202 };
var u = n(963736),
    c = n(834730),
    _ = n(734057),
    E = n(576705),
    f = n(450149),
    A = n(652215),
    h = n(146587),
    I = n(142893);
function p(e) {
    let { stream: t, className: n, imageClassName: r, variant: l = "inset", noText: o = !1, noImage: p = !1 } = e,
        m = (0, s.bG)([_.A], () => _.A.getBasicChannel(t.channelId)),
        g = (0, s.bG)([E.A], () => null != m && E.A.canBasicChannel(A.hVb.CONNECT, m)),
        { previewUrl: T } = (0, f.A)(t.guildId, t.channelId, t.ownerId);
    return null != T
        ? (0, i.jsx)("div", {
              className: n,
              children: (0, i.jsx)("img", { src: T, alt: "", className: a()(I.Sl, r), draggable: !1 }),
          })
        : p
          ? (0, i.jsx)("div", { className: n })
          : "cover" === l
            ? (0, i.jsx)("div", {
                  className: a()(I.Iv, n),
                  "data-stream-preview-fallback": !0,
                  children: (0, i.jsx)(d, { alt: "", ariaHidden: !0, width: "100%", height: "100%", className: I.GB }),
              })
            : (0, i.jsxs)("div", {
                  className: a()(I.C5, { [I.M_]: o }, n),
                  "data-stream-preview-fallback": !0,
                  children: [
                      (0, i.jsx)(u.s, { alt: "", ariaHidden: !0, width: "auto", className: I.Su }),
                      o
                          ? null
                          : (0, i.jsx)(c.E, {
                                variant: "body-sm/normal",
                                color: "text-default",
                                className: I.d6,
                                children: g ? h.intl.string(h.t.uQZTBV) : h.intl.string(h.t.pgUTZC),
                            }),
                  ],
              });
}
