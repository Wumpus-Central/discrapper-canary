n.d(t, { e: () => y, A: () => S });
var l = n(477900),
    s = n(582128),
    a = n(503698),
    i = n.n(a),
    r = n(796873),
    o = n.n(r),
    c = n(855986),
    u = n(911608),
    d = n(939249),
    m = n(789645),
    h = n(28863),
    p = n(834730),
    f = n(73153),
    g = n(31717),
    C = n(399263);
let x = {
    cancel(e, t) {
        f.h.dispatch({ type: "UPLOAD_CANCEL_REQUEST", channelId: e, file: t });
        let n = C.A.getMessageForFile(t.id);
        null == n ||
            ("" === g.A.getDraft(n.channel_id, g.C.ChannelMessage) &&
                f.h.dispatch({
                    type: "DRAFT_SAVE",
                    channelId: n.channel_id,
                    draft: n.content,
                    draftType: g.C.ChannelMessage,
                }));
    },
};
var A = n(143133),
    E = n(46054),
    j = n(453771),
    _ = n(146587),
    v = n(290782),
    N = n(745268);
function I(e) {
    let { filename: t } = e,
        s = (0, j.GD)(t),
        a = n(165025)(`./icon-file-${s}.svg`);
    return (0, l.jsx)("img", {
        className: N.Kk,
        src: a,
        alt: _.intl.formatToPlainString(_.t.g6KdFv, { fileType: s }),
        title: s,
    });
}
function y(e) {
    let { channelId: t, file: n } = e,
        a = (0, c.bG)([C.A], () => C.A.getMessageForFile(n.id)?.content),
        i = s.useMemo(() => {
            let e = n.items;
            return null == e
                ? _.intl.string(_.t.jfKTes)
                : 1 === e.length && null != e[0].filename
                  ? e[0].filename
                  : _.intl.formatToPlainString(_.t.D0noUt, { count: e.length });
        }, [n.items]),
        r = s.useCallback(() => {
            x.cancel(t, n);
        }, [t, n]),
        h = !0 === n.isPreparing || 100 === n.progress,
        p = !h && n.currentSize > 0,
        f =
            !0 === n.isPreparing && null != n.preparedTotal && n.preparedTotal > 1
                ? _.intl.formatToPlainString(_.t.V9LZxW, { prepared: n.preparedCount ?? 0, total: n.preparedTotal })
                : _.intl.string(_.t.jfKTes),
        g = s.useMemo(() => (null == a || "" === a.trim() ? null : E.A.parse(a)), [a]);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            null != g && (0, l.jsx)("div", { className: N.Qs, children: g }),
            (0, l.jsx)("div", {
                className: N.Ig,
                children: (0, l.jsxs)("div", {
                    className: N.NJ,
                    children: [
                        (0, l.jsx)(I, { filename: i }),
                        (0, l.jsxs)("div", {
                            className: N.Jg,
                            children: [
                                (0, l.jsxs)("div", {
                                    className: N.tP,
                                    children: [
                                        (0, l.jsx)("div", { className: N.iW, children: i }),
                                        p
                                            ? (0, l.jsx)("div", {
                                                  className: N.Ej,
                                                  children: `\u{2014} ${o().filesize(n.currentSize)}`,
                                              })
                                            : null,
                                    ],
                                }),
                                (0, l.jsx)("div", {
                                    className: N.L$,
                                    children:
                                        !0 === n.preparationFailed
                                            ? _.intl.string((0, A.dU)(_.t.B3vFdU, v.default.srWQky))
                                            : h
                                              ? f
                                              : (0, l.jsx)(u.z, { value: n.progress, "aria-label": i }),
                                }),
                            ],
                        }),
                        h
                            ? null
                            : (0, l.jsx)(d.D, {
                                  onClick: r,
                                  "aria-label": _.intl.string(!0 === n.preparationFailed ? _.t.oyYWHE : _.t["ETE/oC"]),
                                  children: (0, l.jsx)(m.XSmallIcon, {
                                      size: "md",
                                      color: "currentColor",
                                      className: N.x7,
                                  }),
                              }),
                    ],
                }),
            }),
        ],
    });
}
let S = function (e) {
    let { className: t, url: n, fileName: s, fileSize: a, onClick: r, onContextMenu: c, renderAdjacentContent: u } = e;
    return (0, l.jsxs)("div", {
        className: i()(N.Ig, t),
        children: [
            (0, l.jsxs)("div", {
                className: N.NJ,
                children: [
                    (0, l.jsx)(I, { filename: s }),
                    (0, l.jsxs)("div", {
                        className: N.Jg,
                        children: [
                            (0, l.jsx)("div", {
                                className: N.RT,
                                children: (0, l.jsx)(h.Anchor, {
                                    className: N.AD,
                                    href: n,
                                    onClick: r,
                                    onContextMenu: c,
                                    children: s,
                                }),
                            }),
                            (0, l.jsx)(p.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: o().filesize(a),
                            }),
                        ],
                    }),
                ],
            }),
            null != u && u(),
        ],
    });
};
