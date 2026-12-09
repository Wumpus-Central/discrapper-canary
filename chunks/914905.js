(n(323874), n(14289), n(35956));
var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(855986),
    o = n(939249),
    u = n(834730),
    c = n(192308),
    d = n(952270),
    h = n(39623),
    f = n(22231),
    m = n(241326),
    p = n(608299),
    g = n(478531),
    x = n(607470),
    S = n(274652),
    E = n(256905),
    y = n(302031),
    A = n(734057),
    C = n(515718),
    I = n(851023),
    b = n(198554),
    v = n(792996),
    N = n(636107),
    k = n(429955);
let T = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif", "video/quicktime", "video/mp4"];
function j(e) {
    let { alt: t, spoiler: n, renderContent: r, size: a } = e,
        [o, u] = i.useState(!1);
    return (0, l.jsx)(y.Bs.Provider, {
        value: !n,
        children: (0, l.jsx)(y.Ay, {
            type: y.Ay.Types.ATTACHMENT,
            onReveal: () => u(!0),
            className: s()(k.spoilerContainer, {
                [k.sizeXSmall]: a === b.L.XSMALL,
                [k.sizeXXSmall]: a === b.L.XXSMALL,
            }),
            children: (e) =>
                (0, l.jsxs)("div", {
                    className: k.spoilerWrapper,
                    children: [
                        r(e),
                        (0, l.jsxs)("div", {
                            className: k.tags,
                            children: [
                                null != t && "" !== t
                                    ? (0, l.jsx)("span", { className: k.altTag, children: v.intl.string(v.t.QEW81z) })
                                    : null,
                                o && n
                                    ? (0, l.jsx)("span", {
                                          className: k.altTag,
                                          children: v.intl.string(v.t["F+x38C"]),
                                      })
                                    : null,
                            ],
                        }),
                    ],
                }),
        }),
    });
}
function _(e) {
    let { file: t, alt: n, spoiler: r, size: a = b.L.MEDIUM, onMouseEnter: u } = e,
        [c, d] = i.useState(),
        [h, f] = i.useState({ width: 0, height: 0 }),
        m = a === b.L.SMALL;
    i.useEffect(() => {
        if (null == t || !1 === T.includes(t.type)) return;
        let e = URL.createObjectURL(t);
        d(e);
        let n = new Image();
        return (
            (n.onload = () => {
                let { width: e, height: t } = (0, C.z$)(n.width, n.height);
                f({ width: e, height: t });
            }),
            (n.src = e),
            () => {
                (d(void 0), f({ width: 0, height: 0 }), URL.revokeObjectURL(e));
            }
        );
    }, [t]);
    let p = i.useCallback(
            function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                return null == c
                    ? (0, l.jsx)(l.Fragment, {})
                    : (0, l.jsx)("img", {
                          src: c,
                          className: s()(k.media, {
                              [k.spoiler]: e,
                              [k.imageSmall]: m,
                              [k.sizeXSmall]: a === b.L.XSMALL,
                              [k.sizeXXSmall]: a === b.L.XXSMALL,
                          }),
                          "aria-hidden": !0,
                          alt: n ?? "",
                          style: t ? h : {},
                      });
            },
            [c, m, a, n, h],
        ),
        g = i.useCallback(() => {
            null != c &&
                (0, E.R)({
                    location: "ChannelAttachmentUpload",
                    items: [{ type: "IMAGE", url: c }],
                    shouldHideMediaOptions: !0,
                });
        }, [c]),
        x = t?.name != null ? t.name : v.intl.string(v.t.lduvqL),
        S =
            null != n && "" !== n
                ? v.intl.formatToPlainString(v.t["8TRAzR"], { filename: x, alt: n })
                : v.intl.formatToPlainString(v.t.lXoOEZ, { filename: x });
    return (0, l.jsx)("div", {
        onMouseEnter: u,
        className: s()(k.mediaContainer, { [k.imageSmall]: m }),
        children: (0, l.jsx)(o.D, {
            onClick: g,
            className: k.clickableMedia,
            "aria-label": S,
            tabIndex: -1,
            children: (0, l.jsx)(j, { size: a, alt: n, spoiler: r, renderContent: p }),
        }),
    });
}
function R(e) {
    let {
            file: t,
            alt: n,
            spoiler: r,
            size: a = b.L.MEDIUM,
            onMouseEnter: o,
            onVideoLoadError: u,
            clip: c,
            guildId: d,
        } = e,
        [h, f] = i.useState(),
        m = i.useRef(null);
    return (
        i.useEffect(() => {
            if (null == t) return;
            let e = URL.createObjectURL(t);
            return (
                f(e),
                () => {
                    (f(void 0), URL.revokeObjectURL(e));
                }
            );
        }, [t]),
        (0, l.jsxs)("div", {
            onMouseEnter: o,
            className: k.mediaContainer,
            children: [
                (0, l.jsx)(j, {
                    size: a,
                    alt: n,
                    spoiler: r,
                    renderContent: (e) =>
                        (0, l.jsx)(x.A, {
                            ref: m,
                            src: h,
                            className: s()(k.media, {
                                [k.spoiler]: e,
                                [k.sizeXSmall]: a === b.L.XSMALL,
                                [k.sizeXXSmall]: a === b.L.XXSMALL,
                            }),
                            onError: u,
                            preload: "metadata",
                            "aria-hidden": !0,
                        }),
                }),
                null != c &&
                    (0, l.jsx)("div", {
                        className: k.clipOverlayHeader,
                        inert: !0,
                        children: (0, l.jsx)(g.A, {
                            className: k.clipOverlayHeaderContent,
                            title: c.name,
                            createdAt: c.createdAt,
                            participantIds: c.users,
                            applicationId: c.applicationId,
                            guildId: d,
                        }),
                    }),
            ],
        })
    );
}
function P(e) {
    let { upload: t, size: n = b.L.MEDIUM, onMouseEnter: r, clip: a, guildId: o } = e,
        [c, d] = i.useState(!1);
    return t.isPreparing
        ? (0, l.jsx)(u.E, { variant: "body-sm/normal", children: v.intl.string(v.t.jfKTes) })
        : t.isImage && t.item.platform === S.x.WEB
          ? (0, l.jsx)(_, { file: t.item.file, alt: t.description, spoiler: t.spoiler, size: n, onMouseEnter: r })
          : !c && t.isVideo && t.item.platform === S.x.WEB
            ? (0, l.jsx)(R, {
                  file: t.item.file,
                  size: n,
                  alt: t.description,
                  spoiler: t.spoiler,
                  onMouseEnter: r,
                  onVideoLoadError: () => d(!0),
                  clip: a,
                  guildId: o,
              })
            : (0, l.jsx)("div", {
                  onMouseEnter: r,
                  className: s()(k.icon, k[t.classification ?? ""], {
                      [k.imageSmall]: n === b.L.SMALL,
                      [k.sizeXSmall]: n === b.L.XSMALL,
                      [k.sizeXXSmall]: n === b.L.XXSMALL,
                  }),
                  children: (0, l.jsx)("div", {
                      className: k.tags,
                      children: t.spoiler
                          ? (0, l.jsx)("span", { className: k.altTag, children: v.intl.string(v.t["F+x38C"]) })
                          : null,
                  }),
              });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    channelId: t,
                    draftType: r,
                    upload: o,
                    keyboardModeEnabled: g,
                    label: x,
                    size: S = b.L.MEDIUM,
                    canEdit: E = !0,
                    hideFileName: y = !1,
                    clip: C,
                } = e,
                T = null != C,
                j = S === b.L.SMALL,
                _ = (0, a.bG)([A.A], () => A.A.getChannel(t)?.guild_id);
            function R() {
                p.A.remove(t, o.id, r);
            }
            function O(e) {
                (e.stopPropagation(), T)
                    ? (0, c.mM)(async () => {
                          let { default: e } = await Promise.all([
                              n.e(277162),
                              n.e(922095),
                              n.e(224529),
                              n.e(19385),
                              n.e(718955),
                              n.e(679502),
                              n.e(685611),
                              n.e(3952),
                              n.e(838090),
                              n.e(203930),
                              n.e(599201),
                              n.e(480436),
                              n.e(858337),
                              n.e(3131),
                              n.e(28852),
                              n.e(220287),
                              n.e(901922),
                              n.e(918024),
                              n.e(852983),
                              n.e(390180),
                              n.e(507406),
                              n.e(472627),
                              n.e(466147),
                              n.e(664430),
                              n.e(501962),
                              n.e(280559),
                              n.e(974049),
                              n.e(237715),
                              n.e(895008),
                              n.e(377683),
                              n.e(698101),
                              n.e(746623),
                              n.e(306270),
                              n.e(159776),
                              n.e(29621),
                          ]).then(n.bind(n, 723028));
                          return (n) => (0, l.jsx)(e, { ...n, channelId: t, clipId: C.id, onEdit: R });
                      })
                    : (0, c.mM)(async () => {
                          let { default: e } = await Promise.all([
                              n.e(142753),
                              n.e(269374),
                              n.e(268582),
                              n.e(329004),
                              n.e(24889),
                              n.e(68532),
                              n.e(570698),
                          ]).then(n.bind(n, 427281));
                          return (n) =>
                              (0, l.jsx)(e, {
                                  ...n,
                                  upload: o,
                                  onSubmit: (e) => {
                                      let { name: n, description: l, spoiler: i } = e;
                                      p.A.update(t, o.id, r, { filename: n, description: l, spoiler: i });
                                  },
                              });
                      });
            }
            return (0, l.jsxs)(b.A, {
                actions: (0, l.jsxs)(i.Fragment, {
                    children: [
                        E
                            ? (0, l.jsx)(I.A, {
                                  className: s()({ [k.action]: j }),
                                  tooltip: T ? v.intl.string(v.t.MYgdY2) : v.intl.string(v.t.cuurzA),
                                  onClick: () => {
                                      p.A.update(t, o.id, r, { spoiler: !o.spoiler });
                                  },
                                  children: o.spoiler
                                      ? (0, l.jsx)(d.EyeSlashIcon, {
                                            size: "md",
                                            color: "currentColor",
                                            className: s()({ [k.actionBarIcon]: j }),
                                        })
                                      : (0, l.jsx)(h.EyeIcon, {
                                            size: "xs",
                                            color: "currentColor",
                                            className: s()({ [k.actionBarIcon]: j }),
                                        }),
                              })
                            : null,
                        E
                            ? (0, l.jsx)(I.A, {
                                  className: s()({ [k.action]: j }),
                                  tooltip: T ? v.intl.string(N.default.V8YlF7) : v.intl.string(v.t.Y8ujqr),
                                  onClick: O,
                                  children: (0, l.jsx)(f.PencilIcon, {
                                      size: "xs",
                                      color: "currentColor",
                                      className: s()({ [k.actionBarIcon]: j }),
                                  }),
                              })
                            : null,
                        (0, l.jsx)(I.A, {
                            className: s()({ [k.action]: j }),
                            tooltip: T ? v.intl.string(v.t.MskAXa) : v.intl.string(v.t.vN7REz),
                            onClick: R,
                            dangerous: !0,
                            children: (0, l.jsx)(m.TrashIcon, {
                                size: "md",
                                color: "currentColor",
                                className: s()({ [k.actionBarIcon]: j }),
                            }),
                        }),
                    ],
                }),
                draftType: r,
                id: o.id,
                channelId: t,
                handleEditModal: O,
                keyboardModeEnabled: g,
                size: S,
                className: s()({ [k.attachmentItemSmall]: j }),
                children: [
                    (0, l.jsx)(P, { upload: o, size: S, clip: C, guildId: _ }),
                    !y &&
                        (0, l.jsx)("div", {
                            className: k.filenameContainer,
                            "aria-hidden": !0,
                            children: (0, l.jsx)(u.E, {
                                className: k.filename,
                                variant: "body-sm/normal",
                                children: null != x ? x : T ? C.name : o.filename,
                            }),
                        }),
                ],
            });
        },
        J: P,
    },
);
