(r(323874), r(14289), r(35956));
var n = r(477900),
    a = r(582128),
    l = r(834730),
    i = r(289873),
    o = r(285796),
    s = r(666476),
    c = r(287111),
    u = r(922329),
    d = r(466280),
    f = r(258576),
    m = r(792996),
    p = r(153171);
function h(e, t, r, n) {
    let a = (0, c.GU)(e, t).length,
        l = r.map((e) => {
            let t = (0, d.Ft)(e),
                r = { name: e.name, contentType: t };
            if (a++ >= 10) return { draft: { ...r, status: "error", errorText: (0, d.XV)() } };
            switch ((0, d.R9)(e, t)) {
                case "too-large":
                    return { draft: { ...r, status: "error", errorText: (0, c.iW)(t) } };
                case "webp":
                    return {
                        draft: { ...r, status: "uploading", previewUrl: URL.createObjectURL(e) },
                        upload: async () => {
                            let r = await (0, d.th)(e);
                            return null == r
                                ? { errorText: (0, c.iW)(t) }
                                : { ...(await n(r)), converted: { name: r.name, contentType: r.type } };
                        },
                    };
                case "fits": {
                    let a = s.XB.has(t) ? URL.createObjectURL(e) : void 0;
                    return { draft: { ...r, status: "uploading", previewUrl: a }, upload: () => n(e) };
                }
            }
        });
    (0, c.fD)(e, t, l);
}
r.d(
    t,
    {},
    {
        FM: function (e) {
            let { projectId: t, surface: r, onUploadFile: n } = e,
                l = (0, c.G)(t, r),
                i = a.useCallback((e) => h(t, r, e, n), [t, r, n]),
                o = (0, d.sm)(i),
                s = a.useCallback((e) => (0, c.XR)(t, r, e), [t, r]),
                u = a.useCallback(() => (0, c.lc)(t, r), [t, r]);
            return {
                drafts: l,
                addFiles: i,
                pasteFiles: o,
                removeDraft: s,
                settled: l.every((e) => "ready" === e.status),
                takeRefs: u,
            };
        },
        Nl: function (e) {
            let { draft: t, onRemove: r } = e;
            return (0, n.jsxs)(u.p, {
                name: t.name,
                thumbSrc: t.previewUrl,
                subText:
                    "error" === t.status
                        ? (0, n.jsx)(l.E, {
                              variant: "body-xs/normal",
                              color: "text-feedback-critical",
                              children: t.errorText,
                          })
                        : null,
                children: [
                    "uploading" === t.status
                        ? (0, n.jsx)(i.y, { type: i.t.SPINNING_CIRCLE_SIMPLE, className: p.Rk })
                        : null,
                    (0, n.jsx)("button", {
                        type: "button",
                        className: p.o1,
                        onClick: () => r(t.localId),
                        "aria-label": m.intl.string(f.default.Slam9g),
                        children: (0, n.jsx)(o.CircleXIcon, { size: "xs", color: "currentColor" }),
                    }),
                ],
            });
        },
        gn: h,
    },
);
