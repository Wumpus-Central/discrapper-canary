var r = n(477900),
    l = n(582128),
    a = n(477262),
    i = n(432017),
    o = n(81369),
    s = n(265872),
    u = n(165862),
    c = n(477782),
    d = n(717400),
    f = n(99677),
    m = n(663341),
    p = n(258576),
    h = n(792996);
let g = [
    {
        id: "add-images-videos",
        label: p.default["51+9lc"],
        icon: a.ImagesIcon,
        accept: "image/*,video/*,.png,.jpg,.jpeg,.gif,.webp,.avif,.heic,.heif,.svg,.bmp,.mp4,.m4v,.mov,.webm,.mkv,.avi",
    },
    {
        id: "add-sounds",
        label: p.default["10ljr2"],
        icon: i.MusicIcon,
        accept: "audio/*,.mp3,.wav,.ogg,.oga,.opus,.m4a,.aac,.flac,.weba,.webm,.aif,.aiff,.mid,.midi",
    },
    { id: "add-other-files", label: p.default.aotDee, icon: o.FileUpIcon, accept: "" },
];
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    navId: t,
                    disabled: n,
                    buttonClassName: a,
                    iconClassName: i,
                    onAddFiles: o,
                    onImport: x,
                    onSendToOtherProjects: v,
                } = e,
                b = l.useRef(null),
                y = l.useRef(null),
                w = h.intl.string(h.t.d56gCa),
                j = l.useCallback((e) => {
                    let t = b.current;
                    null != t && ((t.accept = e), t.click());
                }, []),
                C = l.useCallback(
                    (e) => {
                        (o(Array.from(e.currentTarget.files ?? [])), (e.currentTarget.value = ""));
                    },
                    [o],
                );
            return (0, r.jsxs)(r.Fragment, {
                children: [
                    (0, r.jsx)("input", {
                        ref: b,
                        type: "file",
                        multiple: !0,
                        hidden: !0,
                        onChange: C,
                        tabIndex: -1,
                        "aria-hidden": !0,
                    }),
                    (0, r.jsx)(s.Y, {
                        targetElementRef: y,
                        position: "top",
                        align: "left",
                        animation: s.Y.Animation.NONE,
                        renderPopout: (e) => {
                            let { closePopout: n } = e;
                            return (0, r.jsx)(u.W, {
                                "data-menu-migrated": !0,
                                navId: t,
                                "aria-label": w,
                                onClose: n,
                                onSelect: n,
                                children: (0, r.jsxs)(c.rX, {
                                    children: [
                                        g.map((e) =>
                                            (0, r.jsx)(
                                                c.Dr,
                                                {
                                                    id: e.id,
                                                    label: h.intl.string(e.label),
                                                    iconLeft: e.icon,
                                                    leadingAccessory: { type: "icon", icon: e.icon },
                                                    action: () => j(e.accept),
                                                },
                                                e.id,
                                            ),
                                        ),
                                        null != x
                                            ? (0, r.jsx)(c.Dr, {
                                                  id: "import-project",
                                                  label: h.intl.string(p.default["p/k5i7"]),
                                                  iconLeft: d.BrowserPlusIcon,
                                                  leadingAccessory: { type: "icon", icon: d.BrowserPlusIcon },
                                                  action: x,
                                              })
                                            : null,
                                        null != v
                                            ? (0, r.jsx)(c.Dr, {
                                                  id: "send-to-other-projects",
                                                  label: h.intl.string(p.default["5HmLrK"]),
                                                  iconLeft: f.ChatArrowRightIcon,
                                                  leadingAccessory: { type: "icon", icon: f.ChatArrowRightIcon },
                                                  action: v,
                                              })
                                            : null,
                                    ],
                                }),
                            });
                        },
                        children: (e, t) => {
                            let { isShown: l } = t;
                            return (0, r.jsx)("button", {
                                ...e,
                                ref: y,
                                type: "button",
                                className: a,
                                disabled: n,
                                "aria-label": w,
                                "aria-haspopup": "menu",
                                "aria-expanded": l,
                                children: (0, r.jsx)(m.PlusLargeIcon, {
                                    size: "refresh_sm",
                                    color: "currentColor",
                                    className: i,
                                }),
                            });
                        },
                    }),
                ],
            });
        },
    },
);
