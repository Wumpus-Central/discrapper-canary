(n(323874), n(14289), n(35956));
var r = n(477900),
    l = n(582128),
    a = n(834730),
    i = n(289873),
    s = n(285796),
    o = n(256905),
    u = n(666476),
    c = n(287111),
    d = n(922329),
    f = n(466280),
    m = n(215380),
    p = n(146587),
    h = n(153171);
function g(e, t, n, r) {
    let l = (0, c.GU)(e, t).length,
        a = n.map((e) => {
            let t = (0, f.Ft)(e),
                n = { name: e.name, contentType: t };
            if (l++ >= 10) return { draft: { ...n, status: "error", errorText: (0, f.XV)() } };
            switch ((0, f.R9)(e, t)) {
                case "too-large":
                    return { draft: { ...n, status: "error", errorText: (0, c.iW)(t) } };
                case "webp":
                    return {
                        draft: { ...n, status: "uploading", previewUrl: URL.createObjectURL(e) },
                        upload: async () => {
                            let n = await (0, f.th)(e);
                            return null == n
                                ? { errorText: (0, c.iW)(t) }
                                : { ...(await r(n)), converted: { name: n.name, contentType: n.type } };
                        },
                    };
                case "fits": {
                    let l = u.XB.has(t) ? URL.createObjectURL(e) : void 0;
                    return { draft: { ...n, status: "uploading", previewUrl: l }, upload: () => r(e) };
                }
            }
        });
    (0, c.fD)(e, t, a);
}
n.d(
    t,
    {},
    {
        FM: function (e) {
            let { projectId: t, surface: n, onUploadFile: r } = e,
                a = (0, c.G)(t, n),
                i = l.useCallback((e) => g(t, n, e, r), [t, n, r]),
                s = (0, f.sm)(i),
                o = l.useCallback((e) => (0, c.XR)(t, n, e), [t, n]),
                u = l.useCallback(() => (0, c.lc)(t, n), [t, n]);
            return {
                drafts: a,
                addFiles: i,
                pasteFiles: s,
                removeDraft: o,
                settled: a.every((e) => "ready" === e.status),
                takeRefs: u,
            };
        },
        Nl: function (e) {
            let { draft: t, drafts: n, onRemove: u } = e,
                c = l.useCallback(() => {
                    !(function (e, t) {
                        if (null == t.previewUrl) return;
                        let n = e.filter((e) => null != e.previewUrl),
                            r = n.findIndex((e) => e.localId === t.localId),
                            l =
                                r >= 0
                                    ? n.map((e) => ({ type: "IMAGE", url: e.previewUrl, alt: e.name }))
                                    : [{ type: "IMAGE", url: t.previewUrl, alt: t.name }];
                        (0, o.R)({
                            items: l,
                            startingIndex: Math.max(0, r),
                            shouldHideMediaOptions: !0,
                            location: "ConjureChat",
                        });
                    })(n ?? [t], t);
                }, [n, t]);
            return (0, r.jsxs)(d.p, {
                name: t.name,
                thumbSrc: t.previewUrl,
                onOpen: null != t.previewUrl ? c : void 0,
                openAriaLabel:
                    null != t.previewUrl ? p.intl.formatToPlainString(m.default.GtNukg, { name: t.name }) : void 0,
                subText:
                    "error" === t.status
                        ? (0, r.jsx)(a.E, {
                              variant: "body-xs/normal",
                              color: "text-feedback-critical",
                              children: t.errorText,
                          })
                        : null,
                children: [
                    "uploading" === t.status
                        ? (0, r.jsx)(i.y, { type: i.t.SPINNING_CIRCLE_SIMPLE, className: h.Rk })
                        : null,
                    (0, r.jsx)("button", {
                        type: "button",
                        className: h.o1,
                        onClick: () => u(t.localId),
                        "aria-label": p.intl.string(m.default.Slam9g),
                        children: (0, r.jsx)(s.CircleXIcon, { size: "xs", color: "currentColor" }),
                    }),
                ],
            });
        },
        gn: g,
    },
);
