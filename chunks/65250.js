(n.d(t, { J: () => M, A: () => U }), n(323874), n(14289), n(35956));
var l,
    i = n(477900),
    r = n(582128),
    s = n(503698),
    a = n.n(s),
    o = n(855986),
    u = n(939249),
    c = n(834730),
    d = n(192308),
    h = n(952270),
    f = n(39623),
    m = n(22231),
    p = n(241326),
    g = n(732276),
    x = n(478531),
    S = n(607470),
    E = n(274652),
    y = n(129230),
    A = n(652215),
    C =
        (((l = {}).DRAFT_ATTACHMENT = "draft_attachment"),
        (l.MEDIA_KEYBOARD = "media_keyboard"),
        (l.APPLICATION_COMMAND = "application_command"),
        l),
    I = n(256905),
    b = n(302031),
    N = n(734057),
    v = n(31717),
    T = n(515718),
    k = n(851023),
    _ = n(198554),
    j = n(146587),
    R = n(984951),
    O = n(429955);
let P = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif", "video/quicktime", "video/mp4"];
function w(e) {
    let { alt: t, spoiler: n, renderContent: l, size: s } = e,
        [o, u] = r.useState(!1);
    return (0, i.jsx)(b.Bs.Provider, {
        value: !n,
        children: (0, i.jsx)(b.Ay, {
            type: b.Ay.Types.ATTACHMENT,
            onReveal: () => u(!0),
            className: a()(O.spoilerContainer, {
                [O.sizeXSmall]: s === _.L.XSMALL,
                [O.sizeXXSmall]: s === _.L.XXSMALL,
            }),
            children: (e) =>
                (0, i.jsxs)("div", {
                    className: O.spoilerWrapper,
                    children: [
                        l(e),
                        (0, i.jsxs)("div", {
                            className: O.tags,
                            children: [
                                null != t && "" !== t
                                    ? (0, i.jsx)("span", { className: O.altTag, children: j.intl.string(j.t.QEW81z) })
                                    : null,
                                o && n
                                    ? (0, i.jsx)("span", {
                                          className: O.altTag,
                                          children: j.intl.string(j.t["F+x38C"]),
                                      })
                                    : null,
                            ],
                        }),
                    ],
                }),
        }),
    });
}
function L(e) {
    let { file: t, alt: n, spoiler: l, size: s = _.L.MEDIUM, onMouseEnter: o } = e,
        [c, d] = r.useState(),
        [h, f] = r.useState({ width: 0, height: 0 }),
        m = s === _.L.SMALL;
    r.useEffect(() => {
        if (null == t || !1 === P.includes(t.type)) return;
        let e = URL.createObjectURL(t);
        d(e);
        let n = new Image();
        return (
            (n.onload = () => {
                let { width: e, height: t } = (0, T.z$)(n.width, n.height);
                f({ width: e, height: t });
            }),
            (n.src = e),
            () => {
                (d(void 0), f({ width: 0, height: 0 }), URL.revokeObjectURL(e));
            }
        );
    }, [t]);
    let p = r.useCallback(
            function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                return null == c
                    ? (0, i.jsx)(i.Fragment, {})
                    : (0, i.jsx)("img", {
                          src: c,
                          className: a()(O.media, {
                              [O.spoiler]: e,
                              [O.imageSmall]: m,
                              [O.sizeXSmall]: s === _.L.XSMALL,
                              [O.sizeXXSmall]: s === _.L.XXSMALL,
                          }),
                          "aria-hidden": !0,
                          alt: n ?? "",
                          style: t ? h : {},
                      });
            },
            [c, m, s, n, h],
        ),
        g = r.useCallback(() => {
            null != c &&
                (0, I.R)({
                    location: "ChannelAttachmentUpload",
                    items: [{ type: "IMAGE", url: c }],
                    shouldHideMediaOptions: !0,
                });
        }, [c]),
        x = t?.name != null ? t.name : j.intl.string(j.t.lduvqL),
        S =
            null != n && "" !== n
                ? j.intl.formatToPlainString(j.t["8TRAzR"], { filename: x, alt: n })
                : j.intl.formatToPlainString(j.t.lXoOEZ, { filename: x });
    return (0, i.jsx)("div", {
        onMouseEnter: o,
        className: a()(O.mediaContainer, { [O.imageSmall]: m }),
        children: (0, i.jsx)(u.D, {
            onClick: g,
            className: O.clickableMedia,
            "aria-label": S,
            tabIndex: -1,
            children: (0, i.jsx)(w, { size: s, alt: n, spoiler: l, renderContent: p }),
        }),
    });
}
function D(e) {
    let {
            file: t,
            alt: n,
            spoiler: l,
            size: s = _.L.MEDIUM,
            onMouseEnter: o,
            onVideoLoadError: u,
            clip: c,
            guildId: d,
        } = e,
        [h, f] = r.useState(),
        m = r.useRef(null);
    return (
        r.useEffect(() => {
            if (null == t) return;
            let e = URL.createObjectURL(t);
            return (
                f(e),
                () => {
                    (f(void 0), URL.revokeObjectURL(e));
                }
            );
        }, [t]),
        (0, i.jsxs)("div", {
            onMouseEnter: o,
            className: O.mediaContainer,
            children: [
                (0, i.jsx)(w, {
                    size: s,
                    alt: n,
                    spoiler: l,
                    renderContent: (e) =>
                        (0, i.jsx)(S.A, {
                            ref: m,
                            src: h,
                            className: a()(O.media, {
                                [O.spoiler]: e,
                                [O.sizeXSmall]: s === _.L.XSMALL,
                                [O.sizeXXSmall]: s === _.L.XXSMALL,
                            }),
                            onError: u,
                            preload: "metadata",
                            "aria-hidden": !0,
                        }),
                }),
                null != c &&
                    (0, i.jsx)("div", {
                        className: O.clipOverlayHeader,
                        inert: !0,
                        children: (0, i.jsx)(x.A, {
                            className: O.clipOverlayHeaderContent,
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
function M(e) {
    let { upload: t, size: n = _.L.MEDIUM, onMouseEnter: l, clip: s, guildId: o } = e,
        [u, d] = r.useState(!1);
    return t.isPreparing
        ? (0, i.jsx)(c.E, { variant: "body-sm/normal", children: j.intl.string(j.t.jfKTes) })
        : t.isImage && t.item.platform === E.x.WEB
          ? (0, i.jsx)(L, { file: t.item.file, alt: t.description, spoiler: t.spoiler, size: n, onMouseEnter: l })
          : !u && t.isVideo && t.item.platform === E.x.WEB
            ? (0, i.jsx)(D, {
                  file: t.item.file,
                  size: n,
                  alt: t.description,
                  spoiler: t.spoiler,
                  onMouseEnter: l,
                  onVideoLoadError: () => d(!0),
                  clip: s,
                  guildId: o,
              })
            : (0, i.jsx)("div", {
                  onMouseEnter: l,
                  className: a()(O.icon, O[t.classification ?? ""], {
                      [O.imageSmall]: n === _.L.SMALL,
                      [O.sizeXSmall]: n === _.L.XSMALL,
                      [O.sizeXXSmall]: n === _.L.XXSMALL,
                  }),
                  children: (0, i.jsx)("div", {
                      className: O.tags,
                      children: t.spoiler
                          ? (0, i.jsx)("span", { className: O.altTag, children: j.intl.string(j.t["F+x38C"]) })
                          : null,
                  }),
              });
}
function U(e) {
    let {
            channelId: t,
            draftType: l,
            upload: s,
            keyboardModeEnabled: u,
            label: x,
            size: S = _.L.MEDIUM,
            canEdit: E = !0,
            hideFileName: I = !1,
            clip: b,
        } = e,
        T = null != b,
        P = S === _.L.SMALL,
        w = (0, o.bG)([N.A], () => N.A.getChannel(t)?.guild_id);
    function L() {
        g.A.remove(t, s.id, l);
    }
    function D(e) {
        (e.stopPropagation(), T)
            ? (0, d.mM)(async () => {
                  let { default: e } = await Promise.all([
                      n.e(409495),
                      n.e(685432),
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
                      n.e(852983),
                      n.e(507406),
                      n.e(918024),
                      n.e(84250),
                      n.e(664430),
                      n.e(466147),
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
                  return (n) => (0, i.jsx)(e, { ...n, channelId: t, clipId: b.id, onEdit: L });
              })
            : (0, d.mM)(async () => {
                  var e;
                  let { default: r } = await Promise.all([
                      n.e(646103),
                      n.e(608733),
                      n.e(268582),
                      n.e(329004),
                      n.e(24889),
                      n.e(68532),
                      n.e(570698),
                  ]).then(n.bind(n, 427281));
                  return (
                      (e = l === v.C.SlashCommand ? C.APPLICATION_COMMAND : C.DRAFT_ATTACHMENT),
                      y.default.track(A.HAw.MEDIA_DRAFT_ACTIONS_OPENED, {
                          mime_type: "" === s.mimeType ? void 0 : s.mimeType,
                          source: e,
                          location: void 0,
                      }),
                      (e) =>
                          (0, i.jsx)(r, {
                              ...e,
                              upload: s,
                              onSubmit: (e) => {
                                  let { name: n, description: i, spoiler: r } = e;
                                  g.A.update(t, s.id, l, { filename: n, description: i, spoiler: r });
                              },
                          })
                  );
              });
    }
    return (0, i.jsxs)(_.A, {
        actions: (0, i.jsxs)(r.Fragment, {
            children: [
                E
                    ? (0, i.jsx)(k.A, {
                          className: a()({ [O.action]: P }),
                          tooltip: T ? j.intl.string(j.t.MYgdY2) : j.intl.string(j.t.cuurzA),
                          onClick: () => {
                              g.A.update(t, s.id, l, { spoiler: !s.spoiler });
                          },
                          children: s.spoiler
                              ? (0, i.jsx)(h.EyeSlashIcon, {
                                    size: "md",
                                    color: "currentColor",
                                    className: a()({ [O.actionBarIcon]: P }),
                                })
                              : (0, i.jsx)(f.EyeIcon, {
                                    size: "xs",
                                    color: "currentColor",
                                    className: a()({ [O.actionBarIcon]: P }),
                                }),
                      })
                    : null,
                E
                    ? (0, i.jsx)(k.A, {
                          className: a()({ [O.action]: P }),
                          tooltip: T ? j.intl.string(R.default.V8YlF7) : j.intl.string(j.t.Y8ujqr),
                          onClick: D,
                          children: (0, i.jsx)(m.PencilIcon, {
                              size: "xs",
                              color: "currentColor",
                              className: a()({ [O.actionBarIcon]: P }),
                          }),
                      })
                    : null,
                (0, i.jsx)(k.A, {
                    className: a()({ [O.action]: P }),
                    tooltip: T ? j.intl.string(j.t.MskAXa) : j.intl.string(j.t.vN7REz),
                    onClick: L,
                    dangerous: !0,
                    children: (0, i.jsx)(p.TrashIcon, {
                        size: "md",
                        color: "currentColor",
                        className: a()({ [O.actionBarIcon]: P }),
                    }),
                }),
            ],
        }),
        draftType: l,
        id: s.id,
        channelId: t,
        handleEditModal: D,
        keyboardModeEnabled: u,
        size: S,
        className: a()({ [O.attachmentItemSmall]: P }),
        children: [
            (0, i.jsx)(M, { upload: s, size: S, clip: b, guildId: w }),
            !I &&
                (0, i.jsx)("div", {
                    className: O.filenameContainer,
                    "aria-hidden": !0,
                    children: (0, i.jsx)(c.E, {
                        className: O.filename,
                        variant: "body-sm/normal",
                        children: null != x ? x : T ? b.name : s.filename,
                    }),
                }),
        ],
    });
}
